(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
function e(e) {
  let t = Object.create(null);
  for (let n of e.split(`,`)) t[n] = 1;
  return (e) => e in t;
}
var t = {},
  n = [],
  r = () => {},
  i = () => !1,
  a = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  o = (e) => e.startsWith(`onUpdate:`),
  s = Object.assign,
  c = (e, t) => {
    let n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  },
  l = Object.prototype.hasOwnProperty,
  u = (e, t) => l.call(e, t),
  d = Array.isArray,
  f = (e) => x(e) === `[object Map]`,
  p = (e) => x(e) === `[object Set]`,
  m = (e) => x(e) === `[object Date]`,
  h = (e) => typeof e == `function`,
  g = (e) => typeof e == `string`,
  _ = (e) => typeof e == `symbol`,
  v = (e) => typeof e == `object` && !!e,
  y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch),
  b = Object.prototype.toString,
  x = (e) => b.call(e),
  ee = (e) => x(e).slice(8, -1),
  te = (e) => x(e) === `[object Object]`,
  S = (e) => g(e) && e !== `NaN` && e[0] !== `-` && `` + parseInt(e, 10) === e,
  C = e(
    `,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`,
  ),
  ne = 1e4,
  re = (e) => {
    let t = Object.create(null),
      n = 0;
    return (r) => {
      let i = t[r];
      return i === void 0
        ? (++n > ne && ((t = Object.create(null)), (n = 1)), (t[r] = e(r)))
        : i;
    };
  },
  w = /-\w/g,
  T = re((e) => e.replace(w, (e) => e.slice(1).toUpperCase())),
  ie = /\B([A-Z])/g,
  E = re((e) => e.replace(ie, `-$1`).toLowerCase()),
  D = re((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  ae = re((e) => (e ? `on${D(e)}` : ``)),
  O = (e, t) => !Object.is(e, t),
  k = (e, ...t) => {
    for (let n = 0; n < e.length; n++) e[n](...t);
  },
  A = (e, t, n, r = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: r,
      value: n,
    });
  },
  oe = (e) => {
    let t = parseFloat(e);
    return isNaN(t) ? e : t;
  },
  se,
  ce = () =>
    (se ||=
      typeof globalThis < `u`
        ? globalThis
        : typeof self < `u`
          ? self
          : typeof window < `u`
            ? window
            : typeof global < `u`
              ? global
              : {});
function le(e) {
  if (d(e)) {
    let t = {};
    for (let n = 0; n < e.length; n++) {
      let r = e[n],
        i = g(r) ? fe(r) : le(r);
      if (i) for (let e in i) t[e] = i[e];
    }
    return t;
  }
  if (g(e) || v(e)) return e;
}
var j = /;(?![^(]*\))/g,
  ue = /:([^]+)/,
  de = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function fe(e) {
  let t = {};
  return (
    e
      .replace(de, (e) => (e.startsWith(`/*`) ? `` : e))
      .split(j)
      .forEach((e) => {
        if (e) {
          let n = e.split(ue);
          n.length > 1 && (t[n[0].trim()] = n[1].trim());
        }
      }),
    t
  );
}
function M(e) {
  let t = ``;
  if (g(e)) t = e;
  else if (d(e))
    for (let n = 0; n < e.length; n++) {
      let r = M(e[n]);
      r && (t += r + ` `);
    }
  else if (v(e)) for (let n in e) e[n] && (t += n + ` `);
  return t.trim();
}
function pe(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return (t && !g(t) && (e.class = M(t)), n && (e.style = le(n)), e);
}
var me = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,
  he = e(me);
me + ``;
function ge(e) {
  return !!e || e === ``;
}
function _e(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let i = 0; r && i < e.length; i++) r = xe(e[i], t[i], n);
  return r;
}
function ve(e, t, n) {
  if (e.size !== t.size) return !1;
  let r = Array.from(t),
    i = new Uint8Array(r.length);
  for (let t of e) {
    let e = -1;
    for (let a = 0; a < r.length; a++)
      if (!i[a] && xe(t, r[a], n)) {
        e = a;
        break;
      }
    if (e < 0) return !1;
    i[e] = 1;
  }
  return !0;
}
function ye(e, t, n) {
  let r = f(e),
    i = f(t);
  if (r || i || ((r = p(e)), (i = p(t)), r || i))
    return r && i ? ve(e, t, n) : !1;
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let r in e) {
    let i = u(e, r),
      a = u(t, r);
    if ((i && !a) || (!i && a) || !xe(e[r], t[r], n)) return !1;
  }
  return Se(e) === Se(t);
}
function be(e, t, n, r) {
  n ||= [new Map(), new Map()];
  let [i, a] = n;
  if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
  (i.set(e, t), a.set(t, e));
  let o = r(e, t, n);
  return (i.delete(e), a.delete(t), o);
}
function xe(e, t, n) {
  if (e === t) return !0;
  let r = m(e),
    i = m(t);
  return r || i
    ? r && i
      ? e.getTime() === t.getTime()
      : !1
    : ((r = _(e)),
      (i = _(t)),
      r || i
        ? e === t
        : ((r = d(e)),
          (i = d(t)),
          r || i
            ? r && i
              ? be(e, t, n, _e)
              : !1
            : ((r = v(e)),
              (i = v(t)),
              r || i
                ? !r || !i
                  ? !1
                  : be(e, t, n, ye)
                : String(e) === String(t))));
}
function Se(e) {
  return Object.getPrototypeOf(e) === null &&
    e[Symbol.toPrimitive] == null &&
    typeof e.toString != `function` &&
    typeof e.valueOf != `function`
    ? x(e)
    : String(e);
}
var Ce = (e) => !!(e && e.__v_isRef === !0),
  N = (e) =>
    g(e)
      ? e
      : e == null
        ? ``
        : d(e) || (v(e) && (e.toString === b || !h(e.toString)))
          ? Ce(e)
            ? N(e.value)
            : JSON.stringify(e, we, 2)
          : String(e),
  we = (e, t) =>
    Ce(t)
      ? we(e, t.value)
      : f(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (e, [t, n], r) => ((e[Te(t, r) + ` =>`] = n), e),
              {},
            ),
          }
        : p(t)
          ? { [`Set(${t.size})`]: [...t.values()].map((e) => Te(e)) }
          : _(t)
            ? Te(t)
            : v(t) && !d(t) && !te(t)
              ? String(t)
              : t,
  Te = (e, t = ``) => (_(e) ? `Symbol(${e.description ?? t})` : e),
  Ee,
  De = class {
    constructor(e = !1) {
      ((this.detached = e),
        (this._active = !0),
        (this._on = 0),
        (this.effects = []),
        (this.cleanups = []),
        (this._isPaused = !1),
        (this._warnOnRun = !0),
        (this.__v_skip = !0),
        !e &&
          Ee &&
          (Ee.active
            ? ((this.parent = Ee),
              (this.index = (Ee.scopes || (Ee.scopes = [])).push(this) - 1))
            : ((this._active = !1), (this._warnOnRun = !1))));
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        this._isPaused = !0;
        let e, t;
        if (this.scopes) {
          let n = this.scopes.slice();
          for (e = 0, t = n.length; e < t; e++) n[e].pause();
        }
        for (e = 0, t = this.effects.length; e < t; e++)
          this.effects[e].pause();
      }
    }
    resume() {
      if (this._active && this._isPaused) {
        this._isPaused = !1;
        let e, t;
        if (this.scopes) {
          let n = this.scopes.slice();
          for (e = 0, t = n.length; e < t; e++) n[e].resume();
        }
        let n = this.effects.slice();
        for (e = 0, t = n.length; e < t; e++) n[e].resume();
      }
    }
    run(e) {
      if (this._active) {
        let t = Ee;
        try {
          return ((Ee = this), e());
        } finally {
          Ee = t;
        }
      }
    }
    on() {
      ++this._on === 1 && ((this.prevScope = Ee), (Ee = this));
    }
    off() {
      if (this._on > 0 && --this._on === 0) {
        if (Ee === this) Ee = this.prevScope;
        else {
          let e = Ee;
          for (; e; ) {
            if (e.prevScope === this) {
              e.prevScope = this.prevScope;
              break;
            }
            e = e.prevScope;
          }
        }
        this.prevScope = void 0;
      }
    }
    stop(e) {
      if (this._active) {
        this._active = !1;
        let t, n;
        for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
        for (
          this.effects.length = 0, t = 0, n = this.cleanups.length;
          t < n;
          t++
        )
          this.cleanups[t]();
        if (((this.cleanups.length = 0), this.scopes)) {
          let e = this.scopes.slice();
          for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !e) {
          let e = this.parent.scopes.pop();
          e &&
            e !== this &&
            ((this.parent.scopes[this.index] = e), (e.index = this.index));
        }
        this.parent = void 0;
      }
    }
  };
function Oe(e) {
  return new De(e);
}
function ke() {
  return Ee;
}
function Ae(e, t = !1) {
  Ee && (Ee.active ? Ee.cleanups.push(e) : e());
}
var je,
  Me = new WeakSet(),
  Ne = class {
    constructor(e) {
      ((this.fn = e),
        (this.deps = void 0),
        (this.depsTail = void 0),
        (this.flags = 5),
        (this.next = void 0),
        (this.cleanup = void 0),
        (this.scheduler = void 0),
        Ee && (Ee.active ? Ee.effects.push(this) : (this.flags &= -2)));
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      this.flags & 64 &&
        ((this.flags &= -65),
        Me.has(this) && (Me.delete(this), this.trigger()));
    }
    notify() {
      (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || Le(this);
    }
    run() {
      if (!(this.flags & 1)) return this.fn();
      ((this.flags |= 2), Xe(this), Be(this));
      let e = je,
        t = Ke;
      ((je = this), (Ke = !0));
      try {
        return this.fn();
      } finally {
        (Ve(this), (je = e), (Ke = t), (this.flags &= -3));
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let e = this.deps; e; e = e.nextDep) We(e);
        ((this.deps = this.depsTail = void 0),
          Xe(this),
          this.onStop && this.onStop(),
          (this.flags &= -2));
      }
    }
    trigger() {
      this.flags & 64
        ? Me.add(this)
        : this.scheduler
          ? this.scheduler()
          : this.runIfDirty();
    }
    runIfDirty() {
      He(this) && this.run();
    }
    get dirty() {
      return He(this);
    }
  },
  Pe = 0,
  Fe,
  Ie;
function Le(e, t = !1) {
  ((e.flags |= 8), t ? ((e.next = Ie), (Ie = e)) : ((e.next = Fe), (Fe = e)));
}
function Re() {
  Pe++;
}
function ze() {
  if (--Pe > 0) return;
  if (Ie) {
    let e = Ie;
    for (Ie = void 0; e; ) {
      let t = e.next;
      ((e.next = void 0), (e.flags &= -9), (e = t));
    }
  }
  let e;
  for (; Fe; ) {
    let t = Fe;
    for (Fe = void 0; t; ) {
      let n = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (t) {
          e ||= t;
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Be(e) {
  for (let t = e.deps; t; t = t.nextDep)
    ((t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t));
}
function Ve(e) {
  let t,
    n = e.depsTail,
    r = n;
  for (; r; ) {
    let e = r.prevDep;
    (r.version === -1 ? (r === n && (n = e), We(r), Ge(r)) : (t = r),
      (r.dep.activeLink = r.prevActiveLink),
      (r.prevActiveLink = void 0),
      (r = e));
  }
  ((e.deps = t), (e.depsTail = n));
}
function He(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Ue(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function Ue(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === Ze) ||
    ((e.globalVersion = Ze),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !He(e)))
  )
    return;
  e.flags |= 2;
  let t = e.dep,
    n = je,
    r = Ke;
  ((je = e), (Ke = !0));
  try {
    Be(e);
    let n = e.fn(e._value);
    (t.version === 0 || O(n, e._value)) &&
      ((e.flags |= 128), (e._value = n), t.version++);
  } catch (e) {
    throw (t.version++, e);
  } finally {
    ((je = n), (Ke = r), Ve(e), (e.flags &= -3));
  }
}
function We(e, t = !1) {
  let { dep: n, prevSub: r, nextSub: i } = e;
  if (
    (r && ((r.nextSub = i), (e.prevSub = void 0)),
    i && ((i.prevSub = r), (e.nextSub = void 0)),
    n.subs === e && ((n.subs = r), !r && n.computed))
  ) {
    n.computed.flags &= -5;
    for (let e = n.computed.deps; e; e = e.nextDep) We(e, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ge(e) {
  let { prevDep: t, nextDep: n } = e;
  (t && ((t.nextDep = n), (e.prevDep = void 0)),
    n && ((n.prevDep = t), (e.nextDep = void 0)));
}
var Ke = !0,
  qe = [];
function Je() {
  (qe.push(Ke), (Ke = !1));
}
function Ye() {
  let e = qe.pop();
  Ke = e === void 0 || e;
}
function Xe(e) {
  let { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    let e = je;
    je = void 0;
    try {
      t();
    } finally {
      je = e;
    }
  }
}
var Ze = 0,
  Qe = class {
    constructor(e, t) {
      ((this.sub = e),
        (this.dep = t),
        (this.version = t.version),
        (this.nextDep =
          this.prevDep =
          this.nextSub =
          this.prevSub =
          this.prevActiveLink =
            void 0));
    }
  },
  $e = class {
    constructor(e) {
      ((this.computed = e),
        (this.version = 0),
        (this.activeLink = void 0),
        (this.subs = void 0),
        (this.map = void 0),
        (this.key = void 0),
        (this.sc = 0),
        (this.__v_skip = !0));
    }
    track(e) {
      if (!je || !Ke || je === this.computed) return;
      let t = this.activeLink;
      if (t === void 0 || t.sub !== je)
        ((t = this.activeLink = new Qe(je, this)),
          je.deps
            ? ((t.prevDep = je.depsTail),
              (je.depsTail.nextDep = t),
              (je.depsTail = t))
            : (je.deps = je.depsTail = t),
          et(t));
      else if (t.version === -1 && ((t.version = this.version), t.nextDep)) {
        let e = t.nextDep;
        ((e.prevDep = t.prevDep),
          t.prevDep && (t.prevDep.nextDep = e),
          (t.prevDep = je.depsTail),
          (t.nextDep = void 0),
          (je.depsTail.nextDep = t),
          (je.depsTail = t),
          je.deps === t && (je.deps = e));
      }
      return t;
    }
    trigger(e) {
      (this.version++, Ze++, this.notify(e));
    }
    notify(e) {
      Re();
      try {
        for (let e = this.subs; e; e = e.prevSub)
          e.sub.notify() && e.sub.dep.notify();
      } finally {
        ze();
      }
    }
  };
function et(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    let t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let e = t.deps; e; e = e.nextDep) et(e);
    }
    let n = e.dep.subs;
    (n !== e && ((e.prevSub = n), n && (n.nextSub = e)), (e.dep.subs = e));
  }
}
var tt = new WeakMap(),
  nt = Symbol(``),
  rt = Symbol(``),
  it = Symbol(``);
function at(e, t, n) {
  if (Ke && je) {
    let t = tt.get(e);
    t || tt.set(e, (t = new Map()));
    let r = t.get(n);
    (r || (t.set(n, (r = new $e())), (r.map = t), (r.key = n)), r.track());
  }
}
function ot(e, t, n, r, i, a) {
  let o = tt.get(e);
  if (!o) {
    Ze++;
    return;
  }
  let s = (e) => {
    e && e.trigger();
  };
  if ((Re(), t === `clear`)) o.forEach(s);
  else {
    let i = d(e),
      a = i && S(n);
    if (i && n === `length`) {
      let e = Number(r);
      o.forEach((t, n) => {
        (n === `length` || n === it || (!_(n) && n >= e)) && s(t);
      });
    } else
      switch (
        ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(it)), t)
      ) {
        case `add`:
          i ? a && s(o.get(`length`)) : (s(o.get(nt)), f(e) && s(o.get(rt)));
          break;
        case `delete`:
          i || (s(o.get(nt)), f(e) && s(o.get(rt)));
          break;
        case `set`:
          f(e) && s(o.get(nt));
      }
  }
  ze();
}
function st(e, t) {
  let n = tt.get(e);
  return n && n.get(t);
}
function ct(e) {
  let t = P(e);
  return t === e || (at(t, `iterate`, it), Zt(e))
    ? t
    : Xt(e)
      ? Yt(e)
        ? t.map((e) => tn(en(e)))
        : t.map(tn)
      : t.map(en);
}
function lt(e) {
  return (at((e = P(e)), `iterate`, it), e);
}
function ut(e, t) {
  return Xt(e) ? tn(Yt(e) ? en(t) : t) : en(t);
}
var dt = {
  __proto__: null,
  [Symbol.iterator]() {
    return ft(this, Symbol.iterator, (e) => ut(this, e));
  },
  concat(...e) {
    return ct(this).concat(...e.map((e) => (d(e) ? ct(e) : e)));
  },
  entries() {
    return ft(this, `entries`, (e) => ((e[1] = ut(this, e[1])), e));
  },
  every(e, t) {
    return ht(this, `every`, e, t, void 0, arguments);
  },
  filter(e, t) {
    return ht(
      this,
      `filter`,
      e,
      t,
      (e) => e.map((e) => ut(this, e)),
      arguments,
    );
  },
  find(e, t) {
    return ht(this, `find`, e, t, (e) => ut(this, e), arguments);
  },
  findIndex(e, t) {
    return ht(this, `findIndex`, e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ht(this, `findLast`, e, t, (e) => ut(this, e), arguments);
  },
  findLastIndex(e, t) {
    return ht(this, `findLastIndex`, e, t, void 0, arguments);
  },
  forEach(e, t) {
    return ht(this, `forEach`, e, t, void 0, arguments);
  },
  includes(...e) {
    return _t(this, `includes`, e);
  },
  indexOf(...e) {
    return _t(this, `indexOf`, e);
  },
  join(e) {
    return ct(this).join(e);
  },
  lastIndexOf(...e) {
    return _t(this, `lastIndexOf`, e);
  },
  map(e, t) {
    return ht(this, `map`, e, t, void 0, arguments);
  },
  pop() {
    return vt(this, `pop`);
  },
  push(...e) {
    return vt(this, `push`, e);
  },
  reduce(e, ...t) {
    return gt(this, `reduce`, e, t);
  },
  reduceRight(e, ...t) {
    return gt(this, `reduceRight`, e, t);
  },
  shift() {
    return vt(this, `shift`);
  },
  some(e, t) {
    return ht(this, `some`, e, t, void 0, arguments);
  },
  splice(...e) {
    return vt(this, `splice`, e);
  },
  toReversed() {
    return ct(this).toReversed();
  },
  toSorted(e) {
    return ct(this).toSorted(e);
  },
  toSpliced(...e) {
    return ct(this).toSpliced(...e);
  },
  unshift(...e) {
    return vt(this, `unshift`, e);
  },
  values() {
    return ft(this, `values`, (e) => ut(this, e));
  },
};
function ft(e, t, n) {
  let r = lt(e),
    i = r[t],
    a = i.call(r);
  if (r !== e && !Zt(e)) {
    if (a[Symbol.toStringTag] === `Array Iterator`) {
      let e = Object.create(Object.getPrototypeOf(a));
      return (
        (e.next = () => pt(a.next(), n)),
        i !== mt[t] &&
          Object.defineProperties(e, {
            return: {
              get() {
                let e = a.return;
                return typeof e == `function` ? e.bind(a) : e;
              },
            },
            throw: {
              get() {
                let e = a.throw;
                return typeof e == `function` ? e.bind(a) : e;
              },
            },
          }),
        e
      );
    }
    ((a._next = a.next), (a.next = () => pt(a._next(), n)));
  }
  return a;
}
function pt(e, t) {
  return (e.done || (e.value = t(e.value)), e);
}
var mt = Array.prototype;
function ht(e, t, n, r, i, a) {
  let o = lt(e),
    s = o !== e && !Zt(e),
    c = o[t];
  if (c !== mt[t]) {
    let t = c.apply(e, a);
    return s ? en(t) : t;
  }
  let l = n;
  o !== e &&
    (s
      ? (l = function (t, r) {
          return n.call(this, ut(e, t), r, e);
        })
      : n.length > 2 &&
        (l = function (t, r) {
          return n.call(this, t, r, e);
        }));
  let u = c.call(o, l, r);
  return s && i ? i(u) : u;
}
function gt(e, t, n, r) {
  let i = lt(e),
    a = i !== e && !Zt(e),
    o = n,
    s = !1;
  i !== e &&
    (a
      ? ((s = r.length === 0),
        (o = function (t, r, i) {
          return (
            s && ((s = !1), (t = ut(e, t))),
            n.call(this, t, ut(e, r), i, e)
          );
        }))
      : n.length > 3 &&
        (o = function (t, r, i) {
          return n.call(this, t, r, i, e);
        }));
  let c = i[t](o, ...r);
  return s ? ut(e, c) : c;
}
function _t(e, t, n) {
  let r = P(e);
  at(r, `iterate`, it);
  let i = r[t](...n);
  return (i === -1 || i === !1) && Qt(n[0])
    ? ((n[0] = P(n[0])), r[t](...n))
    : i;
}
function vt(e, t, n = []) {
  (Je(), Re());
  let r = P(e)[t].apply(e, n);
  return (ze(), Ye(), r);
}
var yt = e(`__proto__,__v_isRef,__isVue`),
  bt = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== `arguments` && e !== `caller`)
      .map((e) => Symbol[e])
      .filter(_),
  );
function xt(e) {
  _(e) || (e = String(e));
  let t = P(this);
  return (at(t, `has`, e), t.hasOwnProperty(e));
}
var St = class {
    constructor(e = !1, t = !1) {
      ((this._isReadonly = e), (this._isShallow = t));
    }
    get(e, t, n) {
      if (t === `__v_skip`) return e.__v_skip;
      let r = this._isReadonly,
        i = this._isShallow;
      if (t === `__v_isReactive`) return !r;
      if (t === `__v_isReadonly`) return r;
      if (t === `__v_isShallow`) return i;
      if (t === `__v_raw`)
        return n === (r ? (i ? Ht : Vt) : i ? Bt : zt).get(e) ||
          Object.getPrototypeOf(e) === Object.getPrototypeOf(n)
          ? e
          : void 0;
      let a = d(e);
      if (!r) {
        let e;
        if (a && (e = dt[t])) return e;
        if (t === `hasOwnProperty`) return xt;
      }
      let o = Reflect.get(e, t, nn(e) ? e : n);
      if ((_(t) ? bt.has(t) : yt(t)) || (r || at(e, `get`, t), i)) return o;
      if (nn(o)) {
        let e = a && S(t) ? o : o.value;
        return r && v(e) ? Kt(e) : e;
      }
      return v(o) ? (r ? Kt(o) : Wt(o)) : o;
    }
  },
  Ct = class extends St {
    constructor(e = !1) {
      super(!1, e);
    }
    set(e, t, n, r) {
      let i = e[t],
        a = d(e) && S(t);
      if (!this._isShallow) {
        let e = Xt(i);
        if (
          (!Zt(n) && !Xt(n) && ((i = P(i)), (n = P(n))), !a && nn(i) && !nn(n))
        )
          return (e || (i.value = n), !0);
      }
      let o = a ? Number(t) < e.length : u(e, t),
        s = Reflect.set(e, t, n, nn(e) ? e : r);
      return (
        e === P(r) &&
          s &&
          (o ? O(n, i) && ot(e, `set`, t, n, i) : ot(e, `add`, t, n)),
        s
      );
    }
    deleteProperty(e, t) {
      let n = u(e, t),
        r = e[t],
        i = Reflect.deleteProperty(e, t);
      return (i && n && ot(e, `delete`, t, void 0, r), i);
    }
    has(e, t) {
      let n = Reflect.has(e, t);
      return ((_(t) && bt.has(t)) || at(e, `has`, t), n);
    }
    ownKeys(e) {
      return (at(e, `iterate`, d(e) ? `length` : nt), Reflect.ownKeys(e));
    }
  },
  wt = class extends St {
    constructor(e = !1) {
      super(!0, e);
    }
    set(e, t) {
      return !0;
    }
    deleteProperty(e, t) {
      return !0;
    }
  },
  Tt = new Ct(),
  Et = new wt(),
  Dt = new Ct(!0),
  Ot = new wt(!0),
  kt = (e) => e,
  At = (e) => Reflect.getPrototypeOf(e);
function jt(e, t, n) {
  return function (...r) {
    let i = this.__v_raw,
      a = P(i),
      o = f(a),
      c = e === `entries` || (e === Symbol.iterator && o),
      l = e === `keys` && o,
      u = i[e](...r),
      d = n ? kt : t ? tn : en;
    return (
      !t && at(a, `iterate`, l ? rt : nt),
      s(Object.create(u), {
        next() {
          let { value: e, done: t } = u.next();
          return t
            ? { value: e, done: t }
            : { value: c ? [d(e[0]), d(e[1])] : d(e), done: t };
        },
      })
    );
  };
}
function Mt(e) {
  return function (...t) {
    return e === `delete` ? !1 : e === `clear` ? void 0 : this;
  };
}
function Nt(e, t) {
  let n = {
    get(n) {
      let r = this.__v_raw,
        i = P(r),
        a = P(n);
      e || (O(n, a) && at(i, `get`, n), at(i, `get`, a));
      let { has: o } = At(i),
        s = t ? kt : e ? tn : en;
      if (o.call(i, n)) return s(r.get(n));
      if (o.call(i, a)) return s(r.get(a));
      r !== i && r.get(n);
    },
    get size() {
      let t = this.__v_raw;
      return (!e && at(P(t), `iterate`, nt), t.size);
    },
    has(t) {
      let n = this.__v_raw,
        r = P(n),
        i = P(t);
      return (
        e || (O(t, i) && at(r, `has`, t), at(r, `has`, i)),
        t === i ? n.has(t) : n.has(t) || n.has(i)
      );
    },
    forEach(n, r) {
      let i = this,
        a = i.__v_raw,
        o = P(a),
        s = t ? kt : e ? tn : en;
      return (
        !e && at(o, `iterate`, nt),
        a.forEach((e, t) => n.call(r, s(e), s(t), i))
      );
    },
  };
  return (
    s(
      n,
      e
        ? {
            add: Mt(`add`),
            set: Mt(`set`),
            delete: Mt(`delete`),
            clear: Mt(`clear`),
          }
        : {
            add(e) {
              let n = P(this),
                r = At(n),
                i = P(e),
                a = !t && !Zt(e) && !Xt(e) ? i : e;
              return (
                r.has.call(n, a) ||
                  (O(e, a) && r.has.call(n, e)) ||
                  (O(i, a) && r.has.call(n, i)) ||
                  (n.add(a), ot(n, `add`, a, a)),
                this
              );
            },
            set(e, n) {
              t || Zt(n) || Xt(n) || (n = P(n));
              let r = P(this),
                { has: i, get: a } = At(r),
                o = i.call(r, e);
              o ||= ((e = P(e)), i.call(r, e));
              let s = a.call(r, e);
              return (
                r.set(e, n),
                o ? O(n, s) && ot(r, `set`, e, n, s) : ot(r, `add`, e, n),
                this
              );
            },
            delete(e) {
              let t = P(this),
                { has: n, get: r } = At(t),
                i = n.call(t, e);
              i ||= ((e = P(e)), n.call(t, e));
              let a = r ? r.call(t, e) : void 0,
                o = t.delete(e);
              return (i && ot(t, `delete`, e, void 0, a), o);
            },
            clear() {
              let e = P(this),
                t = e.size !== 0,
                n = e.clear();
              return (t && ot(e, `clear`, void 0, void 0, void 0), n);
            },
          },
    ),
    [`keys`, `values`, `entries`, Symbol.iterator].forEach((r) => {
      n[r] = jt(r, e, t);
    }),
    n
  );
}
function Pt(e, t) {
  let n = Nt(e, t);
  return (r, i, a) =>
    i === `__v_isReactive`
      ? !e
      : i === `__v_isReadonly`
        ? e
        : i === `__v_isShallow`
          ? t
          : i === `__v_raw`
            ? r
            : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Ft = { get: Pt(!1, !1) },
  It = { get: Pt(!1, !0) },
  Lt = { get: Pt(!0, !1) },
  Rt = { get: Pt(!0, !0) },
  zt = new WeakMap(),
  Bt = new WeakMap(),
  Vt = new WeakMap(),
  Ht = new WeakMap();
function Ut(e) {
  switch (e) {
    case `Object`:
    case `Array`:
      return 1;
    case `Map`:
    case `Set`:
    case `WeakMap`:
    case `WeakSet`:
      return 2;
    default:
      return 0;
  }
}
function Wt(e) {
  return Xt(e) ? e : Jt(e, !1, Tt, Ft, zt);
}
function Gt(e) {
  return Jt(e, !1, Dt, It, Bt);
}
function Kt(e) {
  return Jt(e, !0, Et, Lt, Vt);
}
function qt(e) {
  return Jt(e, !0, Ot, Rt, Ht);
}
function Jt(e, t, n, r, i) {
  if (
    !v(e) ||
    (e.__v_raw && !(t && e.__v_isReactive)) ||
    e.__v_skip ||
    !Object.isExtensible(e)
  )
    return e;
  let a = i.get(e);
  if (a) return a;
  let o = Ut(ee(e));
  if (o === 0) return e;
  let s = new Proxy(e, o === 2 ? r : n);
  return (i.set(e, s), s);
}
function Yt(e) {
  return Xt(e) ? Yt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Xt(e) {
  return !!(e && e.__v_isReadonly);
}
function Zt(e) {
  return !!(e && e.__v_isShallow);
}
function Qt(e) {
  return e ? !!e.__v_raw : !1;
}
function P(e) {
  let t = e && e.__v_raw;
  return t ? P(t) : e;
}
function $t(e) {
  return (
    !u(e, `__v_skip`) && Object.isExtensible(e) && A(e, `__v_skip`, !0),
    e
  );
}
var en = (e) => (v(e) ? Wt(e) : e),
  tn = (e) => (v(e) ? Kt(e) : e);
function nn(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function F(e) {
  return an(e, !1);
}
function rn(e) {
  return an(e, !0);
}
function an(e, t) {
  return nn(e) ? e : new on(e, t);
}
var on = class {
  constructor(e, t) {
    ((this.dep = new $e()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = t ? e : P(e)),
      (this._value = t ? e : en(e)),
      (this.__v_isShallow = t));
  }
  get value() {
    return (this.dep.track(), this._value);
  }
  set value(e) {
    let t = this._rawValue,
      n = this.__v_isShallow || Zt(e) || Xt(e);
    ((e = n ? e : P(e)),
      O(e, t) &&
        ((this._rawValue = e),
        (this._value = n ? e : en(e)),
        this.dep.trigger()));
  }
};
function sn(e) {
  e.dep && e.dep.trigger();
}
function I(e) {
  return nn(e) ? e.value : e;
}
function L(e) {
  return h(e) ? e() : I(e);
}
var cn = {
  get: (e, t, n) => (t === `__v_raw` ? e : I(Reflect.get(e, t, n))),
  set: (e, t, n, r) => {
    let i = e[t];
    return nn(i) && !nn(n) ? ((i.value = n), !0) : Reflect.set(e, t, n, r);
  },
};
function ln(e) {
  return Yt(e) ? e : new Proxy(e, cn);
}
var un = class {
  constructor(e) {
    ((this.__v_isRef = !0), (this._value = void 0));
    let t = (this.dep = new $e()),
      { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
    ((this._get = n), (this._set = r));
  }
  get value() {
    return (this._value = this._get());
  }
  set value(e) {
    this._set(e);
  }
};
function dn(e) {
  return new un(e);
}
function fn(e) {
  let t = d(e) ? Array(e.length) : {};
  for (let n in e) t[n] = gn(e, n);
  return t;
}
var pn = class {
    constructor(e, t, n) {
      ((this._object = e),
        (this._defaultValue = n),
        (this.__v_isRef = !0),
        (this._value = void 0),
        (this._key = _(t) ? t : String(t)),
        (this._raw = P(e)));
      let r = !0,
        i = e;
      if (!d(e) || _(this._key) || !S(this._key))
        do r = !Qt(i) || Zt(i);
        while (r && (i = i.__v_raw));
      this._shallow = r;
    }
    get value() {
      let e = this._object[this._key];
      return (
        this._shallow && (e = I(e)),
        (this._value = e === void 0 ? this._defaultValue : e)
      );
    }
    set value(e) {
      if (this._shallow && nn(this._raw[this._key])) {
        let t = this._object[this._key];
        if (nn(t)) {
          t.value = e;
          return;
        }
      }
      this._object[this._key] = e;
    }
    get dep() {
      return st(this._raw, this._key);
    }
  },
  mn = class {
    constructor(e) {
      ((this._getter = e),
        (this.__v_isRef = !0),
        (this.__v_isReadonly = !0),
        (this._value = void 0));
    }
    get value() {
      return (this._value = this._getter());
    }
  };
function hn(e, t, n) {
  return nn(e)
    ? e
    : h(e)
      ? new mn(e)
      : v(e) && arguments.length > 1
        ? gn(e, t, n)
        : F(e);
}
function gn(e, t, n) {
  return new pn(e, t, n);
}
var _n = class {
  constructor(e, t, n) {
    ((this.fn = e),
      (this.setter = t),
      (this._value = void 0),
      (this.dep = new $e(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = Ze - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !t),
      (this.isSSR = n));
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && je !== this))
      return (Le(this, !0), !0);
  }
  get value() {
    let e = this.dep.track();
    return (Ue(this), e && (e.version = this.dep.version), this._value);
  }
  set value(e) {
    this.setter && this.setter(e);
  }
};
function vn(e, t, n = !1) {
  let r, i;
  return (h(e) ? (r = e) : ((r = e.get), (i = e.set)), new _n(r, i, n));
}
var yn = {},
  bn = new WeakMap(),
  xn = void 0;
function Sn(e, t = !1, n = xn) {
  if (n) {
    let t = bn.get(n);
    (t || bn.set(n, (t = [])), t.push(e));
  }
}
function Cn(e, n, i = t) {
  let {
      immediate: a,
      deep: o,
      once: s,
      scheduler: l,
      augmentJob: u,
      call: f,
    } = i,
    p = (e) => (o ? e : Zt(e) || o === !1 || o === 0 ? wn(e, 1) : wn(e)),
    m,
    g,
    _,
    v,
    y = !1,
    b = !1;
  if (
    (nn(e)
      ? ((g = () => e.value), (y = Zt(e)))
      : Yt(e)
        ? ((g = () => p(e)), (y = !0))
        : d(e)
          ? ((b = !0),
            (y = e.some((e) => Yt(e) || Zt(e))),
            (g = () =>
              e.map((e) => {
                if (nn(e)) return e.value;
                if (Yt(e)) return p(e);
                if (h(e)) return f ? f(e, 2) : e();
              })))
          : (g = h(e)
              ? n
                ? f
                  ? () => f(e, 2)
                  : e
                : () => {
                    if (_) {
                      Je();
                      try {
                        _();
                      } finally {
                        Ye();
                      }
                    }
                    let t = xn;
                    xn = m;
                    try {
                      return f ? f(e, 3, [v]) : e(v);
                    } finally {
                      xn = t;
                    }
                  }
              : r),
    n && o)
  ) {
    let e = g,
      t = o === !0 ? 1 / 0 : o;
    g = () => wn(e(), t);
  }
  let x = ke(),
    ee = () => {
      (m.stop(), x && x.active && c(x.effects, m));
    };
  if (s && n) {
    let e = n;
    n = (...t) => {
      try {
        return e(...t);
      } finally {
        ee();
      }
    };
  }
  let te = b ? Array(e.length).fill(yn) : yn,
    S = (e) => {
      if (m.flags & 1 && (m.dirty || e)) {
        if (n) {
          let t = m.run();
          if (e || o || y || (b ? t.some((e, t) => O(e, te[t])) : O(t, te))) {
            let e = xn;
            Je();
            try {
              (_ && _(), (xn = m));
              let e = [t, te === yn ? void 0 : b && te[0] === yn ? [] : te, v];
              ((te = t), f ? f(n, 3, e) : n(...e));
            } finally {
              ((xn = e), Ye());
            }
          }
        } else m.run();
      }
    };
  return (
    u && u(S),
    (m = new Ne(g)),
    (m.scheduler = l ? () => l(S, !1) : S),
    (v = (e) => Sn(e, !1, m)),
    (_ = m.onStop =
      () => {
        let e = bn.get(m);
        if (e) {
          if (f) f(e, 4);
          else for (let t of e) t();
          bn.delete(m);
        }
      }),
    n ? (a ? S(!0) : (te = m.run())) : l ? l(S.bind(null, !0), !0) : m.run(),
    (ee.pause = m.pause.bind(m)),
    (ee.resume = m.resume.bind(m)),
    (ee.stop = ee),
    ee
  );
}
function wn(e, t = 1 / 0, n) {
  if (
    t <= 0 ||
    !v(e) ||
    e.__v_skip ||
    ((n ||= new Map()), (n.get(e) || 0) >= t)
  )
    return e;
  if ((n.set(e, t), t--, nn(e))) wn(e.value, t, n);
  else if (d(e)) for (let r = 0; r < e.length; r++) wn(e[r], t, n);
  else if (p(e) || f(e))
    e.forEach((e) => {
      wn(e, t, n);
    });
  else if (te(e)) {
    for (let r in e) wn(e[r], t, n);
    for (let r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && wn(e[r], t, n);
  }
  return e;
}
function Tn(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (e) {
    Dn(e, t, n);
  }
}
function En(e, t, n, r) {
  if (h(e)) {
    let i = Tn(e, t, n, r);
    return (
      i &&
        y(i) &&
        i.catch((e) => {
          Dn(e, t, n, void 0, !0);
        }),
      i
    );
  }
  if (d(e)) {
    let i = [];
    for (let a = 0; a < e.length; a++) i.push(En(e[a], t, n, r));
    return i;
  }
}
function Dn(e, n, r, i = !0, a = !1) {
  let o = n ? n.vnode : null,
    { errorHandler: s, throwUnhandledErrorInProduction: c } =
      (n && n.appContext.config) || t;
  if (n) {
    let t = n.parent,
      i = n.proxy,
      o = `https://vuejs.org/error-reference/#runtime-${r}`;
    for (; t; ) {
      let n = t.ec;
      if (n && !t.isUnmounted && (!a || t.scope.active)) {
        for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
      }
      t = t.parent;
    }
    if (s) {
      (Je(), Tn(s, null, 10, [e, i, o]), Ye());
      return;
    }
  }
  On(e, r, o, i, c);
}
function On(e, t, n, r = !0, i = !1) {
  if (i) throw e;
  console.error(e);
}
var kn = [],
  An = -1,
  jn = [],
  Mn = null,
  Nn = 0,
  Pn = Promise.resolve(),
  Fn = null;
function In(e) {
  let t = Fn || Pn;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ln(e) {
  let t = An + 1,
    n = kn.length;
  for (; t < n; ) {
    let r = (t + n) >>> 1,
      i = kn[r],
      a = Gn(i);
    a < e || (a === e && i.flags & 2) ? (t = r + 1) : (n = r);
  }
  return t;
}
function Rn(e) {
  if (!(e.flags & 1)) {
    let t = Gn(e),
      n = kn[kn.length - 1];
    (!n || (!(e.flags & 2) && t >= Gn(n)) ? kn.push(e) : kn.splice(Ln(t), 0, e),
      (e.flags |= 1),
      zn());
  }
}
function zn() {
  Fn ||= Pn.then(Kn);
}
function Bn(e) {
  if (!d(e))
    Mn && e.id === -1
      ? Mn.splice(Nn + 1, 0, e)
      : e.flags & 1 || (jn.push(e), (e.flags |= 1));
  else for (let t = 0; t < e.length; t++) jn.push(e[t]);
  zn();
}
function Vn(e, t, n, r = An + 1) {
  for (; r < kn.length; r++) {
    let n = kn[r];
    if (n && n.flags & 2) {
      if ((e && n.id !== e.uid) || (t !== void 0 && !(n.id >= t))) continue;
      (kn.splice(r, 1),
        (r = e ? r - 1 : An),
        n.flags & 4 && (n.flags &= -2),
        n(),
        n.flags & 4 || (n.flags &= -2));
    }
  }
}
function Hn(e, t, n = 0) {
  if (jn.length) {
    let e = jn,
      r = 0;
    if (t) {
      e = [];
      for (let i = 0; i < jn.length; i++) {
        let a = jn[i];
        (a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n)
          ? (jn[r++] = a)
          : e.push(a);
      }
    }
    let i = [...new Set(e)].sort((e, t) => Gn(e) - Gn(t));
    if (((jn.length = r), Mn)) {
      for (let e = 0; e < i.length; e++) Mn.push(i[e]);
      return;
    }
    for (Mn = i, Nn = 0; Nn < Mn.length; Nn++) {
      let e = Mn[Nn];
      (e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), (e.flags &= -2));
    }
    ((Mn = null), (Nn = 0));
  }
}
var Un = !1;
function Wn(e, t) {
  if (Un) {
    e();
    return;
  }
  let n = t === void 0 ? void 0 : new Set(jn);
  (e(), (Un = !0));
  try {
    (Vn(void 0, t), Hn(void 0, n, t));
  } finally {
    Un = !1;
  }
}
var Gn = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function Kn(e) {
  try {
    for (An = 0; An < kn.length; An++) {
      let e = kn[An];
      e &&
        !(e.flags & 8) &&
        (e.flags & 4 && (e.flags &= -2),
        Tn(e, e.i, e.i ? 15 : 14),
        e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; An < kn.length; An++) {
      let e = kn[An];
      e && (e.flags &= -2);
    }
    ((An = -1),
      (kn.length = 0),
      Hn(e),
      (Fn = null),
      (kn.length || jn.length) && Kn(e));
  }
}
var qn = null,
  Jn = null;
function Yn(e) {
  let t = qn;
  return ((qn = e), (Jn = (e && e.type.__scopeId) || null), t);
}
function R(e, t = qn, n) {
  if (!t || e._n) return e;
  let r = (...n) => {
    r._d && Pa(-1);
    let i = Yn(t),
      a = Aa.length,
      o;
    try {
      o = e(...n);
    } finally {
      for (let e = Aa.length; e > a; e--) Ma();
      (Yn(i), r._d && Pa(1));
    }
    return o;
  };
  return ((r._n = !0), (r._c = !0), (r._d = !0), r);
}
function Xn(e, t, n, r) {
  let i = e;
  if (r === `beforeMount`) e._mount = e;
  else if (r === `beforeUpdate`) {
    let n = t && t._mount;
    n && ((n._latest = e), (e._mount = n));
  } else if (r === `mounted`) {
    let t = e._latest;
    ((e._mount = e._latest = void 0), t && ((i = t), (t._mount = void 0)));
  }
  let a = i.dirs,
    o = t && t.dirs;
  for (let c = 0; c < a.length; c++) {
    let l = a[c];
    o
      ? (l.oldValue = o[c].value)
      : r === `mounted` &&
        l.oldValue !== void 0 &&
        (l = s({}, l, { oldValue: void 0 }));
    let u = l.dir[r];
    u && (Je(), En(u, n, 8, [e.el, l, i, t]), Ye());
  }
}
function Zn(e, t) {
  if (Qa) {
    let n = Qa.provides,
      r = Qa.parent && Qa.parent.provides;
    (r === n && (n = Qa.provides = Object.create(r)), (n[e] = t));
  }
}
function Qn(e, t, n = !1) {
  let r = $a();
  if (r || Pi) {
    let i = Pi
      ? Pi._context.provides
      : r
        ? r.parent == null || r.ce
          ? r.vnode.appContext && r.vnode.appContext.provides
          : r.parent.provides
        : void 0;
    if (i && e in i) return i[e];
    if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
  }
}
function $n() {
  return !!($a() || Pi);
}
var er = Symbol.for(`v-scx`),
  tr = () => Qn(er);
function nr(e, t) {
  return ir(e, null, t);
}
function rr(e, t) {
  return ir(e, null, { flush: `sync` });
}
function z(e, t, n) {
  return ir(e, t, n);
}
function ir(e, n, i = t) {
  let { immediate: a, deep: o, flush: c, once: l } = i,
    u = s({}, i),
    d = (n && a) || (!n && c !== `post`),
    f;
  if (ao) {
    if (c === `sync`) {
      let e = tr();
      f = e.__watcherHandles ||= [];
    } else if (!d) {
      let e = () => {};
      return ((e.stop = r), (e.resume = r), (e.pause = r), e);
    }
  }
  let p = Qa;
  u.call = (e, t, n) => En(e, p, t, n);
  let m = !1;
  (c === `post`
    ? (u.scheduler = (e) => {
        ((e.i = p), pa(e, p && p.suspense));
      })
    : c !== `sync` &&
      ((m = !0),
      (u.scheduler = (e, t) => {
        t ? e() : Rn(e);
      })),
    (u.augmentJob = (e) => {
      (n && (e.flags |= 4),
        m && ((e.flags |= 2), p && ((e.id = p.uid), (e.i = p))));
    }));
  let h = Cn(e, n, u);
  return (ao && (f ? f.push(h) : d && h()), h);
}
function ar(e, t, n) {
  let r = this.proxy,
    i = g(e) ? (e.includes(`.`) ? or(r, e) : () => r[e]) : e.bind(r, r),
    a;
  h(t) ? (a = t) : ((a = t.handler), (n = t));
  let o = no(this),
    s = ir(i, a.bind(r), n);
  return (o(), s);
}
function or(e, t) {
  let n = t.split(`.`);
  return () => {
    let t = e;
    for (let e = 0; e < n.length && t; e++) t = t[n[e]];
    return t;
  };
}
var sr = new WeakMap(),
  cr = Symbol(`_vte`),
  lr = (e) => e.__isTeleport,
  ur = (e) => e && (e.disabled || e.disabled === ``),
  dr = (e) => e && (e.defer || e.defer === ``),
  fr = (e) => typeof SVGElement < `u` && e instanceof SVGElement,
  pr = (e) => typeof MathMLElement == `function` && e instanceof MathMLElement,
  mr = (e, t) => {
    let n = e && e.to;
    return g(n) ? (t ? t(n) : null) : n;
  },
  hr = {
    name: `Teleport`,
    __isTeleport: !0,
    process(e, t, n, r, i, a, o, s, c, l) {
      let {
          mc: u,
          pc: d,
          pbc: f,
          o: {
            insert: p,
            querySelector: m,
            createText: h,
            createComment: g,
            parentNode: _,
          },
        } = l,
        v = ur(t.props),
        { dynamicChildren: y } = t,
        b = (e, t, n) => {
          e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
        },
        x = (e = t) => {
          let n = ur(e.props),
            r = (e.target = mr(e.props, m)),
            a = br(r, e, h, p);
          r &&
            (o !== `svg` && fr(r)
              ? (o = `svg`)
              : o !== `mathml` && pr(r) && (o = `mathml`),
            i &&
              i.isCE &&
              (
                i.ce._teleportTargets || (i.ce._teleportTargets = new Set())
              ).add(r),
            n || (b(e, r, a), yr(e, !1)));
        },
        ee = (e) => {
          let t = () => {
            if (sr.get(e) === t) {
              if ((sr.delete(e), ur(e.props))) {
                let t = _(e.el) || n;
                (b(e, t, e.anchor), yr(e, !0));
              }
              x(e);
            }
          };
          (sr.set(e, t), pa(t, a));
        };
      if (e == null) {
        let e = (t.el = h(``)),
          i = (t.anchor = h(``));
        if ((p(e, n, r), p(i, n, r), dr(t.props) || (a && a.pendingBranch))) {
          ee(t);
          return;
        }
        (v && (b(t, n, i), yr(t, !0)), x());
      } else {
        t.el = e.el;
        let r = (t.anchor = e.anchor),
          u = sr.get(e);
        if (u) {
          ((u.flags |= 8), sr.delete(e), ee(t));
          return;
        }
        t.targetStart = e.targetStart;
        let p = (t.target = e.target),
          h = (t.targetAnchor = e.targetAnchor),
          g = ur(e.props),
          _ = g ? n : p,
          b = g ? r : h;
        if (
          (o === `svg` || fr(p)
            ? (o = `svg`)
            : (o === `mathml` || pr(p)) && (o = `mathml`),
          y
            ? (f(e.dynamicChildren, y, _, i, a, o, s), ya(e, t, !0))
            : c || d(e, t, _, b, i, a, o, s, !1),
          v)
        )
          g
            ? t.props &&
              e.props &&
              t.props.to !== e.props.to &&
              (t.props.to = e.props.to)
            : gr(t, n, r, l, 1);
        else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
          let e = mr(t.props, m);
          e && ((t.target = e), gr(t, e, null, l, 0));
        } else g && gr(t, p, h, l, 1);
        yr(t, v);
      }
    },
    remove(e, t, n, { um: r, o: { remove: i } }, a) {
      let {
          shapeFlag: o,
          children: s,
          anchor: c,
          targetStart: l,
          targetAnchor: u,
          target: d,
          props: f,
        } = e,
        p = ur(f),
        m = a || !p,
        h = sr.get(e);
      if (
        (h && ((h.flags |= 8), sr.delete(e)),
        d && (i(l), i(u)),
        a && i(c),
        !h && (p || d) && o & 16)
      )
        for (let e = 0; e < s.length; e++) {
          let i = s[e];
          r(i, t, n, m, !!i.dynamicChildren);
        }
    },
    move: gr,
    hydrate: _r,
  };
function gr(e, t, n, { o: { insert: r }, m: i }, a = 2) {
  a === 0 &&
    (e.targetStart && r(e.targetStart, t, n),
    r(e.targetAnchor, t, n),
    (n = e.targetAnchor));
  let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e,
    d = a === 2;
  if ((d && r(o, t, n), !sr.has(e) && (!d || ur(u)) && c & 16))
    for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
  d && r(s, t, n);
}
function _r(
  e,
  t,
  n,
  r,
  i,
  a,
  {
    o: {
      nextSibling: o,
      parentNode: s,
      querySelector: c,
      insert: l,
      createText: u,
    },
  },
  d,
) {
  function f(e, n) {
    let r = n;
    for (; r; ) {
      if (r && r.nodeType === 8) {
        if (r.data === `teleport start anchor`) t.targetStart = r;
        else if (r.data === `teleport anchor`) {
          ((t.targetAnchor = r),
            (e._lpa = t.targetAnchor && o(t.targetAnchor)));
          break;
        }
      }
      r = o(r);
    }
  }
  function p(e, t) {
    t.anchor = d(o(e), t, s(e), n, r, i, a);
  }
  let m = (t.target = mr(t.props, c)),
    h = ur(t.props);
  if (m) {
    let c = m._lpa || m.firstChild;
    (t.shapeFlag & 16 &&
      (h
        ? (f(m, c),
          p(e, t),
          t.targetAnchor || br(m, t, u, l, s(e) === m ? e : null))
        : ((t.anchor = o(e)),
          f(m, c),
          t.targetAnchor || br(m, t, u, l),
          d(c && o(c), t, m, n, r, i, a))),
      yr(t, h));
  } else
    h &&
      t.shapeFlag & 16 &&
      (p(e, t), (t.targetStart = e), (t.targetAnchor = o(e)));
  return t.anchor && o(t.anchor);
}
var vr = hr;
function yr(e, t) {
  let n = e.ctx;
  n && n.ut && (t ? n.ut(e.el, e.anchor) : n.ut(e.targetStart, e.targetAnchor));
}
function br(e, t, n, r, i = null) {
  let a = (t.targetStart = n(``)),
    o = (t.targetAnchor = n(``));
  return ((a[cr] = o), e && (r(a, e, i), r(o, e, i)), o);
}
var xr = Symbol(`_leaveCb`);
function Sr(e) {
  let t = e[0];
  if (e.length > 1) {
    for (let n of e)
      if (n.type !== Oa) {
        t = n;
        break;
      }
  }
  return t;
}
function Cr(e) {
  if (!Rr(e)) return lr(e.type) && e.children ? Sr(e.children) : e;
  if (e.component) return e.component.subTree;
  let { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16) return n[0];
    if (t & 32 && h(n.default)) return n.default();
  }
}
function wr(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    let n = e.component.subTree;
    wr((lr(n.type) && Cr(n)) || n, t);
  } else if (e.shapeFlag & 128) {
    let n = e.suspense;
    if (n) {
      let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
      e && wr(e, t.clone(e));
    } else
      ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)));
  } else if (((e.transition = t), e.type === H && d(e.children))) {
    let n = Hi(e.children, !1);
    n && wr(n, t);
  }
}
function Tr(e) {
  if (e.component) return Tr(e.component.subTree);
  if (e.type === H) {
    let t = d(e.children) && Hi(e.children, !1);
    return t ? Tr(t) : void 0;
  }
  if (e.type !== Oa) return e;
}
function B(e, t) {
  return h(e) ? s({ name: e.name }, t, { setup: e }) : e;
}
function Er() {
  let e = $a();
  return e
    ? (e.appContext.config.idPrefix || `v`) + `-` + e.ids[0] + e.ids[1]++
    : ``;
}
function Dr(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + `-`, 0, 0];
}
function Or(e) {
  let n = $a(),
    r = rn(null);
  if (n) {
    let i = n.refs === t ? (n.refs = {}) : n.refs;
    Object.defineProperty(i, e, {
      enumerable: !0,
      get: () => r.value,
      set: (e) => (r.value = e),
    });
  }
  return r;
}
function kr(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Ar = new WeakMap();
function jr(e, n, r, a, o = !1) {
  if (d(e)) {
    e.forEach((e, t) => jr(e, n && (d(n) ? n[t] : n), r, a, o));
    return;
  }
  if (Fr(a) && !o) {
    a.shapeFlag & 512 &&
      a.type.__asyncResolved &&
      a.component.subTree.component &&
      jr(e, n, r, a.component.subTree);
    return;
  }
  let s = a.shapeFlag & 4 ? mo(a.component) : a.el,
    l = o ? null : s,
    { i: f, r: p } = e,
    m = n && n.r,
    _ = f.refs === t ? (f.refs = {}) : f.refs,
    v = f.setupState,
    y = P(v),
    b = v === t ? i : (e) => !kr(_, e) && u(y, e),
    x = (e, t) => !(t && kr(_, t));
  if (m != null && m !== p) {
    if ((Mr(n), g(m))) ((_[m] = null), b(m) && (v[m] = null));
    else if (nn(m)) {
      let e = n;
      (x(m, e.k) && (m.value = null), e.k && (_[e.k] = null));
    }
  }
  if (h(p)) Tn(p, f, 12, [l, _]);
  else {
    let t = g(p),
      n = nn(p);
    if (t || n) {
      let i = () => {
        if (e.f) {
          let n = t ? (b(p) ? v[p] : _[p]) : x(p) || !e.k ? p.value : _[e.k];
          if (o) d(n) && c(n, s);
          else if (d(n)) n.includes(s) || n.push(s);
          else if (t) ((_[p] = [s]), b(p) && (v[p] = _[p]));
          else {
            let t = [s];
            (x(p, e.k) && (p.value = t), e.k && (_[e.k] = t));
          }
        } else
          t
            ? ((_[p] = l), b(p) && (v[p] = l))
            : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
      };
      if (l) {
        let t = () => {
          (i(), Ar.delete(e));
        };
        ((t.id = -1), Ar.set(e, t), pa(t, r));
      } else (Mr(e), i());
    }
  }
}
function Mr(e) {
  let t = Ar.get(e);
  t && ((t.flags |= 8), Ar.delete(e));
}
var Nr = (e) => e.nodeType === 8;
(ce().requestIdleCallback, ce().cancelIdleCallback);
function Pr(e, t) {
  if (Nr(e) && e.data === `[`) {
    let n = 1,
      r = e.nextSibling;
    for (; r; ) {
      if (r.nodeType === 1) {
        if (t(r) === !1) break;
      } else if (Nr(r)) {
        if (r.data === `]`) {
          if (--n === 0) break;
        } else r.data === `[` && n++;
      }
      r = r.nextSibling;
    }
  } else t(e);
}
var Fr = (e) => !!e.type.__asyncLoader;
function Ir(e) {
  h(e) && (e = { loader: e });
  let {
      loader: t,
      loadingComponent: n,
      errorComponent: r,
      delay: i = 200,
      hydrate: a,
      timeout: o,
      suspensible: s = !0,
      onError: c,
    } = e,
    l = null,
    u,
    d = 0,
    f = () => (d++, (l = null), p()),
    p = () => {
      let e;
      return (
        l ||
        (e = l =
          t()
            .catch((e) => {
              if (((e = e instanceof Error ? e : Error(String(e))), c))
                return new Promise((t, n) => {
                  c(
                    e,
                    () => t(f()),
                    () => n(e),
                    d + 1,
                  );
                });
              throw e;
            })
            .then((t) =>
              e !== l && l
                ? l
                : (t &&
                    (t.__esModule || t[Symbol.toStringTag] === `Module`) &&
                    (t = t.default),
                  (u = t),
                  t),
            ))
      );
    };
  return B({
    name: `AsyncComponentWrapper`,
    __asyncLoader: p,
    __asyncHydrate(e, t, n) {
      let r = e.isConnected,
        i = !1;
      (t.bu ||= []).push(() => (i = !0));
      let o = () => {
          i || !e.parentNode || (r && !e.isConnected) || n();
        },
        s = a
          ? () => {
              let n = a(o, (t) => Pr(e, t));
              n && (t.bum ||= []).push(n);
            }
          : o;
      u ? s() : p().then(() => !t.isUnmounted && s());
    },
    get __asyncResolved() {
      return u;
    },
    setup() {
      let e = Qa;
      if ((Dr(e), u)) return () => Lr(u, e);
      let t = (t) => {
        ((l = null), Dn(t, e, 13, !r, !0));
      };
      if ((s && e.suspense) || ao)
        return p()
          .then((t) => () => Lr(t, e))
          .catch((e) => (t(e), () => (r ? q(r, { error: e }) : null)));
      let a = F(!1),
        c = F(),
        d = F(!!i),
        f,
        m;
      return (
        Ae(() => {
          (f != null && clearTimeout(f), m != null && clearTimeout(m));
        }),
        i &&
          (m = setTimeout(() => {
            e.isUnmounted || (d.value = !1);
          }, i)),
        o != null &&
          (f = setTimeout(() => {
            if (!e.isUnmounted && !a.value && !c.value) {
              let e = Error(`Async component timed out after ${o}ms.`);
              (t(e), (c.value = e));
            }
          }, o)),
        p()
          .then(() => {
            e.isUnmounted ||
              ((a.value = !0),
              e.parent && Rr(e.parent.vnode) && e.parent.update());
          })
          .catch((n) => {
            e.isUnmounted ? (l = null) : (t(n), (c.value = n));
          }),
        () => {
          if (a.value && u) return Lr(u, e);
          if (c.value && r) return q(r, { error: c.value });
          if (n && !d.value) return Lr(n, e);
        }
      );
    },
  });
}
function Lr(e, t) {
  let { ref: n, props: r, children: i, ce: a } = t.vnode,
    o = q(e, r, i);
  return ((o.ref = n), (o.ce = a), delete t.vnode.ce, o);
}
var Rr = (e) => e.type.__isKeepAlive;
function zr(e, t) {
  Vr(e, `a`, t);
}
function Br(e, t) {
  Vr(e, `da`, t);
}
function Vr(e, t, n = Qa) {
  let r = (e.__wdc ||= () => {
    let t = n;
    for (; t; ) {
      if (t.isDeactivated) return;
      t = t.parent;
    }
    return e();
  });
  if ((Ur(t, r, n), n)) {
    let e = n.parent;
    for (; e && e.parent; )
      (Rr(e.parent.vnode) && Hr(r, t, n, e), (e = e.parent));
  }
}
function Hr(e, t, n, r) {
  let i = Ur(t, e, r, !0),
    a = Ur(`um`, () => c(r[t], i), n);
  a.flags = 16;
}
function Ur(e, t, n = Qa, r = !1) {
  if (n) {
    let i = n[e] || (n[e] = []),
      a = (t.__weh ||= (...r) => {
        Je();
        let i = no(n),
          a = En(t, n, e, r);
        return (i(), Ye(), a);
      });
    return (r ? i.unshift(a) : i.push(a), a);
  }
}
var Wr =
    (e) =>
    (t, n = Qa) => {
      (ao && e !== `sp`) || Ur(e, (...e) => t(...e), n);
    },
  Gr = Wr(`bm`),
  Kr = Wr(`m`),
  qr = Wr(`bu`),
  Jr = Wr(`u`),
  Yr = Wr(`bum`),
  Xr = Wr(`um`),
  Zr = Wr(`sp`),
  Qr = Wr(`rtg`),
  $r = Wr(`rtc`);
function ei(e, t = Qa) {
  Ur(`ec`, e, t);
}
var ti = `components`,
  ni = Symbol.for(`v-ndc`);
function ri(e) {
  return g(e) ? ii(ti, e, !1) || e : e || ni;
}
function ii(e, t, n = !0, r = !1) {
  let i = qn || Qa;
  if (i) {
    let n = i.type;
    if (e === ti) {
      let e = ho(n, !1);
      if (e && (e === t || e === T(t) || e === D(T(t)))) return n;
    }
    let a = ai(i[e] || n[e], t) || ai(i.appContext[e], t);
    return !a && r ? n : a;
  }
}
function ai(e, t) {
  return e && (e[t] || e[T(t)] || e[D(T(t))]);
}
function oi(e, t, n, r) {
  let i,
    a = n && n[r],
    o = d(e);
  if (o || g(e)) {
    let n = o && Yt(e),
      r = !1,
      s = !1;
    (n && ((r = !Zt(e)), (s = Xt(e)), (e = lt(e))), (i = Array(e.length)));
    for (let n = 0, o = e.length; n < o; n++)
      i[n] = t(r ? (s ? tn(en(e[n])) : en(e[n])) : e[n], n, void 0, a && a[n]);
  } else if (typeof e == `number`) {
    if (!Number.isInteger(e) || e < 0) i = [];
    else {
      i = Array(e);
      for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
    }
  } else if (v(e)) {
    if (e[Symbol.iterator])
      i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
    else {
      let n = Object.keys(e);
      i = Array(n.length);
      for (let r = 0, o = n.length; r < o; r++) {
        let o = n[r];
        i[r] = t(e[o], o, r, a && a[r]);
      }
    }
  } else i = [];
  return (n && (n[r] = i), i);
}
function V(e, t, n, r, i, a) {
  if (((n ??= {}), qn.ce || (qn.parent && Fr(qn.parent) && qn.parent.ce))) {
    let e = a != null && n.key == null ? s({}, n, { key: a }) : n,
      i = Object.keys(e).length > 0;
    return (
      t !== "default" && (e.name = t),
      U(),
      G(H, null, [q(`slot`, e, r && r())], i ? -2 : 64)
    );
  }
  let o = e[t];
  o && o._c && (o._d = !1);
  let c = Aa.length;
  U();
  let l;
  try {
    let i = o && si(o(n)),
      s = n.key || a || (i && i.key);
    l = G(
      H,
      { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? `_fb` : ``) },
      i || (r ? r() : []),
      i && e._ === 1 ? 64 : -2,
    );
  } catch (e) {
    for (let e = Aa.length; e > c; e--) Ma();
    throw e;
  } finally {
    o && o._c && (o._d = !0);
  }
  return (!i && l.scopeId && (l.slotScopeIds = [l.scopeId + `-s`]), l);
}
function si(e) {
  return e.some(
    (e) => !Ia(e) || !(e.type === Oa || (e.type === H && !si(e.children))),
  )
    ? e
    : null;
}
var ci = (e) => (e ? (io(e) ? mo(e) : ci(e.parent)) : null),
  li = s(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ci(e.parent),
    $root: (e) => ci(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => xi(e),
    $forceUpdate: (e) =>
      (e.f ||= () => {
        Rn(e.update);
      }),
    $nextTick: (e) => (e.n ||= In.bind(e.proxy)),
    $watch: (e) => ar.bind(e),
  }),
  ui = (e, n) => e !== t && !e.__isScriptSetup && u(e, n),
  di = {
    get({ _: e }, n) {
      if (n === `__v_skip`) return !0;
      let {
        ctx: r,
        setupState: i,
        data: a,
        props: o,
        accessCache: s,
        type: c,
        appContext: l,
      } = e;
      if (n[0] !== `$`) {
        let e = s[n];
        if (e !== void 0)
          switch (e) {
            case 1:
              return i[n];
            case 2:
              return a[n];
            case 4:
              return r[n];
            case 3:
              return o[n];
          }
        else if (ui(i, n)) return ((s[n] = 1), i[n]);
        else if (a !== t && u(a, n)) return ((s[n] = 2), a[n]);
        else if (u(o, n)) return ((s[n] = 3), o[n]);
        else if (r !== t && u(r, n)) return ((s[n] = 4), r[n]);
        else gi && (s[n] = 0);
      }
      let d = li[n],
        f,
        p;
      if (d) return (n === `$attrs` && at(e.attrs, `get`, ``), d(e));
      if ((f = c.__cssModules) && (f = f[n])) return f;
      if (r !== t && u(r, n)) return ((s[n] = 4), r[n]);
      if (((p = l.config.globalProperties), u(p, n))) return p[n];
    },
    set({ _: e }, n, r) {
      let { data: i, setupState: a, ctx: o } = e;
      return ui(a, n)
        ? ((a[n] = r), !0)
        : i !== t && u(i, n)
          ? ((i[n] = r), !0)
          : u(e.props, n) || (n[0] === `$` && n.slice(1) in e)
            ? !1
            : ((o[n] = r), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: n,
          accessCache: r,
          ctx: i,
          appContext: a,
          props: o,
          type: s,
        },
      },
      c,
    ) {
      let l;
      return !!(
        r[c] ||
        (e !== t && c[0] !== `$` && u(e, c)) ||
        ui(n, c) ||
        u(o, c) ||
        u(i, c) ||
        u(li, c) ||
        u(a.config.globalProperties, c) ||
        ((l = s.__cssModules) && l[c])
      );
    },
    defineProperty(e, t, n) {
      return (
        n.get == null
          ? u(n, `value`) && this.set(e, t, n.value, null)
          : (e._.accessCache[t] = 0),
        Reflect.defineProperty(e, t, n)
      );
    },
  };
function fi() {
  return pi(`useSlots`).slots;
}
function pi(e) {
  let t = $a();
  return (t.setupContext ||= po(t));
}
function mi(e) {
  return d(e) ? e.reduce((e, t) => ((e[t] = null), e), {}) : e;
}
function hi(e, t) {
  return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, mi(e), mi(t));
}
var gi = !0;
function _i(e) {
  let t = xi(e),
    n = e.proxy,
    i = e.ctx;
  ((gi = !1), t.beforeCreate && yi(t.beforeCreate, e, `bc`));
  let {
    data: a,
    computed: o,
    methods: s,
    watch: c,
    provide: l,
    inject: u,
    created: f,
    beforeMount: p,
    mounted: m,
    beforeUpdate: g,
    updated: _,
    activated: y,
    deactivated: b,
    beforeDestroy: x,
    beforeUnmount: ee,
    destroyed: te,
    unmounted: S,
    render: C,
    renderTracked: ne,
    renderTriggered: re,
    errorCaptured: w,
    serverPrefetch: T,
    expose: ie,
    inheritAttrs: E,
    components: D,
    directives: ae,
    filters: O,
  } = t;
  if ((u && vi(u, i, null), s))
    for (let e in s) {
      let t = s[e];
      h(t) && (i[e] = t.bind(n));
    }
  if (a) {
    let t = a.call(n, n);
    v(t) && (e.data = Wt(t));
  }
  if (((gi = !0), o))
    for (let e in o) {
      let t = o[e],
        a = X({
          get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
          set: !h(t) && h(t.set) ? t.set.bind(n) : r,
        });
      Object.defineProperty(i, e, {
        enumerable: !0,
        configurable: !0,
        get: () => a.value,
        set: (e) => (a.value = e),
      });
    }
  if (c) for (let e in c) bi(c[e], i, n, e);
  if (l) {
    let e = h(l) ? l.call(n) : l;
    Reflect.ownKeys(e).forEach((t) => {
      Zn(t, e[t]);
    });
  }
  f && yi(f, e, `c`);
  function k(e, t) {
    d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
  }
  if (
    (k(Gr, p),
    k(Kr, m),
    k(qr, g),
    k(Jr, _),
    k(zr, y),
    k(Br, b),
    k(ei, w),
    k($r, ne),
    k(Qr, re),
    k(Yr, ee),
    k(Xr, S),
    k(Zr, T),
    d(ie))
  ) {
    if (ie.length) {
      let t = (e.exposed ||= {});
      ie.forEach((e) => {
        Object.defineProperty(t, e, {
          get: () => n[e],
          set: (t) => (n[e] = t),
          enumerable: !0,
        });
      });
    } else e.exposed ||= {};
  }
  (C && e.render === r && (e.render = C),
    E != null && (e.inheritAttrs = E),
    D && (e.components = D),
    ae && (e.directives = ae),
    T && Dr(e));
}
function vi(e, t, n = r) {
  d(e) && (e = Ei(e));
  for (let n in e) {
    let r = e[n],
      i;
    ((i = v(r)
      ? `default` in r
        ? Qn(r.from || n, r.default, !0)
        : Qn(r.from || n)
      : Qn(r)),
      nn(i)
        ? Object.defineProperty(t, n, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (e) => (i.value = e),
          })
        : (t[n] = i));
  }
}
function yi(e, t, n) {
  En(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function bi(e, t, n, r) {
  let i = r.includes(`.`) ? or(n, r) : () => n[r];
  if (g(e)) {
    let n = t[e];
    h(n) && z(i, n);
  } else if (h(e)) z(i, e.bind(n));
  else if (v(e)) {
    if (d(e)) e.forEach((e) => bi(e, t, n, r));
    else {
      let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
      h(r) && z(i, r, e);
    }
  }
}
function xi(e) {
  let t = e.type,
    { mixins: n, extends: r } = t,
    {
      mixins: i,
      optionsCache: a,
      config: { optionMergeStrategies: o },
    } = e.appContext,
    s = a.get(t),
    c;
  return (
    s
      ? (c = s)
      : !i.length && !n && !r
        ? (c = t)
        : ((c = {}),
          i.length && i.forEach((e) => Si(c, e, o, !0)),
          Si(c, t, o)),
    v(t) && a.set(t, c),
    c
  );
}
function Si(e, t, n, r = !1) {
  let { mixins: i, extends: a } = t;
  (a && Si(e, a, n, !0), i && i.forEach((t) => Si(e, t, n, !0)));
  for (let i in t)
    if (!(r && i === `expose`)) {
      let r = Ci[i] || (n && n[i]);
      e[i] = r ? r(e[i], t[i]) : t[i];
    }
  return e;
}
var Ci = {
  data: wi,
  props: ki,
  emits: ki,
  methods: Oi,
  computed: Oi,
  beforeCreate: Di,
  created: Di,
  beforeMount: Di,
  mounted: Di,
  beforeUpdate: Di,
  updated: Di,
  beforeDestroy: Di,
  beforeUnmount: Di,
  destroyed: Di,
  unmounted: Di,
  activated: Di,
  deactivated: Di,
  errorCaptured: Di,
  serverPrefetch: Di,
  components: Oi,
  directives: Oi,
  watch: Ai,
  provide: wi,
  inject: Ti,
};
function wi(e, t) {
  return t
    ? e
      ? function () {
          return s(
            h(e) ? e.call(this, this) : e,
            h(t) ? t.call(this, this) : t,
          );
        }
      : t
    : e;
}
function Ti(e, t) {
  return Oi(Ei(e), Ei(t));
}
function Ei(e) {
  if (d(e)) {
    let t = {};
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Di(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Oi(e, t) {
  return e ? s(Object.create(null), e, t) : t;
}
function ki(e, t) {
  return e
    ? d(e) && d(t)
      ? [...new Set([...e, ...t])]
      : s(Object.create(null), mi(e), mi(t ?? {}))
    : t;
}
function Ai(e, t) {
  if (!e) return t;
  if (!t) return e;
  let n = s(Object.create(null), e);
  for (let r in t) n[r] = Di(e[r], t[r]);
  return n;
}
function ji() {
  return {
    app: null,
    config: {
      isNativeTag: i,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
var Mi = 0;
function Ni(e, t) {
  return function (n, r = null) {
    (h(n) || (n = s({}, n)), r != null && !v(r) && (r = null));
    let i = ji(),
      a = new WeakSet(),
      o = [],
      c = !1,
      l = (i.app = {
        _uid: Mi++,
        _component: n,
        _props: r,
        _container: null,
        _context: i,
        _instance: null,
        version: vo,
        get config() {
          return i.config;
        },
        set config(e) {},
        use(e, ...t) {
          return (
            a.has(e) ||
              (e && h(e.install)
                ? (a.add(e), e.install(l, ...t))
                : h(e) && (a.add(e), e(l, ...t))),
            l
          );
        },
        mixin(e) {
          return (i.mixins.includes(e) || i.mixins.push(e), l);
        },
        component(e, t) {
          return t ? ((i.components[e] = t), l) : i.components[e];
        },
        directive(e, t) {
          return t ? ((i.directives[e] = t), l) : i.directives[e];
        },
        mount(a, o, s) {
          if (!c) {
            let u = l._ceVNode || q(n, r);
            return (
              (u.appContext = i),
              s === !0 ? (s = `svg`) : s === !1 && (s = void 0),
              o && t ? t(u, a) : e(u, a, s),
              (c = !0),
              (l._container = a),
              (a.__vue_app__ = l),
              mo(u.component)
            );
          }
        },
        onUnmount(e) {
          o.push(e);
        },
        unmount() {
          c &&
            (En(o, l._instance, 16),
            e(null, l._container),
            delete l._container.__vue_app__);
        },
        provide(e, t) {
          return ((i.provides[e] = t), l);
        },
        runWithContext(e) {
          let t = Pi;
          Pi = l;
          try {
            return e();
          } finally {
            Pi = t;
          }
        },
      });
    return l;
  };
}
var Pi = null;
function Fi(e, n, r = t) {
  let i = $a(),
    a = T(n),
    o = E(n),
    s = Ii(e, a),
    c = dn((s, c) => {
      let l,
        u = t,
        d;
      return (
        rr(() => {
          let t = e[a];
          O(l, t) && ((l = t), c());
        }),
        {
          get() {
            return (s(), r.get ? r.get(l) : l);
          },
          set(e) {
            let s = r.set ? r.set(e) : e;
            if (!O(s, l) && !(u !== t && O(e, u))) return;
            let f = i.vnode.props,
              p = !!(
                f &&
                (n in f || a in f || o in f) &&
                (`onUpdate:${n}` in f ||
                  `onUpdate:${a}` in f ||
                  `onUpdate:${o}` in f)
              );
            (p || ((l = e), c()),
              i.emit(`update:${n}`, s),
              O(e, u) &&
                ((O(e, s) && !O(s, d)) || (p && u !== t && !O(s, l))) &&
                c(),
              (u = e),
              (d = s));
          },
        }
      );
    });
  return (
    (c[Symbol.iterator] = () => {
      let e = 0;
      return {
        next() {
          return e < 2 ? { value: e++ ? s || t : c, done: !1 } : { done: !0 };
        },
      };
    }),
    c
  );
}
var Ii = (e, t) =>
  t === `modelValue` || t === `model-value`
    ? e.modelModifiers
    : e[`${t}Modifiers`] || e[`${T(t)}Modifiers`] || e[`${E(t)}Modifiers`];
function Li(e, n, ...r) {
  if (e.isUnmounted) return;
  let i = e.vnode.props || t,
    a = r,
    o = n.startsWith(`update:`),
    s = o && Ii(i, n.slice(7));
  s &&
    (s.trim && (a = r.map((e) => (g(e) ? e.trim() : e))),
    s.number && (a = a.map(oe)));
  let c,
    l = i[(c = ae(n))] || i[(c = ae(T(n)))];
  (!l && o && (l = i[(c = ae(E(n)))]), l && En(l, e, 6, a));
  let u = i[c + `Once`];
  if (u) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[c]) return;
    ((e.emitted[c] = !0), En(u, e, 6, a));
  }
}
var Ri = new WeakMap();
function zi(e, t, n = !1) {
  let r = n ? Ri : t.emitsCache,
    i = r.get(e);
  if (i !== void 0) return i;
  let a = e.emits,
    o = {},
    c = !1;
  if (!h(e)) {
    let r = (e) => {
      let n = zi(e, t, !0);
      n && ((c = !0), s(o, n));
    };
    (!n && t.mixins.length && t.mixins.forEach(r),
      e.extends && r(e.extends),
      e.mixins && e.mixins.forEach(r));
  }
  return !a && !c
    ? (v(e) && r.set(e, null), null)
    : (d(a) ? a.forEach((e) => (o[e] = null)) : s(o, a),
      v(e) && r.set(e, o),
      o);
}
function Bi(e, t) {
  return !e || !a(t)
    ? !1
    : ((t = t.slice(2)),
      (t = t === `Once` ? t : t.replace(/Once$/, ``)),
      u(e, t[0].toLowerCase() + t.slice(1)) || u(e, E(t)) || u(e, t));
}
function Vi(e) {
  let {
      type: t,
      vnode: n,
      proxy: r,
      withProxy: i,
      propsOptions: [a],
      slots: s,
      attrs: c,
      emit: l,
      render: u,
      renderCache: d,
      props: f,
      data: p,
      setupState: m,
      ctx: h,
      inheritAttrs: g,
    } = e,
    _ = Yn(e),
    v,
    y;
  try {
    if (n.shapeFlag & 4) {
      let e = i || r,
        t = e;
      ((v = Wa(u.call(t, e, d, f, m, p, h))), (y = c));
    } else {
      let e = t;
      ((v = Wa(
        e.length > 1 ? e(f, { attrs: c, slots: s, emit: l }) : e(f, null),
      )),
        (y = t.props ? c : Ui(c)));
    }
  } catch (t) {
    ((Aa.length = 0), Dn(t, e, 1), (v = q(Oa)));
  }
  let b = v;
  if (y && g !== !1) {
    let e = Object.keys(y),
      { shapeFlag: t } = b;
    e.length &&
      t & 7 &&
      (a && e.some(o) && (y = Wi(y, a)), (b = Ha(b, y, !1, !0)));
  }
  return (
    n.dirs &&
      ((b = Ha(b, null, !1, !0)),
      (b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs)),
    n.transition && wr((lr(b.type) && Cr(b)) || b, n.transition),
    (v = b),
    Yn(_),
    v
  );
}
function Hi(e, t = !0) {
  let n;
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    if (Ia(r)) {
      if (r.type !== Oa || r.children === `v-if`) {
        if (n) return;
        n = r;
      }
    } else return;
  }
  return n;
}
var Ui = (e) => {
    let t;
    for (let n in e)
      (n === `class` || n === `style` || a(n)) && ((t ||= {})[n] = e[n]);
    return t;
  },
  Wi = (e, t) => {
    let n = {};
    for (let r in e) (o(r) && r.slice(9) in t) || (n[r] = e[r]);
    return n;
  };
function Gi(e, t, n) {
  let { props: r, children: i, component: a } = e,
    { props: o, children: s, patchFlag: c } = t,
    l = a.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (n && c >= 0) {
    if (c & 1024) return !0;
    if (c & 16) return r ? Ki(r, o, l) : !!o;
    if (c & 8) {
      let e = t.dynamicProps;
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        if (qi(o, r, n) && !Bi(l, n)) return !0;
      }
    }
  } else
    return (i || s) && (!s || !s.$stable)
      ? !0
      : r === o
        ? !1
        : r
          ? !o || Ki(r, o, l)
          : !!o;
  return !1;
}
function Ki(e, t, n) {
  let r = Object.keys(t);
  if (r.length !== Object.keys(e).length) return !0;
  for (let i = 0; i < r.length; i++) {
    let a = r[i];
    if (!u(e, a) || (qi(t, e, a) && !Bi(n, a))) return !0;
  }
  return !1;
}
function qi(e, t, n) {
  let r = e[n],
    i = t[n];
  return n === `style` && v(r) && v(i) ? !xe(r, i) : r !== i;
}
function Ji({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    let n = t.subTree;
    if (
      (n.suspense &&
        n.suspense.activeBranch === e &&
        ((n.suspense.vnode.el = n.el = r), (e = n)),
      n === e)
    )
      (((e = t.vnode).el = r), (t = t.parent));
    else break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
var Yi = {},
  Xi = () => Object.create(Yi),
  Zi = (e) => Object.getPrototypeOf(e) === Yi;
function Qi(e, t, n, r = !1) {
  let i = {},
    a = Xi();
  ((e.propsDefaults = Object.create(null)), ea(e, t, i, a));
  for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
  ((e.props = n ? (r ? i : Gt(i)) : e.type.props ? i : a), (e.attrs = a));
}
function $i(e, t, n, r) {
  let {
      props: i,
      attrs: a,
      vnode: { patchFlag: o },
    } = e,
    s = P(i),
    [c] = e.propsOptions,
    l = !1;
  if ((r || o > 0) && !(o & 16)) {
    if (o & 8) {
      let n = e.vnode.dynamicProps;
      for (let r = 0; r < n.length; r++) {
        let o = n[r];
        if (Bi(e.emitsOptions, o)) continue;
        let d = t[o];
        if (c) {
          if (u(a, o)) d !== a[o] && ((a[o] = d), (l = !0));
          else {
            let t = T(o);
            i[t] = ta(c, s, t, d, e, !1);
          }
        } else d !== a[o] && ((a[o] = d), (l = !0));
      }
    }
  } else {
    ea(e, t, i, a) && (l = !0);
    let r;
    for (let a in s)
      (t && (u(t, a) || ((r = E(a)) !== a && u(t, r)))) ||
        (c
          ? n &&
            (n[a] !== void 0 || n[r] !== void 0) &&
            (i[a] = ta(c, s, a, void 0, e, !0))
          : delete i[a]);
    if (a !== s) for (let e in a) (t && u(t, e)) || (delete a[e], (l = !0));
  }
  l && ot(e.attrs, `set`, ``);
}
function ea(e, n, r, i) {
  let [a, o] = e.propsOptions,
    s = !1,
    c;
  if (n)
    for (let t in n) {
      if (C(t)) continue;
      let l = n[t],
        d;
      a && u(a, (d = T(t)))
        ? !o || !o.includes(d)
          ? (r[d] = l)
          : ((c ||= {})[d] = l)
        : Bi(e.emitsOptions, t) ||
          (t in i && l === i[t]) ||
          ((i[t] = l), (s = !0));
    }
  if (o) {
    let n = P(r),
      i = c || t;
    for (let t = 0; t < o.length; t++) {
      let s = o[t];
      r[s] = ta(a, n, s, i[s], e, !u(i, s));
    }
  }
  return s;
}
function ta(e, t, n, r, i, a) {
  let o = e[n];
  if (o != null) {
    let e = u(o, `default`);
    if (e && r === void 0) {
      let e = o.default;
      if (o.type !== Function && !o.skipFactory && h(e)) {
        let { propsDefaults: a } = i;
        if (n in a) r = a[n];
        else {
          let o = no(i);
          ((r = a[n] = e.call(null, t)), o());
        }
      } else r = e;
      i.ce && i.ce._setProp(n, r);
    }
    o[0] && (a && !e ? (r = !1) : o[1] && (r === `` || r === E(n)) && (r = !0));
  }
  return r;
}
var na = new WeakMap();
function ra(e, r, i = !1) {
  let a = i ? na : r.propsCache,
    o = a.get(e);
  if (o) return o;
  let c = e.props,
    l = {},
    f = [],
    p = !1;
  if (!h(e)) {
    let t = (e) => {
      p = !0;
      let [t, n] = ra(e, r, !0);
      (s(l, t), n && f.push(...n));
    };
    (!i && r.mixins.length && r.mixins.forEach(t),
      e.extends && t(e.extends),
      e.mixins && e.mixins.forEach(t));
  }
  if (!c && !p) return (v(e) && a.set(e, n), n);
  if (d(c))
    for (let e = 0; e < c.length; e++) {
      let n = T(c[e]);
      ia(n) && (l[n] = t);
    }
  else if (c)
    for (let e in c) {
      let t = T(e);
      if (ia(t)) {
        let n = c[e],
          r = (l[t] = d(n) || h(n) ? { type: n } : s({}, n)),
          i = r.type,
          a = !1,
          o = !0;
        if (d(i))
          for (let e = 0; e < i.length; ++e) {
            let t = i[e],
              n = h(t) && t.name;
            if (n === `Boolean`) {
              a = !0;
              break;
            }
            n === `String` && (o = !1);
          }
        else a = h(i) && i.name === `Boolean`;
        ((r[0] = a), (r[1] = o), (a || u(r, `default`)) && f.push(t));
      }
    }
  let m = [l, f];
  return (v(e) && a.set(e, m), m);
}
function ia(e) {
  return e[0] !== `$` && !C(e);
}
var aa = (e) => e === `_` || e === `_ctx` || e === `$stable`,
  oa = (e) => (d(e) ? e.map(Wa) : [Wa(e)]),
  sa = (e, t, n) => {
    if (t._n) return t;
    let r = R((...e) => oa(t(...e)), n);
    return ((r._c = !1), r);
  },
  ca = (e, t, n) => {
    let r = e._ctx;
    for (let n in e) {
      if (aa(n)) continue;
      let i = e[n];
      if (h(i)) t[n] = sa(n, i, r);
      else if (i != null) {
        let e = oa(i);
        t[n] = () => e;
      }
    }
  },
  la = (e, t) => {
    let n = oa(t);
    e.slots.default = () => n;
  },
  ua = (e, t, n) => {
    for (let r in t) (n || !aa(r)) && (e[r] = t[r]);
  },
  da = (e, t, n) => {
    let r = (e.slots = Xi());
    if (e.vnode.shapeFlag & 32) {
      let e = t._;
      e ? (ua(r, t, n), n && A(r, `_`, e, !0)) : ca(t, r);
    } else t && la(e, t);
  },
  fa = (e, n, r) => {
    let { vnode: i, slots: a } = e,
      o = !0,
      s = t;
    if (i.shapeFlag & 32) {
      let e = n._;
      (e
        ? r && e === 1
          ? (o = !1)
          : ua(a, n, r)
        : ((o = !n.$stable), ca(n, a)),
        (s = n));
    } else n && (la(e, n), (s = { default: 1 }));
    if (o) for (let e in a) !aa(e) && s[e] == null && delete a[e];
  },
  pa = Ea;
function ma(e) {
  return ha(e);
}
function ha(e, i) {
  let a = ce();
  a.__VUE__ = !0;
  let {
      insert: o,
      remove: s,
      patchProp: c,
      createElement: l,
      createText: u,
      createComment: d,
      setText: f,
      setElementText: p,
      parentNode: m,
      nextSibling: h,
      setScopeId: g = r,
      insertStaticContent: _,
    } = e,
    v = (
      e,
      t,
      r,
      i = null,
      a = null,
      o = null,
      s = void 0,
      c = null,
      l = !!t.dynamicChildren,
    ) => {
      if (e === t) return;
      (e && !La(e, t) && ((i = ge(e)), fe(e, a, o, !0), (e = null)),
        t.patchFlag === -2 && ((l = !1), (t.dynamicChildren = null)),
        t.dynamicChildren &&
          e &&
          e.dynamicChildren &&
          e.dynamicChildren.hasOnce &&
          (t.dynamicChildren === n && (t.dynamicChildren = []),
          (t.dynamicChildren.hasOnce = !0)));
      let { type: u, ref: d, shapeFlag: f } = t;
      switch (u) {
        case Da:
          y(e, t, r, i);
          break;
        case Oa:
          b(e, t, r, i);
          break;
        case ka:
          e ?? x(t, r, i, s);
          break;
        case H:
          D(e, t, r, i, a, o, s, c, l);
          break;
        default:
          f & 1
            ? S(e, t, r, i, a, o, s, c, l)
            : f & 6
              ? ae(e, t, r, i, a, o, s, c, l)
              : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, ve);
      }
      d != null && a
        ? jr(d, e && e.ref, o, t || e, !t)
        : d == null && e && e.ref != null && jr(e.ref, null, o, e, !0);
    },
    y = (e, t, n, r) => {
      if (e == null) o((t.el = u(t.children)), n, r);
      else {
        let n = (t.el = e.el);
        t.children !== e.children && f(n, t.children);
      }
    },
    b = (e, t, n, r) => {
      e == null ? o((t.el = d(t.children || ``)), n, r) : (t.el = e.el);
    },
    x = (e, t, n, r) => {
      [e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
    },
    ee = ({ el: e, anchor: t }, n, r) => {
      let i;
      for (; e && e !== t; ) ((i = h(e)), o(e, n, r), (e = i));
      o(t, n, r);
    },
    te = ({ el: e, anchor: t }) => {
      let n;
      for (; e && e !== t; ) ((n = h(e)), s(e), (e = n));
      s(t);
    },
    S = (e, t, n, r, i, a, o, s, c) => {
      if (
        (t.type === `svg` ? (o = `svg`) : t.type === `math` && (o = `mathml`),
        e == null)
      )
        ne(t, n, r, i, a, o, s, c);
      else {
        let n = e.el && e.el._isVueCE ? e.el : null;
        try {
          (n && n._beginPatch(), T(e, t, i, a, o, s, c));
        } finally {
          n && n._endPatch();
        }
      }
    },
    ne = (e, t, n, r, i, a, s, u) => {
      let d,
        f,
        { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
      if (
        ((d = e.el = l(e.type, a, m && m.is, m)),
        h & 8
          ? p(d, e.children)
          : h & 16 && w(e.children, d, null, r, i, ga(e, a), s, u),
        _ && Xn(e, null, r, `created`),
        re(d, e, e.scopeId, s, r),
        m)
      ) {
        for (let e in m) e !== `value` && !C(e) && c(d, e, null, m[e], a, r);
        (`value` in m && c(d, `value`, null, m.value, a),
          (f = m.onVnodeBeforeMount) && qa(f, r, e));
      }
      _ && Xn(e, null, r, `beforeMount`);
      let v = va(i, g);
      (v ? g.beforeEnter(d) : g && !g.persisted && (d[Ta] = !0),
        o(d, t, n),
        ((f = m && m.onVnodeMounted) || v || _) &&
          pa(() => {
            try {
              (f && qa(f, r, e),
                v && g.enter(d),
                _ && Xn(e, null, r, `mounted`));
            } finally {
            }
          }, i));
    },
    re = (e, t, n, r, i) => {
      if ((n && g(e, n), r)) for (let t = 0; t < r.length; t++) g(e, r[t]);
      if (i) {
        let n = i.subTree;
        if (
          t === n ||
          (wa(n.type) && (n.ssContent === t || n.ssFallback === t))
        ) {
          let t = i.vnode;
          re(e, t, t.scopeId, t.slotScopeIds, i.parent);
        }
      }
    },
    w = (e, t, n, r, i, a, o, s, c = 0) => {
      for (let l = c; l < e.length; l++) {
        let c = (e[l] = s ? Ga(e[l]) : Wa(e[l]));
        v(null, c, t, n, r, i, a, o, s);
      }
    },
    T = (e, n, r, i, a, o, s) => {
      let l = (n.el = e.el),
        { patchFlag: u, dynamicChildren: d, dirs: f } = n;
      u |= e.patchFlag & 16;
      let m = e.props || t,
        h = n.props || t,
        g;
      if (
        (r && _a(r, !1),
        (g = h.onVnodeBeforeUpdate) && qa(g, r, n, e),
        f && Xn(n, e, r, `beforeUpdate`),
        r && _a(r, !0),
        d &&
          (!e.dynamicChildren || e.dynamicChildren.length !== d.length) &&
          ((u = 0), (s = !1), (d = null)),
        ((m.innerHTML && h.innerHTML == null) ||
          (m.textContent && h.textContent == null)) &&
          p(l, ``),
        d
          ? ie(e.dynamicChildren, d, l, r, i, ga(n, a), o)
          : s || le(e, n, l, null, r, i, ga(n, a), o, !1),
        u > 0)
      ) {
        if (u & 16) E(l, m, h, r, a);
        else if (
          (u & 2 && m.class !== h.class && c(l, `class`, null, h.class, a),
          u & 4 && c(l, `style`, m.style, h.style, a),
          u & 8)
        ) {
          let e = n.dynamicProps;
          for (let t = 0; t < e.length; t++) {
            let n = e[t],
              i = m[n],
              o = h[n];
            (o !== i || n === `value`) && c(l, n, i, o, a, r);
          }
        }
        u & 1 && e.children !== n.children && p(l, n.children);
      } else !s && d == null && E(l, m, h, r, a);
      ((g = h.onVnodeUpdated) || f) &&
        pa(() => {
          (g && qa(g, r, n, e), f && Xn(n, e, r, `updated`));
        }, i);
    },
    ie = (e, t, n, r, i, a, o) => {
      for (let s = 0; s < t.length; s++) {
        let c = e[s],
          l = t[s],
          u = c.el || Ca(c),
          d = u && (c.type === H || !La(c, l) || c.shapeFlag & 198) ? m(u) : n;
        v(c, l, d, null, r, i, a, o, !0);
      }
    },
    E = (e, n, r, i, a) => {
      if (n !== r) {
        if (n !== t)
          for (let t in n) !C(t) && !(t in r) && c(e, t, n[t], null, a, i);
        for (let t in r) {
          if (C(t)) continue;
          let o = r[t],
            s = n[t];
          o !== s && t !== `value` && c(e, t, s, o, a, i);
        }
        `value` in r && c(e, `value`, n.value, r.value, a);
      }
    },
    D = (e, t, n, r, i, a, s, c, l) => {
      let d = (t.el = e ? e.el : u(``)),
        f = (t.anchor = e ? e.anchor : u(``)),
        { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
      (h && (c = c ? c.concat(h) : h),
        e == null
          ? (o(d, n, r), o(f, n, r), w(t.children || [], n, f, i, a, s, c, l))
          : p > 0 &&
              p & 64 &&
              m &&
              e.dynamicChildren &&
              e.dynamicChildren.length === m.length
            ? (ie(e.dynamicChildren, m, n, i, a, s, c),
              (t.key != null || (i && t === i.subTree)) && ya(e, t, !0))
            : le(e, t, n, f, i, a, s, c, l));
    },
    ae = (e, t, n, r, i, a, o, s, c) => {
      ((t.slotScopeIds = s),
        e == null
          ? t.shapeFlag & 512
            ? i.ctx.activate(t, n, r, o, c)
            : O(t, n, r, i, a, o, c)
          : A(e, t, c));
    },
    O = (e, t, n, r, i, a, o) => {
      let s = (e.component = Za(e, r, i));
      if ((Rr(e) && (s.ctx.renderer = ve), oo(s, !1, o), s.asyncDep)) {
        if ((i && i.registerDep(s, oe, o, a), !e.el)) {
          let r = (s.subTree = q(Oa));
          (b(null, r, t, n), (e.placeholder = r.el));
        }
      } else oe(s, e, t, n, i, a, o);
    },
    A = (e, t, n) => {
      let r = (t.component = e.component);
      if (Gi(e, t, n)) {
        if (r.asyncDep && !r.asyncResolved) {
          ((t.el = e.el), (t.placeholder = e.placeholder), se(r, t, n));
          return;
        }
        ((r.next = t), r.update());
      } else ((t.el = e.el), (t.placeholder = e.placeholder), (r.vnode = t));
    },
    oe = (e, t, n, r, i, a, o) => {
      let s = () => {
        if (e.isMounted) {
          let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
          {
            let n = xa(e);
            if (n) {
              (t && ((t.el = c.el), se(e, t, o)),
                n.asyncDep.then(() => {
                  let t = () => {
                    e.job.flags & 8 || (i && i.pendingBranch ? pa(t, i) : l());
                  };
                  ((t.flags = 48), pa(t, i));
                }));
              return;
            }
          }
          let u = t,
            d;
          (_a(e, !1),
            t ? ((t.el = c.el), se(e, t, o)) : (t = c),
            n && k(n),
            (d = t.props && t.props.onVnodeBeforeUpdate) && qa(d, s, t, c),
            _a(e, !0));
          let f = Vi(e),
            p = e.subTree;
          ((e.subTree = f),
            v(p, f, m(p.el || Ca(p)), ge(p), e, i, a),
            (t.el = f.el),
            u === null && Ji(e, f.el),
            r && pa(r, i),
            (d = t.props && t.props.onVnodeUpdated) &&
              pa(() => qa(d, s, t, c), i));
        } else {
          let o,
            { el: s, props: c } = t,
            { bm: l, m: u, parent: d, root: f, type: p } = e,
            m = Fr(t);
          if (
            (_a(e, !1),
            l && k(l),
            !m && (o = c && c.onVnodeBeforeMount) && qa(o, d, t),
            _a(e, !0),
            s && be)
          ) {
            let t = () => {
              ((e.subTree = Vi(e)), be(s, e.subTree, e, i, null));
            };
            m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
          } else {
            f.ce &&
              f.ce._hasShadowRoot() &&
              f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
            let o = (e.subTree = Vi(e));
            (v(null, o, n, r, e, i, a), (t.el = o.el));
          }
          if ((u && pa(u, i), !m && (o = c && c.onVnodeMounted))) {
            let e = t;
            pa(() => qa(o, d, e), i);
          }
          ((t.shapeFlag & 256 ||
            (d && Fr(d.vnode) && d.vnode.shapeFlag & 256)) &&
            e.a &&
            pa(e.a, i),
            (e.isMounted = !0),
            (t = n = r = null));
        }
      };
      e.scope.on();
      let c = (e.effect = new Ne(s));
      e.scope.off();
      let l = (e.update = c.run.bind(c)),
        u = (e.job = c.runIfDirty.bind(c));
      ((u.i = e), (u.id = e.uid), (c.scheduler = () => Rn(u)), _a(e, !0), l());
    },
    se = (e, t, n) => {
      t.component = e;
      let r = e.vnode.props;
      ((e.vnode = t),
        (e.next = null),
        $i(e, t.props, r, n),
        fa(e, t.children, n),
        Je(),
        Vn(e),
        Ye());
    },
    le = (e, t, n, r, i, a, o, s, c = !1) => {
      let l = e && e.children,
        u = e ? e.shapeFlag : 0,
        d = t.children,
        { patchFlag: f, shapeFlag: m } = t;
      if (f > 0) {
        if (f & 128) {
          ue(l, d, n, r, i, a, o, s, c);
          return;
        }
        if (f & 256) {
          j(l, d, n, r, i, a, o, s, c);
          return;
        }
      }
      m & 8
        ? (u & 16 && he(l, i, a), d !== l && p(n, d))
        : u & 16
          ? m & 16
            ? ue(l, d, n, r, i, a, o, s, c)
            : he(l, i, a, !0)
          : (u & 8 && p(n, ``), m & 16 && w(d, n, r, i, a, o, s, c));
    },
    j = (e, t, r, i, a, o, s, c, l) => {
      ((e ||= n), (t ||= n));
      let u = e.length,
        d = t.length,
        f = Math.min(u, d),
        p = 0;
      for (; p < f; p++) {
        let n = (t[p] = l ? Ga(t[p]) : Wa(t[p]));
        v(e[p], n, r, null, a, o, s, c, l);
      }
      u > d ? he(e, a, o, !0, !1, f) : w(t, r, i, a, o, s, c, l, f);
    },
    ue = (e, t, r, i, a, o, s, c, l) => {
      let u = 0,
        d = t.length,
        f = e.length - 1,
        p = d - 1;
      for (; u <= f && u <= p; ) {
        let n = e[u],
          i = (t[u] = l ? Ga(t[u]) : Wa(t[u]));
        if (La(n, i)) v(n, i, r, null, a, o, s, c, l);
        else break;
        u++;
      }
      for (; u <= f && u <= p; ) {
        let n = e[f],
          i = (t[p] = l ? Ga(t[p]) : Wa(t[p]));
        if (La(n, i)) v(n, i, r, null, a, o, s, c, l);
        else break;
        (f--, p--);
      }
      if (u > f) {
        if (u <= p) {
          let e = p + 1,
            n = e < d ? t[e].el : i;
          for (; u <= p; )
            (v(null, (t[u] = l ? Ga(t[u]) : Wa(t[u])), r, n, a, o, s, c, l),
              u++);
        }
      } else if (u > p) for (; u <= f; ) (fe(e[u], a, o, !0), u++);
      else {
        let m = u,
          h = u,
          g = new Map();
        for (u = h; u <= p; u++) {
          let e = (t[u] = l ? Ga(t[u]) : Wa(t[u]));
          e.key != null && g.set(e.key, u);
        }
        let _,
          y = 0,
          b = p - h + 1,
          x = !1,
          ee = 0,
          te = Array(b);
        for (u = 0; u < b; u++) te[u] = 0;
        for (u = m; u <= f; u++) {
          let n = e[u];
          if (y >= b) {
            fe(n, a, o, !0);
            continue;
          }
          let i;
          if (n.key != null) i = g.get(n.key);
          else
            for (_ = h; _ <= p; _++)
              if (te[_ - h] === 0 && La(n, t[_])) {
                i = _;
                break;
              }
          i === void 0
            ? fe(n, a, o, !0)
            : ((te[i - h] = u + 1),
              i >= ee ? (ee = i) : (x = !0),
              v(n, t[i], r, null, a, o, s, c, l),
              y++);
        }
        let S = x ? ba(te) : n;
        for (_ = S.length - 1, u = b - 1; u >= 0; u--) {
          let e = h + u,
            n = t[e],
            f = t[e + 1],
            p = e + 1 < d ? f.el || Ca(f) : i;
          te[u] === 0
            ? v(null, n, r, p, a, o, s, c, l)
            : x && (_ < 0 || u !== S[_] ? de(n, r, p, 2) : _--);
        }
      }
    },
    de = (e, t, n, r, i = null) => {
      let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
      if (d & 6) de(e.component.subTree, t, n, r);
      else if (d & 128) e.suspense.move(t, n, r);
      else if (d & 64) c.move(e, t, n, ve);
      else if (c === H) {
        o(a, t, n);
        for (let e = 0; e < u.length; e++) de(u[e], t, n, r);
        o(e.anchor, t, n);
      } else if (c === ka) ee(e, t, n);
      else if (r !== 2 && d & 1 && l) {
        if (r === 0)
          l.persisted && !a[xr]
            ? o(a, t, n)
            : (l.beforeEnter(a), o(a, t, n), pa(() => l.enter(a), i));
        else {
          let { leave: r, delayLeave: i, afterLeave: c } = l,
            u = () => {
              e.ctx.isUnmounted ? s(a) : o(a, t, n);
            },
            d = () => {
              let e = a._isLeaving || !!a[xr];
              (a._isLeaving && a[xr](!0),
                l.persisted && !e
                  ? u()
                  : r(a, () => {
                      (u(), c && c());
                    }));
            };
          i ? i(a, u, d) : d();
        }
      } else o(a, t, n);
    },
    fe = (e, t, n, r = !1, i = !1) => {
      let {
        type: a,
        props: o,
        ref: s,
        children: c,
        dynamicChildren: l,
        shapeFlag: u,
        patchFlag: d,
        dirs: f,
        cacheIndex: p,
        memo: m,
      } = e;
      if (
        ((d === -2 || (l && l.hasOnce)) && (i = !1),
        s != null && (Je(), jr(s, null, n, e, !0), Ye()),
        p == null || (e.ctx && e.ctx !== t) || (t.renderCache[p] = void 0),
        u & 256 && t.ctx.deactivate(e))
      )
        return;
      let h = u & 1 && f,
        g = !Fr(e),
        _;
      if ((g && (_ = o && o.onVnodeBeforeUnmount) && qa(_, t, e), u & 6))
        me(e.component, n, r);
      else {
        if (u & 128) {
          e.suspense.unmount(n, r);
          return;
        }
        (h && Xn(e, null, t, `beforeUnmount`),
          u & 64
            ? e.type.remove(e, t, n, ve, r)
            : l && !l.hasOnce && (a !== H || (d > 0 && d & 64))
              ? he(l, t, n, !1, !0)
              : ((a === H && d & 384) || (!i && u & 16)) && he(c, t, n),
          r && M(e));
      }
      let v = m != null && p == null;
      ((g && (_ = o && o.onVnodeUnmounted)) || h || v) &&
        pa(() => {
          (_ && qa(_, t, e),
            h && Xn(e, null, t, `unmounted`),
            v && (e.el = null));
        }, n);
    },
    M = (e) => {
      let { type: t, el: n, anchor: r, transition: i } = e,
        a = t === H;
      if (a && !i) {
        pe(n, r);
        return;
      }
      if (t === ka) {
        (te(e), i && !i.persisted && i.afterLeave && i.afterLeave());
        return;
      }
      let o = a ? Tr(e) : e,
        c = () => {
          (a ? m(n) && pe(n, r) : s(n),
            i && !i.persisted && i.afterLeave && i.afterLeave());
        };
      if (o && o.shapeFlag & 1 && i && !i.persisted) {
        let { leave: e, delayLeave: t } = i,
          n = o.el,
          r = () => e(n, c);
        t ? t(n, c, r) : r();
      } else c();
    },
    pe = (e, t) => {
      let n;
      for (; e !== t; ) ((n = h(e)), s(e), (e = n));
      s(t);
    },
    me = (e, t, n) => {
      let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
      (Sa(c),
        Sa(l),
        r && k(r),
        i.stop(),
        a
          ? ((a.flags |= 8), fe(o, e, t, n))
          : o && ((o.transition = e.vnode.transition), fe(o, e, t, n)),
        s && pa(s, t));
      let u = () => {
        e.isUnmounted = !0;
      };
      ((u.flags = 16), pa(u, t));
    },
    he = (e, t, n, r = !1, i = !1, a = 0) => {
      for (let o = a; o < e.length; o++) fe(e[o], t, n, r, i);
    },
    ge = (e) => {
      if (e.shapeFlag & 6) return ge(e.component.subTree);
      if (e.shapeFlag & 128) return e.suspense.next();
      let t = h(e.anchor || e.el),
        n = t && t[cr];
      return n ? h(n) : t;
    },
    _e = (e, t, n) => {
      Wn(
        () => {
          (e == null
            ? t._vnode && fe(t._vnode, null, null, !0)
            : v(t._vnode || null, e, t, null, null, null, n),
            (t._vnode = e));
        },
        e && t._vnode ? void 0 : e && e.component ? e.component.uid : Xa(),
      );
    },
    ve = {
      p: v,
      um: fe,
      m: de,
      r: M,
      mt: O,
      mc: w,
      pc: le,
      pbc: ie,
      n: ge,
      o: e,
    },
    ye,
    be;
  return (
    i && ([ye, be] = i(ve)),
    { render: _e, hydrate: ye, createApp: Ni(_e, ye) }
  );
}
function ga({ type: e, props: t }, n) {
  return (n === `svg` && e === `foreignObject`) ||
    (n === `mathml` &&
      e === `annotation-xml` &&
      t &&
      t.encoding &&
      t.encoding.includes(`html`))
    ? void 0
    : n;
}
function _a({ effect: e, job: t }, n) {
  n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function va(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function ya(e, t, n = !1) {
  let r = e.children,
    i = t.children;
  if (d(r) && d(i))
    for (let e = 0; e < r.length; e++) {
      let t = r[e],
        a = i[e];
      (a.shapeFlag & 1 &&
        !a.dynamicChildren &&
        ((a.patchFlag <= 0 || a.patchFlag === 32) &&
          ((a = i[e] = Ga(i[e])), (a.el = t.el)),
        !n && a.patchFlag !== -2 && ya(t, a)),
        a.type === Da &&
          (a.patchFlag === -1 && (a = i[e] = Ga(a)), (a.el = t.el)),
        a.type === Oa && !a.el && (a.el = t.el));
    }
}
function ba(e) {
  let t = e.slice(),
    n = [0],
    r,
    i,
    a,
    o,
    s,
    c = e.length;
  for (r = 0; r < c; r++) {
    let c = e[r];
    if (c !== 0) {
      if (((i = n[n.length - 1]), e[i] < c)) {
        ((t[r] = i), n.push(r));
        continue;
      }
      for (a = 0, o = n.length - 1; a < o; )
        ((s = (a + o) >> 1), e[n[s]] < c ? (a = s + 1) : (o = s));
      c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), (n[a] = r));
    }
  }
  for (a = n.length, o = n[a - 1]; a-- > 0; ) ((n[a] = o), (o = t[o]));
  return n;
}
function xa(e) {
  let t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : xa(t);
}
function Sa(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Ca(e) {
  if (e.placeholder) return e.placeholder;
  let t = e.component;
  if (t) return Ca(t.subTree);
  let n = e.suspense;
  return n && n.activeBranch ? Ca(n.activeBranch) : null;
}
var wa = (e) => e.__isSuspense,
  Ta = Symbol(`_deferredEnter`);
function Ea(e, t) {
  t && t.pendingBranch
    ? d(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : Bn(e);
}
var H = Symbol.for(`v-fgt`),
  Da = Symbol.for(`v-txt`),
  Oa = Symbol.for(`v-cmt`),
  ka = Symbol.for(`v-stc`),
  Aa = [],
  ja = null;
function U(e = !1) {
  Aa.push((ja = e ? null : []));
}
function Ma() {
  (Aa.pop(), (ja = Aa[Aa.length - 1] || null));
}
var Na = 1;
function Pa(e, t = !1) {
  ((Na += e), e < 0 && ja && t && (ja.hasOnce = !0));
}
function Fa(e) {
  return (
    (e.dynamicChildren = Na > 0 ? ja || n : null),
    Ma(),
    Na > 0 && ja && ja.push(e),
    e
  );
}
function W(e, t, n, r, i, a) {
  return Fa(K(e, t, n, r, i, a, !0));
}
function G(e, t, n, r, i) {
  return Fa(q(e, t, n, r, i, !0));
}
function Ia(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function La(e, t) {
  return e.type === t.type && e.key === t.key;
}
var Ra = ({ key: e }) => e ?? null,
  za = ({ ref: e, ref_key: t, ref_for: n }) => (
    typeof e == `number` && (e = `` + e),
    e == null ? null : g(e) || nn(e) || h(e) ? { i: qn, r: e, k: t, f: !!n } : e
  );
function K(
  e,
  t = null,
  n = null,
  r = 0,
  i = null,
  a = e === H ? 0 : 1,
  o = !1,
  s = !1,
) {
  let c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ra(t),
    ref: t && za(t),
    scopeId: Jn,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: a,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: qn,
  };
  return (
    s
      ? (Ka(c, n), a & 128 && e.normalize(c))
      : n && (c.shapeFlag |= g(n) ? 8 : 16),
    Na > 0 &&
      !o &&
      ja &&
      (c.patchFlag > 0 || a & 6) &&
      c.patchFlag !== 32 &&
      ja.push(c),
    c
  );
}
var q = Ba;
function Ba(e, t = null, n = null, r = 0, i = null, a = !1) {
  if (((e && e !== ni) || (e = Oa), Ia(e))) {
    let r = Ha(e, t, !0);
    return (
      n && Ka(r, n),
      Na > 0 &&
        !a &&
        ja &&
        (r.shapeFlag & 6 ? (ja[ja.indexOf(e)] = r) : ja.push(r)),
      (r.patchFlag = -2),
      r
    );
  }
  if ((go(e) && (e = e.__vccOpts), t)) {
    t = Va(t);
    let { class: e, style: n } = t;
    (e && !g(e) && (t.class = M(e)),
      v(n) && (Qt(n) && !d(n) && (n = s({}, n)), (t.style = le(n))));
  }
  let o = g(e) ? 1 : wa(e) ? 128 : lr(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
  return K(e, t, n, r, i, o, a, !0);
}
function Va(e) {
  return e ? (Qt(e) ? s({}, e) : Zi(e) ? s({}, e[uo] || e) : e) : null;
}
function Ha(e, t, n = !1, r = !1) {
  let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e,
    l = t ? Y(i || {}, t) : i,
    u = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: l,
      key: l && Ra(l),
      ref:
        t && t.ref
          ? n && a
            ? d(a)
              ? a.concat(za(t))
              : [a, za(t)]
            : za(t)
          : a,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: s,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== H ? (o === -1 ? 16 : o | 16) : o,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: c,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && Ha(e.ssContent),
      ssFallback: e.ssFallback && Ha(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
      cacheIndex: e.cacheIndex,
    };
  return (c && r && wr(u, c.clone(u)), u);
}
function Ua(e = ` `, t = 0) {
  return q(Da, null, e, t);
}
function J(e = ``, t = !1) {
  return t ? (U(), G(Oa, null, e)) : q(Oa, null, e);
}
function Wa(e) {
  return e == null || typeof e == `boolean`
    ? q(Oa)
    : d(e)
      ? q(H, null, e.slice())
      : Ia(e)
        ? Ga(e)
        : q(Da, null, String(e));
}
function Ga(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : Ha(e);
}
function Ka(e, t) {
  let n = 0,
    { shapeFlag: r } = e;
  if (t == null) t = null;
  else if (d(t)) n = 16;
  else if (typeof t == `object`) {
    if (r & 65) {
      let n = t.default;
      n && (n._c && (n._d = !1), Ka(e, n()), n._c && (n._d = !0));
      return;
    }
    {
      n = 32;
      let r = t._;
      !r && !Zi(t)
        ? (t._ctx = qn)
        : r === 3 &&
          qn &&
          (qn.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  } else if (h(t)) {
    if (r & 65) {
      Ka(e, { default: t });
      return;
    }
    ((t = { default: t, _ctx: qn }), (n = 32));
  } else ((t = String(t)), r & 64 ? ((n = 16), (t = [Ua(t)])) : (n = 8));
  ((e.children = t), (e.shapeFlag |= n));
}
function Y(...e) {
  let t = {};
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    for (let e in r)
      if (e === `class`)
        t.class !== r.class && (t.class = M([t.class, r.class]));
      else if (e === `style`) t.style = le([t.style, r.style]);
      else if (a(e)) {
        let n = t[e],
          i = r[e];
        i && n !== i && !(d(n) && n.includes(i))
          ? (t[e] = n ? [].concat(n, i) : i)
          : i == null && n == null && !o(e) && (t[e] = i);
      } else e !== `` && (t[e] = r[e]);
  }
  return t;
}
function qa(e, t, n, r = null) {
  En(e, t, 7, [n, r]);
}
var Ja = ji(),
  Ya = 0;
function Xa() {
  return Ya;
}
function Za(e, n, r) {
  let i = e.type,
    a = (n ? n.appContext : e.appContext) || Ja,
    o = {
      uid: Ya++,
      vnode: e,
      type: i,
      parent: n,
      appContext: a,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new De(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: n ? n.provides : Object.create(a.provides),
      ids: n ? n.ids : [``, 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: ra(i, a),
      emitsOptions: zi(i, a),
      emit: null,
      emitted: null,
      propsDefaults: t,
      inheritAttrs: i.inheritAttrs,
      ctx: t,
      data: t,
      props: t,
      attrs: t,
      slots: t,
      refs: t,
      setupState: t,
      setupContext: null,
      suspense: r,
      suspenseId: r ? r.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (o.ctx = { _: o }),
    (o.root = n ? n.root : o),
    (o.emit = Li.bind(null, o)),
    e.ce && e.ce(o),
    o
  );
}
var Qa = null,
  $a = () => Qa || qn,
  eo,
  to;
{
  let e = ce(),
    t = (t, n) => {
      let r;
      return (
        (r = e[t]) || (r = e[t] = []),
        r.push(n),
        (e) => {
          r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
        }
      );
    };
  ((eo = t(`__VUE_INSTANCE_SETTERS__`, (e) => (Qa = e))),
    (to = t(`__VUE_SSR_SETTERS__`, (e) => (ao = e))));
}
var no = (e) => {
    let t = Qa;
    return (
      eo(e),
      e.scope.on(),
      () => {
        (e.scope.off(), eo(t));
      }
    );
  },
  ro = () => {
    (Qa && Qa.scope.off(), eo(null));
  };
function io(e) {
  return e.vnode.shapeFlag & 4;
}
var ao = !1;
function oo(e, t = !1, n = !1) {
  t && to(t);
  let { props: r, children: i } = e.vnode,
    a = io(e);
  (Qi(e, r, a, t), da(e, i, n || t));
  let o = a ? so(e, t) : void 0;
  return (t && to(!1), o);
}
function so(e, t) {
  let n = e.type;
  ((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, di)));
  let { setup: r } = n;
  if (r) {
    Je();
    let n = (e.setupContext = r.length > 1 ? po(e) : null),
      i = no(e),
      a = Tn(r, e, 0, [e.props, n]),
      o = y(a);
    if ((Ye(), i(), (o || e.sp) && !Fr(e) && Dr(e), o)) {
      if ((a.then(ro, ro), t))
        return a
          .then((n) => {
            to(!0);
            try {
              co(e, n, t);
            } finally {
              to(!1);
            }
          })
          .catch((t) => {
            (Dn(t, e, 0, void 0, !0), (e.ssrRender = (e, t) => t(`<!---->`)));
          });
      e.asyncDep = a;
    } else co(e, a, t);
  } else lo(e, t);
}
function co(e, t, n) {
  (h(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : v(t) && (e.setupState = ln(t)),
    lo(e, n));
}
function lo(e, t, n) {
  let i = e.type;
  e.render ||= i.render || r;
  {
    let t = no(e);
    Je();
    try {
      _i(e);
    } finally {
      (Ye(), t());
    }
  }
}
var uo = Symbol(),
  fo = {
    get(e, t) {
      return (at(e, `get`, ``), t === uo ? e : e[t]);
    },
  };
function po(e) {
  return {
    attrs: new Proxy(e.attrs, fo),
    slots: e.slots,
    emit: e.emit,
    expose: (t) => {
      e.exposed = t || {};
    },
  };
}
function mo(e) {
  return e.exposed
    ? (e.exposeProxy ||= new Proxy(ln($t(e.exposed)), {
        get(t, n) {
          if (n in t) return t[n];
          if (n in li) return li[n](e);
        },
        has(e, t) {
          return t in e || t in li;
        },
      }))
    : e.proxy;
}
function ho(e, t = !0) {
  return h(e) ? e.displayName || e.name : e.name || (t && e.__name);
}
function go(e) {
  return h(e) && `__vccOpts` in e;
}
var X = (e, t) => vn(e, t, ao);
function _o(e, t, n) {
  try {
    Pa(-1);
    let r = arguments.length;
    return r === 2
      ? v(t) && !d(t)
        ? Ia(t)
          ? q(e, null, [t])
          : q(e, t)
        : q(e, null, t)
      : (r > 3
          ? (n = Array.prototype.slice.call(arguments, 2))
          : r === 3 && Ia(n) && (n = [n]),
        q(e, t, n));
  } finally {
    Pa(1);
  }
}
var vo = `3.5.46`,
  yo = void 0,
  bo = typeof window < `u` && window.trustedTypes;
if (bo)
  try {
    yo = bo.createPolicy(`vue`, { createHTML: (e) => e });
  } catch {}
var xo = yo ? (e) => yo.createHTML(e) : (e) => e,
  So = `http://www.w3.org/2000/svg`,
  Co = `http://www.w3.org/1998/Math/MathML`,
  wo = typeof document < `u` ? document : null,
  To = wo && wo.createElement(`template`),
  Eo = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null);
    },
    remove: (e) => {
      let t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, n, r) => {
      let i =
        t === `svg`
          ? wo.createElementNS(So, e)
          : t === `mathml`
            ? wo.createElementNS(Co, e)
            : n
              ? wo.createElement(e, { is: n })
              : wo.createElement(e);
      return (
        e === `select` &&
          r &&
          r.multiple != null &&
          i.setAttribute(`multiple`, r.multiple),
        i
      );
    },
    createText: (e) => wo.createTextNode(e),
    createComment: (e) => wo.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => wo.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, ``);
    },
    insertStaticContent(e, t, n, r, i, a) {
      let o = n ? n.previousSibling : t.lastChild;
      if (i && (i === a || i.nextSibling))
        for (
          ;
          t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling);
        );
      else {
        To.innerHTML = xo(
          r === `svg`
            ? `<svg>${e}</svg>`
            : r === `mathml`
              ? `<math>${e}</math>`
              : e,
        );
        let i = To.content;
        if (r === `svg` || r === `mathml`) {
          let e = i.firstChild;
          for (; e.firstChild; ) i.appendChild(e.firstChild);
          i.removeChild(e);
        }
        t.insertBefore(i, n);
      }
      return [
        o ? o.nextSibling : t.firstChild,
        n ? n.previousSibling : t.lastChild,
      ];
    },
  },
  Do = Symbol(`_vtc`);
function Oo(e, t, n) {
  let r = e[Do];
  (r && (t = (t ? [t, ...r] : [...r]).join(` `)),
    t == null
      ? e.removeAttribute(`class`)
      : n
        ? e.setAttribute(`class`, t)
        : (e.className = t));
}
var ko = Symbol(`_vod`),
  Ao = Symbol(`_vsh`),
  jo = Symbol(``),
  Mo = /(?:^|;)\s*display\s*:/;
function No(e, t, n) {
  let r = e.style,
    i = g(n),
    a = !1;
  if (n && !i) {
    if (t) {
      if (g(t))
        for (let e of t.split(`;`)) {
          let t = e.slice(0, e.indexOf(`:`)).trim();
          n[t] ?? Fo(r, t, ``);
        }
      else for (let e in t) n[e] ?? Fo(r, e, ``);
    }
    for (let i in n) {
      i === `display` && (a = !0);
      let o = n[i];
      o == null
        ? Fo(r, i, ``)
        : zo(e, i, !g(t) && t ? t[i] : void 0, o) || Fo(r, i, o);
    }
  } else if (i) {
    if (t !== n) {
      let e = r[jo];
      (e && (n += `;` + e), (r.cssText = n), (a = Mo.test(n)));
    }
  } else t && e.removeAttribute(`style`);
  ko in e &&
    ((i && t === n) || (e[ko] = a ? r.display : ``),
    e[Ao] && (r.display = `none`));
}
var Po = /\s*!important$/;
function Fo(e, t, n) {
  if (d(n)) n.forEach((n) => Fo(e, t, n));
  else if (((n ??= ``), t.startsWith(`--`)))
    Po.test(n)
      ? e.setProperty(t, n.replace(Po, ``), `important`)
      : e.setProperty(t, n);
  else {
    let r = Ro(e, t);
    Po.test(n)
      ? e.setProperty(E(r), n.replace(Po, ``), `important`)
      : (e[r] = n);
  }
}
var Io = [`Webkit`, `Moz`, `ms`],
  Lo = {};
function Ro(e, t) {
  let n = Lo[t];
  if (n) return n;
  let r = T(t);
  if (r !== `filter` && r in e) return (Lo[t] = r);
  r = D(r);
  for (let n = 0; n < Io.length; n++) {
    let i = Io[n] + r;
    if (i in e) return (Lo[t] = i);
  }
  return t;
}
function zo(e, t, n, r) {
  return (
    e.tagName === `TEXTAREA` &&
    (t === `width` || t === `height`) &&
    g(r) &&
    n === r
  );
}
var Bo = `http://www.w3.org/1999/xlink`;
function Vo(e, t, n, r, i, a = he(t)) {
  r && t.startsWith(`xlink:`)
    ? n == null
      ? e.removeAttributeNS(Bo, t.slice(6, t.length))
      : e.setAttributeNS(Bo, t, n)
    : n == null || (a && !ge(n))
      ? e.removeAttribute(t)
      : e.setAttribute(t, a ? `` : _(n) ? String(n) : n);
}
function Ho(e, t, n, r, i) {
  if (t === `innerHTML` || t === `textContent`) {
    n != null && (e[t] = t === `innerHTML` ? xo(n) : n);
    return;
  }
  let a = e.tagName;
  if (t === `value` && a !== `PROGRESS` && !a.includes(`-`)) {
    let r = a === `OPTION` ? e.getAttribute(`value`) || `` : e.value,
      i = n == null ? (e.type === `checkbox` ? `on` : ``) : String(n);
    ((r === i && `_value` in e) || (e.value = i),
      n ?? e.removeAttribute(t),
      (e._value = n));
    return;
  }
  let o = !1;
  if (n === `` || n == null) {
    let r = typeof e[t];
    r === `boolean`
      ? (n = ge(n))
      : n == null && r === `string`
        ? ((n = ``), (o = !0))
        : r === `number` && ((n = 0), (o = !0));
  }
  try {
    e[t] = n;
  } catch {}
  o && e.removeAttribute(i || t);
}
function Uo(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Wo(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
var Go = Symbol(`_vei`);
function Ko(e, t, n, r, i = null) {
  let a = e[Go] || (e[Go] = {}),
    o = a[t];
  if (r && o) o.value = r;
  else {
    let [n, s] = Yo(t);
    r ? Uo(e, n, (a[t] = $o(r, i)), s) : o && (Wo(e, n, o, s), (a[t] = void 0));
  }
}
var qo = /(Once|Passive|Capture)$/,
  Jo = /^on:?(?:Once|Passive|Capture)$/;
function Yo(e) {
  let t, n;
  for (; (n = e.match(qo)) && !Jo.test(e); )
    ((t ||= {}),
      (e = e.slice(0, e.length - n[1].length)),
      (t[n[1].toLowerCase()] = !0));
  return [e[2] === `:` ? e.slice(3) : E(e.slice(2)), t];
}
var Xo = 0,
  Zo = Promise.resolve(),
  Qo = () => (Xo ||= (Zo.then(() => (Xo = 0)), Date.now()));
function $o(e, t) {
  let n = (e) => {
    if (!e._vts) e._vts = Date.now();
    else if (e._vts <= n.attached) return;
    let r = n.value;
    if (d(r)) {
      let n = e.stopImmediatePropagation;
      e.stopImmediatePropagation = () => {
        (n.call(e), (e._stopped = !0));
      };
      let i = r.slice(),
        a = [e];
      for (let n = 0; n < i.length && !e._stopped; n++) {
        let e = i[n];
        e && En(e, t, 5, a);
      }
    } else En(r, t, 5, [e]);
  };
  return ((n.value = e), (n.attached = Qo()), n);
}
var es = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  ts = (e, t, n, r, i, s) => {
    let c = i === `svg`;
    t === `class`
      ? Oo(e, r, c)
      : t === `style`
        ? No(e, n, r)
        : a(t)
          ? o(t) || Ko(e, t, n, r, s)
          : (
                t[0] === `.`
                  ? ((t = t.slice(1)), 1)
                  : t[0] === `^`
                    ? ((t = t.slice(1)), 0)
                    : ns(e, t, r, c)
              )
            ? (Ho(e, t, r),
              e.tagName.includes(`-`) ||
                (t !== `value` && t !== `checked` && t !== `selected`) ||
                Vo(e, t, r, c, s, t !== `value`))
            : e._isVueCE &&
                (rs(e, t) ||
                  (e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))))
              ? Ho(e, T(t), r, s, t)
              : (t === `true-value`
                  ? (e._trueValue = r)
                  : t === `false-value` && (e._falseValue = r),
                Vo(e, t, r, c));
  };
function ns(e, t, n, r) {
  if (r)
    return !!(
      t === `innerHTML` ||
      t === `textContent` ||
      (t in e && es(t) && h(n))
    );
  if (
    t === `spellcheck` ||
    t === `draggable` ||
    t === `translate` ||
    t === `autocorrect` ||
    (t === `sandbox` && e.tagName === `IFRAME`) ||
    t === `form` ||
    (t === `list` && e.tagName === `INPUT`) ||
    (t === `type` && e.tagName === `TEXTAREA`)
  )
    return !1;
  if (t === `width` || t === `height`) {
    let t = e.tagName;
    if (t === `IMG` || t === `VIDEO` || t === `CANVAS` || t === `SOURCE`)
      return !1;
  }
  return es(t) && g(n) ? !1 : t in e;
}
function rs(e, t) {
  let n = e._def.props;
  if (!n) return !1;
  let r = T(t);
  return Array.isArray(n)
    ? n.some((e) => T(e) === r)
    : Object.keys(n).some((e) => T(e) === r);
}
var is = [`ctrl`, `shift`, `alt`, `meta`],
  as = {
    stop: (e) => e.stopPropagation(),
    prevent: (e) => e.preventDefault(),
    self: (e) => e.target !== e.currentTarget,
    ctrl: (e) => !e.ctrlKey,
    shift: (e) => !e.shiftKey,
    alt: (e) => !e.altKey,
    meta: (e) => !e.metaKey,
    left: (e) => `button` in e && e.button !== 0,
    middle: (e) => `button` in e && e.button !== 1,
    right: (e) => `button` in e && e.button !== 2,
    exact: (e, t) => is.some((n) => e[`${n}Key`] && !t.includes(n)),
  },
  os = (e, t) => {
    if (!e) return e;
    let n = (e._withMods ||= {}),
      r = t.join(`.`);
    return (
      n[r] ||
      (n[r] = (n, ...r) => {
        for (let e = 0; e < t.length; e++) {
          let r = as[t[e]];
          if (r && r(n, t)) return;
        }
        return e(n, ...r);
      })
    );
  },
  ss = {
    esc: `escape`,
    space: ` `,
    up: `arrow-up`,
    left: `arrow-left`,
    right: `arrow-right`,
    down: `arrow-down`,
    delete: `backspace`,
  },
  cs = (e, t) => {
    let n = (e._withKeys ||= {}),
      r = t.join(`.`);
    return (
      n[r] ||
      (n[r] = (n) => {
        if (!(`key` in n)) return;
        let r = E(n.key);
        if (t.some((e) => e === r || ss[e] === r)) return e(n);
      })
    );
  },
  ls = s({ patchProp: ts }, Eo),
  us;
function ds() {
  return (us ||= ma(ls));
}
var fs = (...e) => {
  let t = ds().createApp(...e),
    { mount: n } = t;
  return (
    (t.mount = (e) => {
      let r = ms(e);
      if (!r) return;
      let i = t._component;
      (h(i) || i.render || i.template || (i.template = r.innerHTML),
        r.nodeType === 1 && (r.textContent = ``));
      let a = n(r, !1, ps(r));
      return (
        r instanceof Element &&
          (r.removeAttribute(`v-cloak`), r.setAttribute(`data-v-app`, ``)),
        a
      );
    }),
    t
  );
};
function ps(e) {
  if (e instanceof SVGElement) return `svg`;
  if (typeof MathMLElement == `function` && e instanceof MathMLElement)
    return `mathml`;
}
function ms(e) {
  return g(e) ? document.querySelector(e) : e;
}
var hs = /^[a-z0-9]+(-[a-z0-9]+)*$/,
  gs = (e, t, n, r = ``) => {
    let i = e.split(`:`);
    if (e.slice(0, 1) === `@`) {
      if (i.length < 2 || i.length > 3) return null;
      r = i.shift().slice(1);
    }
    if (i.length > 3 || !i.length) return null;
    if (i.length > 1) {
      let e = i.pop(),
        n = i.pop(),
        a = { provider: i.length > 0 ? i[0] : r, prefix: n, name: e };
      return t && !_s(a) ? null : a;
    }
    let a = i[0],
      o = a.split(`-`);
    if (o.length > 1) {
      let e = { provider: r, prefix: o.shift(), name: o.join(`-`) };
      return t && !_s(e) ? null : e;
    }
    if (n && r === ``) {
      let e = { provider: r, prefix: ``, name: a };
      return t && !_s(e, n) ? null : e;
    }
    return null;
  },
  _s = (e, t) => (e ? !!(((t && e.prefix === ``) || e.prefix) && e.name) : !1);
function vs(e, t) {
  let n = e.icons,
    r = e.aliases || Object.create(null),
    i = Object.create(null);
  function a(e) {
    if (n[e]) return (i[e] = []);
    if (!(e in i)) {
      i[e] = null;
      let t = r[e] && r[e].parent,
        n = t && a(t);
      n && (i[e] = [t].concat(n));
    }
    return i[e];
  }
  return (Object.keys(n).concat(Object.keys(r)).forEach(a), i);
}
var ys = Object.freeze({ left: 0, top: 0, width: 16, height: 16 }),
  bs = Object.freeze({ rotate: 0, vFlip: !1, hFlip: !1 }),
  xs = Object.freeze({ ...ys, ...bs }),
  Ss = Object.freeze({ ...xs, body: ``, hidden: !1 });
function Cs(e, t) {
  let n = {};
  (!e.hFlip != !t.hFlip && (n.hFlip = !0),
    !e.vFlip != !t.vFlip && (n.vFlip = !0));
  let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
  return (r && (n.rotate = r), n);
}
function ws(e, t) {
  let n = Cs(e, t);
  for (let r in Ss)
    r in bs
      ? r in e && !(r in n) && (n[r] = bs[r])
      : r in t
        ? (n[r] = t[r])
        : r in e && (n[r] = e[r]);
  return n;
}
function Ts(e, t, n) {
  let r = e.icons,
    i = e.aliases || Object.create(null),
    a = {};
  function o(e) {
    a = ws(r[e] || i[e], a);
  }
  return (o(t), n.forEach(o), ws(e, a));
}
function Es(e, t) {
  let n = [];
  if (typeof e != `object` || typeof e.icons != `object`) return n;
  e.not_found instanceof Array &&
    e.not_found.forEach((e) => {
      (t(e, null), n.push(e));
    });
  let r = vs(e);
  for (let i in r) {
    let a = r[i];
    a && (t(i, Ts(e, i, a)), n.push(i));
  }
  return n;
}
var Ds = { provider: ``, aliases: {}, not_found: {}, ...ys };
function Os(e, t) {
  for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
  return !0;
}
function ks(e) {
  if (typeof e != `object` || !e) return null;
  let t = e;
  if (
    typeof t.prefix != `string` ||
    !e.icons ||
    typeof e.icons != `object` ||
    !Os(e, Ds)
  )
    return null;
  let n = t.icons;
  for (let e in n) {
    let t = n[e];
    if (!e || typeof t.body != `string` || !Os(t, Ss)) return null;
  }
  let r = t.aliases || Object.create(null);
  for (let e in r) {
    let t = r[e],
      i = t.parent;
    if (!e || typeof i != `string` || (!n[i] && !r[i]) || !Os(t, Ss))
      return null;
  }
  return t;
}
var As = Object.create(null);
function js(e, t) {
  return {
    provider: e,
    prefix: t,
    icons: Object.create(null),
    missing: new Set(),
  };
}
function Ms(e, t) {
  let n = As[e] || (As[e] = Object.create(null));
  return n[t] || (n[t] = js(e, t));
}
function Ns(e, t) {
  return ks(t)
    ? Es(t, (t, n) => {
        n ? (e.icons[t] = n) : e.missing.add(t);
      })
    : [];
}
function Ps(e, t, n) {
  try {
    if (typeof n.body == `string`) return ((e.icons[t] = { ...n }), !0);
  } catch {}
  return !1;
}
var Fs = !1;
function Is(e) {
  return (typeof e == `boolean` && (Fs = e), Fs);
}
function Ls(e) {
  let t = typeof e == `string` ? gs(e, !0, Fs) : e;
  if (t) {
    let e = Ms(t.provider, t.prefix),
      n = t.name;
    return e.icons[n] || (e.missing.has(n) ? null : void 0);
  }
}
function Rs(e, t) {
  let n = gs(e, !0, Fs);
  if (!n) return !1;
  let r = Ms(n.provider, n.prefix);
  return t ? Ps(r, n.name, t) : (r.missing.add(n.name), !0);
}
function zs(e, t) {
  if (typeof e != `object`) return !1;
  if ((typeof t != `string` && (t = e.provider || ``), Fs && !t && !e.prefix)) {
    let t = !1;
    return (
      ks(e) &&
        ((e.prefix = ``),
        Es(e, (e, n) => {
          Rs(e, n) && (t = !0);
        })),
      t
    );
  }
  let n = e.prefix;
  return _s({ prefix: n, name: `a` }) ? !!Ns(Ms(t, n), e) : !1;
}
function Bs(e) {
  return !!Ls(e);
}
var Vs = Object.freeze({ width: null, height: null }),
  Hs = Object.freeze({ ...Vs, ...bs }),
  Us = /(-?[0-9.]*[0-9]+[0-9.]*)/g,
  Ws = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Gs(e, t, n) {
  if (t === 1) return e;
  if (((n ||= 100), typeof e == `number`)) return Math.ceil(e * t * n) / n;
  if (typeof e != `string`) return e;
  let r = e.split(Us);
  if (r === null || !r.length) return e;
  let i = [],
    a = r.shift(),
    o = Ws.test(a);
  for (;;) {
    if (o) {
      let e = parseFloat(a);
      isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
    } else i.push(a);
    if (((a = r.shift()), a === void 0)) return i.join(``);
    o = !o;
  }
}
function Ks(e, t = `defs`) {
  let n = ``,
    r = e.indexOf(`<` + t);
  for (; r >= 0; ) {
    let i = e.indexOf(`>`, r),
      a = e.indexOf(`</` + t);
    if (i === -1 || a === -1) break;
    let o = e.indexOf(`>`, a);
    if (o === -1) break;
    ((n += e.slice(i + 1, a).trim()),
      (e = e.slice(0, r).trim() + e.slice(o + 1)));
  }
  return { defs: n, content: e };
}
function qs(e, t) {
  return e ? `<defs>` + e + `</defs>` + t : t;
}
function Js(e, t, n) {
  let r = Ks(e);
  return qs(r.defs, t + r.content + n);
}
var Ys = (e) => e === `unset` || e === `undefined` || e === `none`;
function Xs(e, t) {
  let n = { ...xs, ...e },
    r = { ...Hs, ...t },
    i = { left: n.left, top: n.top, width: n.width, height: n.height },
    a = n.body;
  [n, r].forEach((e) => {
    let t = [],
      n = e.hFlip,
      r = e.vFlip,
      o = e.rotate;
    n
      ? r
        ? (o += 2)
        : (t.push(
            `translate(` +
              (i.width + i.left).toString() +
              ` ` +
              (0 - i.top).toString() +
              `)`,
          ),
          t.push(`scale(-1 1)`),
          (i.top = i.left = 0))
      : r &&
        (t.push(
          `translate(` +
            (0 - i.left).toString() +
            ` ` +
            (i.height + i.top).toString() +
            `)`,
        ),
        t.push(`scale(1 -1)`),
        (i.top = i.left = 0));
    let s;
    switch ((o < 0 && (o -= Math.floor(o / 4) * 4), (o %= 4), o)) {
      case 1:
        ((s = i.height / 2 + i.top),
          t.unshift(`rotate(90 ` + s.toString() + ` ` + s.toString() + `)`));
        break;
      case 2:
        t.unshift(
          `rotate(180 ` +
            (i.width / 2 + i.left).toString() +
            ` ` +
            (i.height / 2 + i.top).toString() +
            `)`,
        );
        break;
      case 3:
        ((s = i.width / 2 + i.left),
          t.unshift(`rotate(-90 ` + s.toString() + ` ` + s.toString() + `)`));
    }
    (o % 2 == 1 &&
      (i.left !== i.top && ((s = i.left), (i.left = i.top), (i.top = s)),
      i.width !== i.height &&
        ((s = i.width), (i.width = i.height), (i.height = s))),
      t.length && (a = Js(a, `<g transform="` + t.join(` `) + `">`, `</g>`)));
  });
  let o = r.width,
    s = r.height,
    c = i.width,
    l = i.height,
    u,
    d;
  o === null
    ? ((d = s === null ? `1em` : s === `auto` ? l : s), (u = Gs(d, c / l)))
    : ((u = o === `auto` ? c : o),
      (d = s === null ? Gs(u, l / c) : s === `auto` ? l : s));
  let f = {},
    p = (e, t) => {
      Ys(t) || (f[e] = t.toString());
    };
  (p(`width`, u), p(`height`, d));
  let m = [i.left, i.top, c, l];
  return ((f.viewBox = m.join(` `)), { attributes: f, viewBox: m, body: a });
}
var Zs = /\sid="(\S+)"/g,
  Qs = new Map();
function $s(e) {
  e = e.replace(/[0-9]+$/, ``) || `a`;
  let t = Qs.get(e) || 0;
  return (Qs.set(e, t + 1), t ? `${e}${t}` : e);
}
function ec(e) {
  let t = [],
    n;
  for (; (n = Zs.exec(e)); ) t.push(n[1]);
  if (!t.length) return e;
  let r = `suffix` + ((Math.random() * 16777216) | Date.now()).toString(16);
  return (
    t.forEach((t) => {
      let n = $s(t),
        i = t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
      e = e.replace(
        RegExp(`([#;"])(` + i + `)([")]|\\.[a-z])`, `g`),
        `$1` + n + r + `$3`,
      );
    }),
    (e = e.replace(new RegExp(r, `g`), ``)),
    e
  );
}
var tc = Object.create(null);
function nc(e, t) {
  tc[e] = t;
}
function rc(e) {
  return tc[e] || tc[``];
}
function ic(e) {
  let t;
  if (typeof e.resources == `string`) t = [e.resources];
  else if (((t = e.resources), !(t instanceof Array) || !t.length)) return null;
  return {
    resources: t,
    path: e.path || `/`,
    maxURL: e.maxURL || 500,
    rotate: e.rotate || 2e3,
    timeout: e.timeout || 1e4,
    random: e.random === !0,
    index: e.index || 0,
    dataAfterTimeout: e.dataAfterTimeout !== !1,
  };
}
var ac = Object.create(null);
ac[``] = ic({
  resources: [`https://api.iconify.design`, `https://api2.iconify.design`],
});
function oc(e, t) {
  let n = ic(t);
  return n !== null && ((ac[e] = n), !0);
}
function sc(e) {
  return ac[e];
}
var cc = (() => {
  let e;
  try {
    if (((e = fetch), typeof e == `function`)) return e;
  } catch {}
})();
function lc(e, t) {
  let n = sc(e);
  if (!n) return 0;
  let r;
  if (!n.maxURL) r = 0;
  else {
    let e = 0;
    n.resources.forEach((t) => {
      e = Math.max(e, t.length);
    });
    let i = t + `.json?icons=`;
    r = n.maxURL - e - n.path.length - i.length;
  }
  return r;
}
function uc(e) {
  return e === 404;
}
var dc = (e, t, n) => {
  let r = [],
    i = lc(e, t),
    a = `icons`,
    o = { type: a, provider: e, prefix: t, icons: [] },
    s = 0;
  return (
    n.forEach((n, c) => {
      ((s += n.length + 1),
        s >= i &&
          c > 0 &&
          (r.push(o),
          (o = { type: a, provider: e, prefix: t, icons: [] }),
          (s = n.length)),
        o.icons.push(n));
    }),
    r.push(o),
    r
  );
};
function fc(e) {
  if (typeof e == `string`) {
    let t = sc(e);
    if (t) return t.path;
  }
  return `/`;
}
var pc = {
  prepare: dc,
  send: (e, t, n) => {
    if (!cc) {
      n(`abort`, 424);
      return;
    }
    let r = fc(t.provider);
    switch (t.type) {
      case `icons`: {
        let e = t.prefix,
          n = t.icons.join(`,`),
          i = new URLSearchParams({ icons: n });
        r += e + `.json?` + i.toString();
        break;
      }
      case `custom`: {
        let e = t.uri;
        r += e.slice(0, 1) === `/` ? e.slice(1) : e;
        break;
      }
      default:
        n(`abort`, 400);
        return;
    }
    let i = 503;
    cc(e + r)
      .then((e) => {
        let t = e.status;
        if (t !== 200)
          setTimeout(() => {
            n(uc(t) ? `abort` : `next`, t);
          });
        else return ((i = 501), e.json());
      })
      .then((e) => {
        setTimeout(
          typeof e != `object` || !e
            ? () => {
                e === 404 ? n(`abort`, e) : n(`next`, i);
              }
            : () => {
                n(`success`, e);
              },
        );
      })
      .catch(() => {
        n(`next`, i);
      });
  },
};
function mc(e, t) {
  e.forEach((e) => {
    let n = e.loaderCallbacks;
    n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
  });
}
function hc(e) {
  e.pendingCallbacksFlag ||
    ((e.pendingCallbacksFlag = !0),
    setTimeout(() => {
      e.pendingCallbacksFlag = !1;
      let t = e.loaderCallbacks ? e.loaderCallbacks.slice(0) : [];
      if (!t.length) return;
      let n = !1,
        r = e.provider,
        i = e.prefix;
      t.forEach((t) => {
        let a = t.icons,
          o = a.pending.length;
        ((a.pending = a.pending.filter((t) => {
          if (t.prefix !== i) return !0;
          let o = t.name;
          if (e.icons[o]) a.loaded.push({ provider: r, prefix: i, name: o });
          else if (e.missing.has(o))
            a.missing.push({ provider: r, prefix: i, name: o });
          else return ((n = !0), !0);
          return !1;
        })),
          a.pending.length !== o &&
            (n || mc([e], t.id),
            t.callback(
              a.loaded.slice(0),
              a.missing.slice(0),
              a.pending.slice(0),
              t.abort,
            )));
      });
    }));
}
var gc = 0;
function _c(e, t, n) {
  let r = gc++,
    i = mc.bind(null, n, r);
  if (!t.pending.length) return i;
  let a = { id: r, icons: t, callback: e, abort: i };
  return (
    n.forEach((e) => {
      (e.loaderCallbacks ||= []).push(a);
    }),
    i
  );
}
function vc(e) {
  let t = { loaded: [], missing: [], pending: [] },
    n = Object.create(null);
  e.sort((e, t) =>
    e.provider === t.provider
      ? e.prefix === t.prefix
        ? e.name.localeCompare(t.name)
        : e.prefix.localeCompare(t.prefix)
      : e.provider.localeCompare(t.provider),
  );
  let r = { provider: ``, prefix: ``, name: `` };
  return (
    e.forEach((e) => {
      if (
        r.name === e.name &&
        r.prefix === e.prefix &&
        r.provider === e.provider
      )
        return;
      r = e;
      let i = e.provider,
        a = e.prefix,
        o = e.name,
        s = n[i] || (n[i] = Object.create(null)),
        c = s[a] || (s[a] = Ms(i, a)),
        l;
      l =
        o in c.icons
          ? t.loaded
          : a === `` || c.missing.has(o)
            ? t.missing
            : t.pending;
      let u = { provider: i, prefix: a, name: o };
      l.push(u);
    }),
    t
  );
}
function yc(e, t = !0, n = !1) {
  let r = [];
  return (
    e.forEach((e) => {
      let i = typeof e == `string` ? gs(e, t, n) : e;
      i && r.push(i);
    }),
    r
  );
}
var bc = {
  resources: [],
  index: 0,
  timeout: 2e3,
  rotate: 750,
  random: !1,
  dataAfterTimeout: !1,
};
function xc(e, t, n, r) {
  let i = e.resources.length,
    a = e.random ? Math.floor(Math.random() * i) : e.index,
    o;
  if (e.random) {
    let t = e.resources.slice(0);
    for (o = []; t.length > 1; ) {
      let e = Math.floor(Math.random() * t.length);
      (o.push(t[e]), (t = t.slice(0, e).concat(t.slice(e + 1))));
    }
    o = o.concat(t);
  } else o = e.resources.slice(a).concat(e.resources.slice(0, a));
  let s = Date.now(),
    c = `pending`,
    l = 0,
    u,
    d = null,
    f = [],
    p = [];
  typeof r == `function` && p.push(r);
  function m() {
    d &&= (clearTimeout(d), null);
  }
  function h() {
    (c === `pending` && (c = `aborted`),
      m(),
      f.forEach((e) => {
        e.status === `pending` && (e.status = `aborted`);
      }),
      (f = []));
  }
  function g(e, t) {
    (t && (p = []), typeof e == `function` && p.push(e));
  }
  function _() {
    return {
      startTime: s,
      payload: t,
      status: c,
      queriesSent: l,
      queriesPending: f.length,
      subscribe: g,
      abort: h,
    };
  }
  function v() {
    ((c = `failed`),
      p.forEach((e) => {
        e(void 0, u);
      }));
  }
  function y() {
    (f.forEach((e) => {
      e.status === `pending` && (e.status = `aborted`);
    }),
      (f = []));
  }
  function b(t, n, r) {
    let i = n !== `success`;
    switch (((f = f.filter((e) => e !== t)), c)) {
      case `pending`:
        break;
      case `failed`:
        if (i || !e.dataAfterTimeout) return;
        break;
      default:
        return;
    }
    if (n === `abort`) ((u = r), v());
    else if (i) ((u = r), f.length || (o.length ? x() : v()));
    else {
      if ((m(), y(), !e.random)) {
        let n = e.resources.indexOf(t.resource);
        n !== -1 && n !== e.index && (e.index = n);
      }
      ((c = `completed`),
        p.forEach((e) => {
          e(r);
        }));
    }
  }
  function x() {
    if (c !== `pending`) return;
    m();
    let r = o.shift();
    if (r === void 0) {
      if (f.length) {
        d = setTimeout(() => {
          (m(), c === `pending` && (y(), v()));
        }, e.timeout);
        return;
      }
      v();
      return;
    }
    let i = {
      status: `pending`,
      resource: r,
      callback: (e, t) => {
        b(i, e, t);
      },
    };
    (f.push(i), l++, (d = setTimeout(x, e.rotate)), n(r, t, i.callback));
  }
  return (setTimeout(x), _);
}
function Sc(e) {
  let t = { ...bc, ...e },
    n = [];
  function r() {
    n = n.filter((e) => e().status === `pending`);
  }
  function i(e, i, a) {
    let o = xc(t, e, i, (e, t) => {
      (r(), a && a(e, t));
    });
    return (n.push(o), o);
  }
  function a(e) {
    return n.find((t) => e(t)) || null;
  }
  return {
    query: i,
    find: a,
    setIndex: (e) => {
      t.index = e;
    },
    getIndex: () => t.index,
    cleanup: r,
  };
}
function Cc() {}
var wc = Object.create(null);
function Tc(e) {
  if (!wc[e]) {
    let t = sc(e);
    if (!t) return;
    wc[e] = { config: t, redundancy: Sc(t) };
  }
  return wc[e];
}
function Ec(e, t, n) {
  let r, i;
  if (typeof e == `string`) {
    let t = rc(e);
    if (!t) return (n(void 0, 424), Cc);
    i = t.send;
    let a = Tc(e);
    a && (r = a.redundancy);
  } else {
    let t = ic(e);
    if (t) {
      r = Sc(t);
      let n = rc(e.resources ? e.resources[0] : ``);
      n && (i = n.send);
    }
  }
  return !r || !i ? (n(void 0, 424), Cc) : r.query(t, i, n)().abort;
}
function Dc() {}
function Oc(e) {
  e.iconsLoaderFlag ||
    ((e.iconsLoaderFlag = !0),
    setTimeout(() => {
      ((e.iconsLoaderFlag = !1), hc(e));
    }));
}
function kc(e) {
  let t = [],
    n = [];
  return (
    e.forEach((e) => {
      (e.match(hs) ? t : n).push(e);
    }),
    { valid: t, invalid: n }
  );
}
function Ac(e, t, n) {
  function r() {
    let n = e.pendingIcons;
    t.forEach((t) => {
      (n && n.delete(t), e.icons[t] || e.missing.add(t));
    });
  }
  if (n && typeof n == `object`)
    try {
      if (!Ns(e, n).length) {
        r();
        return;
      }
    } catch (e) {
      console.error(e);
    }
  (r(), Oc(e));
}
function jc(e, t) {
  e instanceof Promise
    ? e
        .then((e) => {
          t(e);
        })
        .catch(() => {
          t(null);
        })
    : t(e);
}
function Mc(e, t) {
  ((e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t),
    e.iconsQueueFlag ||
      ((e.iconsQueueFlag = !0),
      setTimeout(() => {
        e.iconsQueueFlag = !1;
        let { provider: t, prefix: n } = e,
          r = e.iconsToLoad;
        if ((delete e.iconsToLoad, !r || !r.length)) return;
        let i = e.loadIcon;
        if (e.loadIcons && (r.length > 1 || !i)) {
          jc(e.loadIcons(r, n, t), (t) => {
            Ac(e, r, t);
          });
          return;
        }
        if (i) {
          r.forEach((r) => {
            jc(i(r, n, t), (t) => {
              Ac(e, [r], t ? { prefix: n, icons: { [r]: t } } : null);
            });
          });
          return;
        }
        let { valid: a, invalid: o } = kc(r);
        if ((o.length && Ac(e, o, null), !a.length)) return;
        let s = n.match(hs) ? rc(t) : null;
        s
          ? s.prepare(t, n, a).forEach((n) => {
              Ec(t, n, (t) => {
                Ac(e, n.icons, t);
              });
            })
          : Ac(e, a, null);
      })));
}
var Nc = (e, t) => {
  let n = vc(yc(e, !0, Is()));
  if (!n.pending.length) {
    let e = !0;
    return (
      t &&
        setTimeout(() => {
          e && t(n.loaded, n.missing, n.pending, Dc);
        }),
      () => {
        e = !1;
      }
    );
  }
  let r = Object.create(null),
    i = [],
    a,
    o;
  return (
    n.pending.forEach((e) => {
      let { provider: t, prefix: n } = e;
      if (n === o && t === a) return;
      ((a = t), (o = n), i.push(Ms(t, n)));
      let s = r[t] || (r[t] = Object.create(null));
      s[n] || (s[n] = []);
    }),
    n.pending.forEach((e) => {
      let { provider: t, prefix: n, name: i } = e,
        a = Ms(t, n),
        o = (a.pendingIcons ||= new Set());
      o.has(i) || (o.add(i), r[t][n].push(i));
    }),
    i.forEach((e) => {
      let t = r[e.provider][e.prefix];
      t.length && Mc(e, t);
    }),
    t ? _c(t, n, i) : Dc
  );
};
function Pc(e, t) {
  let n = { ...e };
  for (let e in t) {
    let r = t[e],
      i = typeof r;
    e in Vs
      ? (r === null || (r && (i === `string` || i === `number`))) && (n[e] = r)
      : i === typeof n[e] && (n[e] = e === `rotate` ? r % 4 : r);
  }
  return n;
}
var Fc = /[\s,]+/;
function Ic(e, t) {
  t.split(Fc).forEach((t) => {
    switch (t.trim()) {
      case `horizontal`:
        e.hFlip = !0;
        break;
      case `vertical`:
        e.vFlip = !0;
    }
  });
}
function Lc(e, t = 0) {
  let n = e.replace(/^-?[0-9.]*/, ``);
  function r(e) {
    for (; e < 0; ) e += 4;
    return e % 4;
  }
  if (n === ``) {
    let t = parseInt(e);
    return isNaN(t) ? 0 : r(t);
  }
  if (n !== e) {
    let t = 0;
    switch (n) {
      case `%`:
        t = 25;
        break;
      case `deg`:
        t = 90;
    }
    if (t) {
      let i = parseFloat(e.slice(0, e.length - n.length));
      return isNaN(i) ? 0 : ((i /= t), i % 1 == 0 ? r(i) : 0);
    }
  }
  return t;
}
function Rc(e, t) {
  let n =
    e.indexOf(`xlink:`) === -1
      ? ``
      : ` xmlns:xlink="http://www.w3.org/1999/xlink"`;
  for (let e in t) n += ` ` + e + `="` + t[e] + `"`;
  return `<svg xmlns="http://www.w3.org/2000/svg"` + n + `>` + e + `</svg>`;
}
function zc(e) {
  return e
    .replace(/"/g, `'`)
    .replace(/%/g, `%25`)
    .replace(/#/g, `%23`)
    .replace(/</g, `%3C`)
    .replace(/>/g, `%3E`)
    .replace(/\s+/g, ` `)
    .replace(/:/g, `%3A`)
    .replace(/\//g, `%2F`);
}
function Bc(e) {
  return `data:image/svg+xml,` + zc(e);
}
function Vc(e) {
  return `url("` + Bc(e) + `")`;
}
var Hc = { ...Hs, inline: !1 },
  Uc = {
    xmlns: `http://www.w3.org/2000/svg`,
    "xmlns:xlink": `http://www.w3.org/1999/xlink`,
    "aria-hidden": !0,
    role: `img`,
  },
  Wc = { display: `inline-block` },
  Gc = { backgroundColor: `currentColor` },
  Kc = { backgroundColor: `transparent` },
  qc = { Image: `var(--svg)`, Repeat: `no-repeat`, Size: `100% 100%` },
  Jc = { webkitMask: Gc, mask: Gc, background: Kc };
for (let e in Jc) {
  let t = Jc[e];
  for (let n in qc) t[e + n] = qc[n];
}
var Yc = {};
[`horizontal`, `vertical`].forEach((e) => {
  let t = e.slice(0, 1) + `Flip`;
  ((Yc[e + `-flip`] = t),
    (Yc[e.slice(0, 1) + `-flip`] = t),
    (Yc[e + `Flip`] = t));
});
function Xc(e) {
  return e + (e.match(/^[-0-9.]+$/) ? `px` : ``);
}
var Zc = (e, t) => {
  let n = Pc(Hc, t),
    r = { ...Uc },
    i = t.mode || `svg`,
    a = {},
    o = t.style,
    s = typeof o == `object` && !(o instanceof Array) ? o : {};
  for (let e in t) {
    let i = t[e];
    if (i !== void 0)
      switch (e) {
        case `icon`:
        case `style`:
        case `onLoad`:
        case `mode`:
        case `ssr`:
        case `customise`:
          break;
        case `inline`:
        case `hFlip`:
        case `vFlip`:
          n[e] = i === !0 || i === `true` || i === 1;
          break;
        case `flip`:
          break;
        case `color`:
          a.color = i;
          break;
        case `rotate`:
          typeof i == `string`
            ? (n[e] = Lc(i))
            : typeof i == `number` && (n[e] = i);
          break;
        case `ariaHidden`:
        case `aria-hidden`:
          i !== !0 && i !== `true` && delete r[`aria-hidden`];
          break;
        default: {
          let t = Yc[e];
          t
            ? (i === !0 || i === `true` || i === 1) && (n[t] = !0)
            : Hc[e] === void 0 && (r[e] = i);
        }
      }
  }
  typeof t.flip == `string` && Ic(n, t.flip);
  let c = Xs(e, n),
    l = c.attributes;
  if ((n.inline && (a.verticalAlign = `-0.125em`), i === `svg`))
    return (
      (r.style = { ...a, ...s }),
      Object.assign(r, l),
      (r.innerHTML = ec(c.body)),
      _o(`svg`, r)
    );
  let { body: u, width: d, height: f } = e,
    p = i === `mask` || (i !== `bg` && u.indexOf(`currentColor`) !== -1),
    m = Rc(u, { ...l, width: d + ``, height: f + `` });
  return (
    (r.style = {
      ...a,
      "--svg": Vc(m),
      width: Xc(l.width),
      height: Xc(l.height),
      ...Wc,
      ...(p ? Gc : Kc),
      ...s,
    }),
    _o(`span`, r)
  );
};
if ((Is(!0), nc(``, pc), typeof document < `u` && typeof window < `u`)) {
  let e = window;
  if (e.IconifyPreload !== void 0) {
    let t = e.IconifyPreload,
      n = `Invalid IconifyPreload syntax.`;
    typeof t == `object` &&
      t &&
      (t instanceof Array ? t : [t]).forEach((e) => {
        try {
          (typeof e != `object` ||
            !e ||
            e instanceof Array ||
            typeof e.icons != `object` ||
            typeof e.prefix != `string` ||
            !zs(e)) &&
            console.error(n);
        } catch {
          console.error(n);
        }
      });
  }
  if (e.IconifyProviders !== void 0) {
    let t = e.IconifyProviders;
    if (typeof t == `object` && t)
      for (let e in t) {
        let n = `IconifyProviders[` + e + `] is invalid.`;
        try {
          let r = t[e];
          if (typeof r != `object` || !r || r.resources === void 0) continue;
          oc(e, r) || console.error(n);
        } catch {
          console.error(n);
        }
      }
  }
}
var Qc = { ...xs, body: `` },
  $c = B(
    (e, { emit: t }) => {
      let n = F(null);
      function r() {
        n.value &&= (n.value.abort?.(), null);
      }
      let i = F(!!e.ssr),
        a = F(``),
        o = rn(null);
      function s() {
        let i = e.icon;
        if (typeof i == `object` && i && typeof i.body == `string`)
          return ((a.value = ``), { data: i });
        let o;
        if (typeof i != `string` || (o = gs(i, !1, !0)) === null) return null;
        let s = Ls(o);
        if (!s) {
          let e = n.value;
          return (
            (e && e.name === i) ||
              (s === null
                ? (n.value = { name: i })
                : (n.value = { name: i, abort: Nc([o], c) })),
            null
          );
        }
        (r(),
          a.value !== i &&
            ((a.value = i),
            In(() => {
              t(`load`, i);
            })));
        let l = e.customise;
        if (l) {
          s = Object.assign({}, s);
          let e = l(s.body, o.name, o.prefix, o.provider);
          typeof e == `string` && (s.body = e);
        }
        let u = [`iconify`];
        return (
          o.prefix !== `` && u.push(`iconify--` + o.prefix),
          o.provider !== `` && u.push(`iconify--` + o.provider),
          { data: s, classes: u }
        );
      }
      function c() {
        let e = s();
        e ? e.data !== o.value?.data && (o.value = e) : (o.value = null);
      }
      return (
        i.value
          ? c()
          : Kr(() => {
              ((i.value = !0), c());
            }),
        z(() => e.icon, c),
        Xr(r),
        () => {
          let t = o.value;
          if (!t) return Zc(Qc, e);
          let n = e;
          return (
            t.classes && (n = { ...e, class: t.classes.join(` `) }),
            Zc({ ...xs, ...t.data }, n)
          );
        }
      );
    },
    {
      props: {
        icon: { type: [String, Object], required: !0 },
        mode: { type: String },
        ssr: { type: Boolean },
        width: { type: [String, Number] },
        height: { type: [String, Number] },
        style: { type: [String, Object] },
        color: { type: String },
        inline: { type: Boolean },
        rotate: { type: [Number, String] },
        hFlip: { type: Boolean },
        horizontalFlip: { type: Boolean },
        vFlip: { type: Boolean },
        verticalFlip: { type: Boolean },
        flip: { type: String },
        id: { type: String },
        ariaHidden: { type: [Boolean, String], default: void 0 },
        customise: { type: Function },
        title: { type: String },
      },
      emits: [`load`],
    },
  ),
  el = !1;
function tl(e) {
  if (el) return;
  let t = JSON.parse(
    `[{"prefix":"lucide","icons":{"arrow-down":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 5v14m7-7l-7 7l-7-7\\"/>"},"arrow-left":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m12 19l-7-7l7-7m7 7H5\\"/>"},"arrow-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 12h14m-7-7l7 7l-7 7\\"/>"},"arrow-up":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m5 12l7-7l7 7m-7 7V5\\"/>"},"arrow-up-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M7 7h10v10M7 17L17 7\\"/>"},"ban":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M4.929 4.929L19.07 19.071\\"/></g>"},"bot":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 8V4H8\\"/><rect width=\\"16\\" height=\\"12\\" x=\\"4\\" y=\\"8\\" rx=\\"2\\"/><path d=\\"M2 14h2m16 0h2m-7-1v2m-6-2v2\\"/></g>"},"bot-off":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M13.67 8H18a2 2 0 0 1 2 2v4.33M2 14h2m16 0h2m0 8L2 2m6 6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586M9 13v2m.67-11H12v2.33\\"/>"},"brain-circuit":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 13h4m-4 5h6a2 2 0 0 1 2 2v1M12 8h8m-8 1a4.17 4.17 0 0 1-3 4m7-5V5a2 2 0 0 1 2-2M6 18a4 4 0 0 1-2-7.465\\"/><path d=\\"M6.004 5.125a4 4 0 0 0-2.526 5.77\\"/><path d=\\"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518\\"/><circle cx=\\"16\\" cy=\\"13\\" r=\\".5\\" fill=\\"currentColor\\"/><circle cx=\\"18\\" cy=\\"3\\" r=\\".5\\" fill=\\"currentColor\\"/><circle cx=\\"20\\" cy=\\"21\\" r=\\".5\\" fill=\\"currentColor\\"/><circle cx=\\"20\\" cy=\\"8\\" r=\\".5\\" fill=\\"currentColor\\"/></g>"},"chart-gantt":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10 6h8m-6 10h6M3 3v16a2 2 0 0 0 2 2h16M8 11h7\\"/>"},"check":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20 6L9 17l-5-5\\"/>"},"check-check":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M18 6L7 17l-5-5m20-2l-7.5 7.5L13 16\\"/>"},"chevron-down":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m6 9l6 6l6-6\\"/>"},"chevron-left":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m15 18l-6-6l6-6\\"/>"},"chevron-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m9 18l6-6l-6-6\\"/>"},"chevron-up":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m18 15l-6-6l-6 6\\"/>"},"chevrons-left":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m11 17l-5-5l5-5m7 10l-5-5l5-5\\"/>"},"chevrons-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m6 17l5-5l-5-5m7 10l5-5l-5-5\\"/>"},"circle-alert":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 8v4m0 4h.01\\"/></g>"},"circle-check":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"m16 9l-5.5 5.5L8 12\\"/></g>"},"circle-x":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"m15 9l-6 6m0-6l6 6\\"/></g>"},"copy":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"14\\" height=\\"14\\" x=\\"8\\" y=\\"8\\" rx=\\"2\\" ry=\\"2\\"/><path d=\\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\\"/></g>"},"copy-check":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m12 15l2 2l4-4\\"/><rect width=\\"14\\" height=\\"14\\" x=\\"8\\" y=\\"8\\" rx=\\"2\\" ry=\\"2\\"/><path d=\\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\\"/></g>"},"cpu-ai":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 20v2m0-20v2m4 5v6m1 5v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2m1 9h4m-4 2v-4a2 2 0 0 1 4 0v4\\"/><rect width=\\"16\\" height=\\"16\\" x=\\"4\\" y=\\"4\\" rx=\\"2\\"/></g>"},"download":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\"/><path d=\\"m7 10l5 5l5-5\\"/></g>"},"ellipsis":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"19\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"5\\" cy=\\"12\\" r=\\"1\\"/></g>"},"eye":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0\\"/><circle cx=\\"12\\" cy=\\"12\\" r=\\"3\\"/></g>"},"eye-off":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575a1 1 0 0 1 0 .696a10.8 10.8 0 0 1-1.444 2.49m-6.41-.679a3 3 0 0 1-4.242-4.242\\"/><path d=\\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 4.446-5.143M2 2l20 20\\"/></g>"},"file":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\\"/><path d=\\"M14 2v5a1 1 0 0 0 1 1h5\\"/></g>"},"folder":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\\"/>"},"folder-open":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\\"/>"},"grip-vertical":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"9\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"9\\" cy=\\"5\\" r=\\"1\\"/><circle cx=\\"9\\" cy=\\"19\\" r=\\"1\\"/><circle cx=\\"15\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"15\\" cy=\\"5\\" r=\\"1\\"/><circle cx=\\"15\\" cy=\\"19\\" r=\\"1\\"/></g>"},"hash":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M4 9h16M4 15h16M10 3L8 21m8-18l-2 18\\"/>"},"info":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 16v-4m0-4h.01\\"/></g>"},"lightbulb":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4\\"/>"},"loader-circle":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M21 12a9 9 0 1 1-6.219-8.56\\"/>"},"menu":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M4 5h16M4 12h16M4 19h16\\"/>"},"minus":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 12h14\\"/>"},"monitor":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"20\\" height=\\"14\\" x=\\"2\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M8 21h8m-4-4v4\\"/></g>"},"moon":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\\"/>"},"panel-left-close":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M9 3v18m7-6l-3-3l3-3\\"/></g>"},"panel-left-open":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M9 3v18m5-12l3 3l-3 3\\"/></g>"},"pencil":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4\\"/>"},"plus":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 12h14m-7-7v14\\"/>"},"rocket":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\\"/><path d=\\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\\"/><path d=\\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\\"/></g>"},"rotate-ccw":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8\\"/><path d=\\"M3 3v5h5\\"/></g>"},"search":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m21 21l-4.34-4.34\\"/><circle cx=\\"11\\" cy=\\"11\\" r=\\"8\\"/></g>"},"square":{"width":24,"height":24,"body":"<rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" rx=\\"2\\"/>"},"star":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\\"/>"},"sun":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"4\\"/><path d=\\"M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41\\"/></g>"},"thumbs-up":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88M7 10v12\\"/>"},"trash":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\\"/>"},"triangle-alert":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01\\"/>"},"upload":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 3v12m5-7l-5-5l-5 5m14 7v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\"/>"},"x":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M18 6L6 18M6 6l12 12\\"/>"}}}]`,
  );
  for (let n of t)
    for (let [t, r] of Object.entries(n.icons))
      e(n.prefix ? n.prefix + `:` + t : t, r);
  el = !0;
}
var nl = {
  install() {
    tl((e, t) => {
      let n = e.indexOf(`:`);
      return (
        n !== -1 && e.slice(0, n).includes(`-`) && Rs(e.replace(`:`, `-`), t),
        Rs(e, t)
      );
    });
  },
};
function rl(e, t) {
  if (typeof t == `function` && t.key && e.plugins.has(t.key)) return;
  let n = typeof t == `function` ? t(e) : t,
    r = n.key || String(e.plugins.size + 1);
  if (!e.plugins.get(r)) {
    e.plugins.set(r, n);
    for (let t in n.hooks || {}) e.hooks?.hook(t, n.hooks[t]);
  }
}
function il(e, t = {}) {
  let n = !t.document,
    r = new Map(),
    i = {
      _entryCount: 1,
      _h: 0,
      plugins: new Map(),
      resolvedOptions: t,
      ssr: n,
      entries: r,
      hooks: void 0,
      render: () => e(i),
      use: (e) => rl(i, e),
      push(e, t) {
        let { head: a, onRendered: o, _index: s, ...c } = t || {},
          l = s ?? i._entryCount++,
          u = { _i: l, input: e, options: c };
        return (
          r.set(l, u),
          {
            _i: l,
            dispose() {
              r.delete(l);
            },
            patch(e) {
              (n ? ((u.input = e), delete u._tags) : (u._pending = e),
                r.has(l) || r.set(l, u));
            },
          }
        );
      },
    };
  return (t.init?.forEach((e) => e && i.push(e)), i);
}
function al(e, t = {}, n) {
  for (let r in e) {
    let i = e[r],
      a = n ? `${n}:${r}` : r;
    typeof i == `object` && i
      ? al(i, t, a)
      : typeof i == `function` && (t[a] = i);
  }
  return t;
}
var ol = (() => {
  if (console.createTask) return console.createTask;
  let e = { run: (e) => e() };
  return () => e;
})();
function sl(e, t, n, r) {
  for (let i = n; i < e.length; i += 1)
    try {
      let n = r ? r.run(() => e[i](...t)) : e[i](...t);
      if (n && typeof n.then == `function`)
        return Promise.resolve(n).then(() => sl(e, t, i + 1, r));
    } catch (e) {
      return Promise.reject(e);
    }
}
function cl(e, t, n) {
  if (e.length > 0) return sl(e, t, 0, ol(n));
}
function ll(e, t, n) {
  if (e.length > 0) {
    let r = ol(n);
    return Promise.all(e.map((e) => r.run(() => e(...t))));
  }
}
function ul(e, t) {
  for (let n of [...e]) n(t);
}
var dl = class {
  _hooks;
  _before;
  _after;
  _deprecatedHooks;
  _deprecatedMessages;
  constructor() {
    ((this._hooks = {}),
      (this._before = void 0),
      (this._after = void 0),
      (this._deprecatedMessages = void 0),
      (this._deprecatedHooks = {}),
      (this.hook = this.hook.bind(this)),
      (this.callHook = this.callHook.bind(this)),
      (this.callHookWith = this.callHookWith.bind(this)));
  }
  hook(e, t, n = {}) {
    if (!e || typeof t != `function`) return () => {};
    let r = e,
      i;
    for (; this._deprecatedHooks[e]; )
      ((i = this._deprecatedHooks[e]), (e = i.to));
    if (i && !n.allowDeprecated) {
      let e = i.message;
      ((e ||=
        `${r} hook has been deprecated` + (i.to ? `, please use ${i.to}` : ``)),
        (this._deprecatedMessages ||= new Set()),
        this._deprecatedMessages.has(e) ||
          (console.warn(e), this._deprecatedMessages.add(e)));
    }
    if (!t.name)
      try {
        Object.defineProperty(t, "name", {
          get: () => `_` + e.replace(/\W+/g, `_`) + `_hook_cb`,
          configurable: !0,
        });
      } catch {}
    return (
      (this._hooks[e] = this._hooks[e] || []),
      this._hooks[e].push(t),
      () => {
        t &&= (this.removeHook(e, t), void 0);
      }
    );
  }
  hookOnce(e, t) {
    let n,
      r = (...e) => (
        typeof n == `function` && n(),
        (n = void 0),
        (r = void 0),
        t(...e)
      );
    return ((n = this.hook(e, r)), n);
  }
  removeHook(e, t) {
    let n = this._hooks[e];
    if (n) {
      let r = n.indexOf(t);
      (r !== -1 && n.splice(r, 1), n.length === 0 && (this._hooks[e] = void 0));
    }
  }
  clearHook(e) {
    this._hooks[e] = void 0;
  }
  deprecateHook(e, t) {
    this._deprecatedHooks[e] = typeof t == `string` ? { to: t } : t;
    let n = this._hooks[e] || [];
    this._hooks[e] = void 0;
    for (let t of n) this.hook(e, t);
  }
  deprecateHooks(e) {
    for (let t in e) this.deprecateHook(t, e[t]);
  }
  addHooks(e) {
    let t = al(e),
      n = Object.keys(t).map((e) => this.hook(e, t[e]));
    return () => {
      for (let e of n) e();
      n.length = 0;
    };
  }
  removeHooks(e) {
    let t = al(e);
    for (let e in t) this.removeHook(e, t[e]);
  }
  removeAllHooks() {
    this._hooks = {};
  }
  callHook(e, ...t) {
    return this.callHookWith(cl, e, t);
  }
  callHookParallel(e, ...t) {
    return this.callHookWith(ll, e, t);
  }
  callHookWith(e, t, n) {
    let r =
      this._before || this._after ? { name: t, args: n, context: {} } : void 0;
    this._before && ul(this._before, r);
    let i = e(this._hooks[t] ? [...this._hooks[t]] : [], n, t);
    return i instanceof Promise
      ? i.finally(() => {
          this._after && r && ul(this._after, r);
        })
      : (this._after && r && ul(this._after, r), i);
  }
  beforeEach(e) {
    return (
      (this._before = this._before || []),
      this._before.push(e),
      () => {
        if (this._before !== void 0) {
          let t = this._before.indexOf(e);
          t !== -1 && this._before.splice(t, 1);
        }
      }
    );
  }
  afterEach(e) {
    return (
      (this._after = this._after || []),
      this._after.push(e),
      () => {
        if (this._after !== void 0) {
          let t = this._after.indexOf(e);
          t !== -1 && this._after.splice(t, 1);
        }
      }
    );
  }
};
function fl() {
  return new dl();
}
var pl = class {
  _hooks;
  constructor() {
    this._hooks = {};
  }
  hook(e, t) {
    return !e || typeof t != `function`
      ? () => {}
      : ((this._hooks[e] = this._hooks[e] || []),
        this._hooks[e].push(t),
        () => {
          t &&= (this.removeHook(e, t), void 0);
        });
  }
  removeHook(e, t) {
    let n = this._hooks[e];
    if (n) {
      let r = n.indexOf(t);
      (r !== -1 && n.splice(r, 1), n.length === 0 && (this._hooks[e] = void 0));
    }
  }
  callHook(e, ...t) {
    let n = this._hooks[e];
    if (n && n.length !== 0) return sl(n.slice(), t, 0);
  }
};
function ml(e) {
  let t = new pl();
  for (let n in e || {}) t.hook(n, e[n]);
  return t;
}
function hl(e, t) {
  let n = e.push,
    r = e;
  ((r.ssr = !1), (r.hooks = t), (r.dirty = !!r.dirty));
  function i() {
    ((r.dirty = !0), t.callHook(`entries:updated`, r), r._b || r.render());
  }
  return (
    (r.invalidate = () => {
      for (let e of r.entries.values()) delete e._tags;
      i();
    }),
    (r.push = (a, o) => {
      let s = o?.onRendered ? t.hook(`dom:rendered`, o.onRendered) : void 0,
        c = n(a, o),
        l = e.entries.get(c._i);
      return (
        l && (l._o = a),
        i(),
        {
          _i: c._i,
          patch(e) {
            (c.patch(e), i());
          },
          dispose() {
            (s?.(), e.entries.has(c._i) && (c.dispose(), r.invalidate()));
          },
        }
      );
    }),
    r
  );
}
function gl(e, t, n) {
  let r = e.hooks?._hooks?.[t];
  if (r?.length) {
    if (e.hooks?.callHook) return e.hooks.callHook(t, n);
    for (let e of [...r]) e(n);
  }
}
var _l = new Set([`link`, `style`, `script`, `noscript`]),
  vl = new Set([`title`, `titleTemplate`, `script`, `style`, `noscript`]),
  yl = new Set([`base`, `meta`, `link`, `style`, `script`, `noscript`]),
  bl = new Set([
    `title`,
    `base`,
    `htmlAttrs`,
    `bodyAttrs`,
    `meta`,
    `link`,
    `style`,
    `script`,
    `noscript`,
  ]),
  xl = new Set([
    `base`,
    `title`,
    `titleTemplate`,
    `bodyAttrs`,
    `htmlAttrs`,
    `templateParams`,
  ]),
  Sl = new Set([
    `key`,
    `tagPosition`,
    `tagPriority`,
    `tagDuplicateStrategy`,
    `innerHTML`,
    `textContent`,
    `processTemplateParams`,
  ]),
  Cl = new Set([`templateParams`, `htmlAttrs`, `bodyAttrs`]),
  wl = { critical: -8, high: -1, low: 2 },
  Tl = (e) => (typeof e == `number` ? Number.isFinite(e) : e);
function El(e) {
  return e.endsWith(`json`) || e === `importmap` || e === `speculationrules`;
}
function Dl(e) {
  return e === `__proto__` || e === `constructor` || e === `prototype`;
}
var Ol = (e) => !e || (typeof e != `object` && typeof e != `function`);
function kl(e, t, n, r = !t || !!t._static) {
  if (n === `_resolver`) return e;
  typeof e == `function` &&
    n !== `titleTemplate` &&
    !n?.startsWith(`on`) &&
    (e = e());
  let i = t ? t(n, e) : e;
  if (!i || typeof i != `object`) return i;
  if (Array.isArray(i)) {
    let e;
    for (let n = 0; n < i.length; n++) {
      let a = i[n],
        o = r && Ol(a) ? a : kl(a, t, void 0, r);
      (!e && o !== a && (e = i.slice(0, n)), e && (e[n] = o));
    }
    return e || i;
  }
  if (i.constructor === Object) {
    let e;
    for (let n in i) {
      let a = Dl(n),
        o = a ? void 0 : i[n],
        s = a ? void 0 : r && Ol(o) ? o : kl(o, t, n, r);
      if (!e && (a || s !== o)) {
        e = {};
        for (let t in i) {
          if (t === n) break;
          e[t] = i[t];
        }
      }
      e && !a && (e[n] = s);
    }
    return e || i;
  }
  return i;
}
var Al = /[\s"'<>/=\x00-\x1F\x7F]/,
  jl = /[A-Z]/g,
  Ml = /[^a-z0-9_:.@-]/,
  Nl = /[\t\n\f\r ]+/;
function Pl(e, t) {
  let n = e === `style`,
    r = n ? new Map() : new Set(),
    i = (e) => {
      if (typeof e == `string`) {
        if (n) {
          let t = e.indexOf(`:`);
          t > 0 && r.set(e.slice(0, t).trim(), e.slice(t + 1).trim());
        } else e.split(Nl).forEach((e) => e && r.add(e));
      } else if (Array.isArray(e)) e.forEach(i);
      else if (e && typeof e == `object`)
        for (let t in e) {
          let a = e[t];
          a !== `false` &&
            (a || (n && a === 0)) &&
            (n ? r.set(t.trim(), String(a)) : i(t));
        }
    };
  return (i(n && typeof t == `string` ? t.split(`;`) : t), r);
}
function Fl(e, t) {
  if (((e.props = e.props || {}), !t)) return e;
  if (e.tag === `templateParams`) return ((e.props = { ...t }), e);
  let n = yl.has(e.tag) || e.tag === `htmlAttrs` || e.tag === `bodyAttrs`;
  for (let r in t) {
    if (Dl(r)) continue;
    let i = r.startsWith(`data-`),
      a = Sl.has(r),
      o = r;
    if (
      n &&
      !a &&
      (!r || Ml.test(r)) &&
      (i || (o = r.replace(jl, (e) => e.toLowerCase())), !o || Al.test(o))
    )
      continue;
    let s = t[r];
    if (s === null) e.props[o] = null;
    else if (r === `class` || r === `style`) e.props[r] = Pl(r, s);
    else if (a) {
      if ((r === `textContent` || r === `innerHTML`) && typeof s == `object`) {
        let n = t.type || `application/json`;
        El(n) && ((e.props.type = n), (e[r] = JSON.stringify(s)));
      } else e[r] = s;
    } else if (s !== void 0) {
      let t = String(s),
        n =
          i ||
          (e.tag === `meta` && o === `content`) ||
          (e.tag === `script` &&
            typeof s == `string` &&
            (o === `type` || o === `language`));
      e.props[o] =
        t === `true` || t === ``
          ? !n || t
          : !s && i && t === `false`
            ? `false`
            : s;
    }
  }
  return e;
}
function Il(e, t) {
  let n = t.length;
  if (!n) return kl(e);
  let r =
    n === 1
      ? t[0]
      : (e, r) => {
          for (let i = 0; i < n; i++) r = t[i](e, r);
          return r;
        };
  return kl(
    r(void 0, e),
    r,
    void 0,
    t.every((e) => e._static),
  );
}
function Ll(e) {
  let t = { ...e };
  return (
    t.class instanceof Set && (t.class = new Set(t.class)),
    t.style instanceof Map && (t.style = new Map(t.style)),
    t
  );
}
function Rl(e, t, n) {
  if (typeof n != `object` && t !== `templateParams`) {
    e.push({
      tag: t,
      props: {},
      [t === `script` || t === `noscript` || t === `style`
        ? `innerHTML`
        : `textContent`]: n,
    });
    return;
  }
  let r = Fl(
    { tag: t, props: {} },
    typeof n == `object` ? n : { textContent: n },
  );
  if (
    (r.key && _l.has(r.tag) && (r.props[`data-hid`] = r._h = r.key),
    Array.isArray(r.props.content))
  )
    for (let t of r.props.content) {
      let n = Ll(r.props);
      ((n.content = t), e.push({ ...r, props: n }));
    }
  else e.push(r);
}
function zl(e, t) {
  if (!e) return [];
  (typeof e == `function` && (e = e()), (e = Il(e, t)));
  let n = [];
  for (let t in e) {
    let r = e[t];
    if (r !== void 0) {
      if (Array.isArray(r)) for (let e of r) Rl(n, t, e);
      else Rl(n, t, r);
    }
  }
  return n;
}
var Bl = /^(?:viewport|description|keywords|robots)$/,
  Vl =
    /^(?:(?:theme-color|google-site-verification|author|og:locale:alternate|(?:article|book):(?:author|tag))$|(?:og:(?:image|video|audio)|twitter:image)(?::|$))/;
function Hl(e) {
  let t = e.indexOf(`:`);
  return t !== -1 && Vl.test(e.slice(t + 1));
}
function Ul(e, t) {
  let { props: n, tag: r, key: i } = e;
  if (xl.has(r)) return r;
  if (r === `link`) {
    if (n.rel === `canonical`) return `canonical`;
    if (n.rel === `alternate` && n.hreflang) return `alternate:${n.hreflang}`;
  }
  if (n.charset) return `charset`;
  if (r === `meta`) {
    let e =
      n.name === void 0
        ? n.property === void 0
          ? n[`http-equiv`]
          : n.property
        : n.name;
    if (e !== void 0)
      return i && (typeof e != `string` || !e.includes(`:`)) && !Bl.test(e)
        ? `meta:${e}:key:${i}`
        : `meta:${e}`;
  }
  return i
    ? `${r}:key:${i}`
    : n.id
      ? `${r}:id:${n.id}`
      : r === `link` && n.rel && n.href
        ? `link:${n.rel}:${n.href}`
        : !t && vl.has(r) && (e.textContent || e.innerHTML)
          ? `${r}:content:${e.textContent || e.innerHTML}`
          : void 0;
}
function Wl(e) {
  let t = e._h || e._d || e.textContent || e.innerHTML;
  if (t) return String(t);
  let n = Object.keys(e.props).sort(),
    r = `${e.tag}:`,
    i = ``;
  for (let t of n) ((r += `${i}${t}:${String(e.props[t])}`), (i = `,`));
  return r;
}
var Gl = /</g,
  Kl = /<\/script/g,
  ql = (e, t) => (e._w === t._w ? e._p - t._p : e._w - t._w),
  Jl = () => 100;
function Yl(e) {
  for (let t in e) return !1;
  return !0;
}
var Xl = /^tags:|:render/;
function Zl(e, t) {
  let n =
    (t[`entries:resolve`]?.length || 0) + (t[`entries:normalize`]?.length || 0);
  if (e._h !== n) {
    e._h = n;
    for (let t of e.entries.values()) delete t._tags;
  }
}
function Ql(e) {
  for (let t in e) if (e[t]?.length && Xl.test(t)) return !0;
  return !1;
}
function $l(e, t = 0) {
  for (let n = t; n < e.length; n++) {
    let t = e[n];
    e[n] = { ...t, props: Ll(t.props) };
  }
}
function eu(e, t) {
  let n = e.tags,
    r = 0;
  for (let t of e.tagMap.values())
    if (Array.isArray(t)) for (let e of t) n[r++] = e;
    else n[r++] = t;
  ((n.length = r), t && n.sort(ql));
}
function tu(e, t) {
  let n = !1;
  for (let r of e.tags.sort(ql)) {
    let i = r._d || t?.(r) || Wl(r);
    if (!i) continue;
    let a = e.tagMap.get(i);
    if (!a) e.tagMap.set(i, r);
    else if (
      (r.tagDuplicateStrategy ||
        (Cl.has(r.tag) ? `merge` : null) ||
        (r.key && r.key === a.key ? `merge` : null)) === `merge`
    ) {
      let t = { ...a.props };
      for (let e in r.props)
        t[e] =
          e === `style`
            ? new Map([...(a.props.style || []), ...r.props[e]])
            : e === `class`
              ? new Set([...(a.props.class || []), ...r.props[e]])
              : r.props[e];
      e.tagMap.set(i, { ...r, props: t });
    } else
      r._p >> 10 == a._p >> 10 && r.tag === `meta` && Hl(i)
        ? (e.tagMap.set(
            i,
            Object.assign([...(Array.isArray(a) ? a : [a]), r], r),
          ),
          (n = !0))
        : (r._w === a._w ? r._p > a._p : r._w < a._w) && e.tagMap.set(i, r);
  }
  return n;
}
function nu(e, t, n = !1) {
  let r = e.tagMap.get(`title`),
    i = e.tagMap.get(`titleTemplate`);
  if (((t._title = r?.textContent), (t._titleSafe = r?._safe), !i)) return;
  let a = i.textContent;
  if (((t._titleTemplate = a), !a)) return;
  let o = typeof a == `function` ? a(r?.textContent) : a;
  (typeof o == `string` &&
    !t.plugins.has(`template-params`) &&
    (o = o.replace(`%s`, r?.textContent || ``)),
    r
      ? o === null
        ? e.tagMap.delete(`title`)
        : e.tagMap.set(`title`, { ...r, textContent: o })
      : e.tagMap.set(`titleTemplate`, { ...i, tag: `title`, textContent: o }));
}
function ru(e, t = !1) {
  let n = 0;
  for (let r of e) {
    let { innerHTML: i, tag: a, props: o } = r;
    if (
      bl.has(a) &&
      (!Yl(o) || Tl(i) || Tl(r.textContent)) &&
      (a !== `meta` || Tl(o.content) || o[`http-equiv`] || o.charset)
    ) {
      if (a === `script` && (i || r.textContent)) {
        let e = El(String(o.type)),
          n = (t) =>
            e
              ? (typeof t == `string` ? t : JSON.stringify(t)).replace(
                  Gl,
                  `\\u003C`,
                )
              : typeof t == `string`
                ? t.replace(Kl, `<\\/script`)
                : t;
        ((r = { ...r }),
          i && (r.innerHTML = n(i)),
          r.textContent && (r.textContent = n(r.textContent)),
          (r._d || !t) && (r._d = Ul(r)));
      }
      e[n++] = r;
    }
  }
  return ((e.length = n), e);
}
function iu(e, t, n = !1) {
  let r = t?.tagWeight ?? e.resolvedOptions._tagWeight ?? Jl,
    i = { tagMap: new Map(), tags: [] },
    a = e.hooks?._hooks || {};
  Zl(e, a);
  for (let t of e.entries.values())
    t._pending !== void 0 &&
      ((t.input = t._pending),
      delete t._pending,
      delete t._tags,
      delete t._precomputedTags);
  let o;
  (e._h &&
    ((o = [...e.entries.values()]),
    gl(e, `entries:resolve`, { entries: o, ...i })),
    Zl(e, a));
  let s = e.ssr && !e._stream && !e._r && Ql(a);
  s && ((e._r = !0), i.tags.length && $l(i.tags));
  for (let t of o || e.entries.values()) {
    let n = t._tags,
      o = !1;
    if (!n && ((n = e.resolvedOptions._precomputed?.(t, r, a)), !n)) {
      if (
        ((n = zl(t.input, e.resolvedOptions.propResolvers || [])),
        t.options && !Yl(t.options))
      )
        for (let e of n) Object.assign(e, t.options);
      if (a[`entries:normalize`]?.length) {
        let r = { tags: n, entry: t };
        (gl(e, `entries:normalize`, r), (n = r.tags));
      }
      let i = e.resolvedOptions._contentKey;
      for (let e = 0; e < n.length; e++) {
        let a = n[e];
        ((a._w = r(a)),
          (a._p = (t._i << 10) + e),
          (a._d = Ul(a, !!i)),
          !a._d && !(i && (a.textContent || a.innerHTML)) && (a._h = Wl(a)));
      }
      s ? (o = !0) : (t._tags = n);
    }
    let c = i.tags.length;
    (i.tags.push(...n), s && !o && $l(i.tags, c));
  }
  !s && Ql(a) && $l(i.tags);
  let c = tu(i, e.resolvedOptions._contentKey?.());
  return (
    nu(i, e, !1),
    eu(i, c),
    gl(e, `tags:beforeResolve`, i),
    gl(e, `tags:resolve`, i),
    gl(e, `tags:afterResolve`, i),
    ru(i.tags, e.ssr)
  );
}
function au(e = {}) {
  return (t) => lu(t, e);
}
function ou(e) {
  for (let t of e.entries.values()) if (t._pending !== void 0) return !0;
  return !1;
}
function su(e) {
  for (let t in e) (e[t](), delete e[t]);
}
function cu(e, t) {
  let n = {
    _d: t,
    _t: t.title,
    _e: new Map([
      [`htmlAttrs`, t.documentElement],
      [`bodyAttrs`, t.body],
    ]),
    _p: {},
    _s: {},
    _l: new Map(),
  };
  for (let t of e.entries.values())
    for (let e of [`bodyAttrs`, `htmlAttrs`]) {
      let r = t._o?.[e]?.class;
      if (typeof r == `string`) {
        let t = n._e.get(e);
        for (let i of r.split(Nl))
          i && (n._p[`${e}:attr:class:${i}`] = () => t.classList.remove(i));
      }
    }
  return n;
}
function lu(e, t = {}, n) {
  let r = t.document || e.resolvedOptions.document,
    i = e._dom;
  if (!r || e._du || (i && i._d === r && !e.dirty && !ou(e))) return !1;
  let a = r.defaultView;
  e._du = !0;
  try {
    let n = function (e, t, n) {
        ((d._s[e] = (n && f[e]) || t), delete f[e]);
      },
      o = function (e, t, r, i, a, o) {
        let s = `${e}:event:${t}`,
          c = d._l.get(s);
        if (c && c[0] === o && c[1] === i) {
          n(s, c[2], !0);
          return;
        }
        c?.[2]();
        let l = `data-${t}`,
          u = (e) => i.call(a, e),
          f = () => {
            (o.removeEventListener(r, u),
              a.getAttribute(l) === `` && a.removeAttribute(l),
              d._l.get(s)?.[2] === f && d._l.delete(s));
          };
        (o.addEventListener(r, u),
          d._l.set(s, [o, i, f]),
          a.setAttribute(l, ``),
          n(s, f));
      },
      s = function (e, t, r, i, a) {
        a != null &&
          a !== `` &&
          (a !== t[r] && (t[r] = a),
          n(`${e}:${i}`, () => {
            t[r] === a && (t[r] = ``);
          }));
      },
      c = function ({ id: e, $el: t, tag: r }) {
        (d._e.set(e, t),
          r.tag.endsWith(`Attrs`) ||
            (s(e, t, `textContent`, `text`, r.textContent),
            s(e, t, `innerHTML`, `html`, r.innerHTML),
            n(
              `${e}:el`,
              () => {
                (t.remove(), d._e.delete(e));
              },
              !0,
            )));
        for (let i in r.props) {
          let s = r.props[i];
          if (i.startsWith(`on`) && typeof s == `function`) {
            let n = i.slice(2);
            (t.dataset?.[`${i}fired`] && s.call(t, new (a?.Event || Event)(n)),
              o(e, i, n, s, t, r.tag === `bodyAttrs` && a ? a : t));
            continue;
          }
          let c = `${e}:attr:${i}`;
          if (i === `class` && s)
            for (let e of s)
              (n(`${c}:${e}`, () => t.classList.remove(e), !0),
                t.classList.contains(e) || t.classList.add(e));
          else if (i === `style` && s)
            for (let [e, r] of s)
              (n(`${c}:${e}`, () => t.style.removeProperty(e), !0),
                t.style.setProperty(e, r));
          else if (s !== !1 && s !== null) {
            {
              let e = s === !0 ? `` : String(s);
              t.getAttribute(i) !== e && t.setAttribute(i, e);
            }
            n(c, () => t.removeAttribute(i), !0);
          }
        }
      },
      l = { shouldRender: !0, tags: [] };
    if ((gl(e, `dom:beforeRender`, l), !l.shouldRender)) return !1;
    let u = i;
    (u &&
      u._d !== r &&
      (su(u._s), su(u._p), u._e.clear(), u._l.clear(), (u = void 0)),
      u && ((u._p = u._s), (u._s = {})));
    let d = u || cu(e, r),
      f = d._p,
      p = [],
      m = {};
    e.dirty = !1;
    let h = iu(e, t, !1),
      g = [],
      _ = {};
    for (let e of h) {
      let t = _[e._d] || 0,
        i = (t ? `${e._d}:${t}` : e._d) || e._h,
        a = { tag: e, id: i, shouldRender: !0 };
      (e.tag === `meta` && e._d && Hl(e._d) && (_[e._d] = t + 1),
        g.push(a),
        e.tag === `title`
          ? ((r.title = e.textContent), n(`title:`, () => (r.title = d._t), !0))
          : ((a.$el = d._e.get(i)), a.$el ? c(a) : yl.has(e.tag) && p.push(a)));
    }
    if (p.length) {
      let e = p.some(({ id: e }) => e?.includes(`:content:`)),
        t = new Set();
      for (let [e, n] of d._e) {
        let r = `${e}:el`;
        d._s[r] === void 0 && f[r] === void 0 && !n.isConnected
          ? d._e.delete(e)
          : t.add(n);
      }
      for (let n of [...r.body.children, ...r.head.children]) {
        if (t.has(n)) continue;
        let r = n.tagName,
          i = r.toLowerCase();
        if (!yl.has(i)) continue;
        let a = {};
        for (let e of n.getAttributeNames()) a[e] = n.getAttribute(e);
        let o =
            r === `LINK` &&
            n.localName === `link` &&
            a.rel &&
            a.href &&
            a.hreflang !== `` &&
            a.charset !== `` &&
            a.id !== ``,
          s = { tag: i, props: o ? a : {} };
        (o || Fl(s, a), (s.key = a[`data-hid`] || void 0));
        let c = Ul(s);
        if (!c) {
          if (
            (a.innerHTML === void 0 && (s.innerHTML = n.innerHTML),
            (c = Ul(s)),
            c && !e)
          )
            continue;
          c ||= Wl(s);
        }
        let l = c,
          u = 1;
        for (; d._e.has(l); ) l = `${c}:${u++}`;
        d._e.set(l, n);
      }
    }
    for (let e of p) {
      let t = d._e.get(e.id);
      ((e.$el = t || r.createElement(e.tag.tag)),
        c(e),
        t ||
          (m[e.tag.tagPosition || `head`] ??=
            r.createDocumentFragment()).appendChild(e.$el));
    }
    (m.head && r.head.appendChild(m.head),
      m.bodyOpen && r.body.insertBefore(m.bodyOpen, r.body.firstChild),
      m.bodyClose && r.body.appendChild(m.bodyClose),
      su(f),
      (e._dom = d),
      gl(e, `dom:rendered`, { renders: g }));
  } catch (t) {
    throw ((e.dirty = !0), t);
  } finally {
    e._du = !1;
  }
  return ((e.dirty || ou(e)) && lu(e, t), !0);
}
var uu = (e) =>
  typeof e.tagPriority == `number`
    ? e.tagPriority
    : 100 + (wl[e.tagPriority] || 0);
function du(e = {}) {
  e.document = e.document || (typeof window < `u` ? document : void 0);
  let t = hl(
    il(e.render || au({ document: e.document }), {
      document: e.document,
      propResolvers: e.propResolvers,
      _tagWeight: uu,
      init: [],
    }),
    ml(e.hooks),
  );
  return (
    e.plugins?.forEach((e) => t.use(e)),
    e.init?.forEach((e) => e && t.push(e)),
    t
  );
}
var fu = `usehead`;
function pu() {
  let e = $n() && Qn(`usehead`);
  if (e) return e;
  throw Error(
    `useHead() was called without provide context, ensure you call it through the setup() function.`,
  );
}
function mu(e, t) {
  ((e.config.globalProperties.$unhead = e.config.globalProperties.$head = t),
    e.provide(fu, t));
}
function hu(e) {
  return (t) => mu(t, e);
}
var gu = (e, t) => I(t);
function _u(e, t = {}) {
  let n = t.head || pu();
  if (n.ssr) return n.push(e || {}, t);
  let r = ke();
  if (r && !r.active) return { patch() {}, dispose() {}, _i: -1 };
  let i = F(!1);
  if (t.onRendered && r) {
    let e = t.onRendered;
    t = { ...t, onRendered: (t) => r.run(() => e(t)) };
  }
  let a;
  return (
    nr(() => {
      let r = i.value ? {} : kl(e, gu);
      a ? a.patch(r) : (a = n.push(r, t));
    }),
    $a()
      ? (Yr(() => {
          a.dispose();
        }),
        Br(() => {
          i.value = !0;
        }),
        zr(() => {
          i.value = !1;
        }))
      : r && Ae(() => a.dispose()),
    a
  );
}
function vu(e = {}) {
  let t = au(),
    n,
    r = 0;
  return (
    (n = du({
      render: () => {
        let e = ++r;
        setTimeout(() => {
          e === r && t(n);
        }, 0);
      },
      ...e,
    })),
    (n.install = hu(n)),
    n
  );
}
var yu = {
    install(e) {
      if (e._context.provides.usehead) return;
      let t = vu();
      e.use(t);
    },
  },
  bu = {
    install(e, t) {
      t?.router &&
        typeof t.router == `function` &&
        e.provide(`nuxtui:router`, t.router);
    },
  },
  xu = {
    inherit: `inherit`,
    current: `currentcolor`,
    transparent: `transparent`,
    black: `#000`,
    white: `#fff`,
    slate: {
      50: `oklch(98.4% 0.003 247.858)`,
      100: `oklch(96.8% 0.007 247.896)`,
      200: `oklch(92.9% 0.013 255.508)`,
      300: `oklch(86.9% 0.022 252.894)`,
      400: `oklch(70.4% 0.04 256.788)`,
      500: `oklch(55.4% 0.046 257.417)`,
      600: `oklch(44.6% 0.043 257.281)`,
      700: `oklch(37.2% 0.044 257.287)`,
      800: `oklch(27.9% 0.041 260.031)`,
      900: `oklch(20.8% 0.042 265.755)`,
      950: `oklch(12.9% 0.042 264.695)`,
    },
    gray: {
      50: `oklch(98.5% 0.002 247.839)`,
      100: `oklch(96.7% 0.003 264.542)`,
      200: `oklch(92.8% 0.006 264.531)`,
      300: `oklch(87.2% 0.01 258.338)`,
      400: `oklch(70.7% 0.022 261.325)`,
      500: `oklch(55.1% 0.027 264.364)`,
      600: `oklch(44.6% 0.03 256.802)`,
      700: `oklch(37.3% 0.034 259.733)`,
      800: `oklch(27.8% 0.033 256.848)`,
      900: `oklch(21% 0.034 264.665)`,
      950: `oklch(13% 0.028 261.692)`,
    },
    zinc: {
      50: `oklch(98.5% 0 none)`,
      100: `oklch(96.7% 0.001 286.375)`,
      200: `oklch(92% 0.004 286.32)`,
      300: `oklch(87.1% 0.006 286.286)`,
      400: `oklch(70.5% 0.015 286.067)`,
      500: `oklch(55.2% 0.016 285.938)`,
      600: `oklch(44.2% 0.017 285.786)`,
      700: `oklch(37% 0.013 285.805)`,
      800: `oklch(27.4% 0.006 286.033)`,
      900: `oklch(21% 0.006 285.885)`,
      950: `oklch(14.1% 0.005 285.823)`,
    },
    neutral: {
      50: `oklch(98.5% 0 none)`,
      100: `oklch(97% 0 none)`,
      200: `oklch(92.2% 0 none)`,
      300: `oklch(87% 0 none)`,
      400: `oklch(70.8% 0 none)`,
      500: `oklch(55.6% 0 none)`,
      600: `oklch(43.9% 0 none)`,
      700: `oklch(37.1% 0 none)`,
      800: `oklch(26.9% 0 none)`,
      900: `oklch(20.5% 0 none)`,
      950: `oklch(14.5% 0 none)`,
    },
    stone: {
      50: `oklch(98.5% 0.001 106.423)`,
      100: `oklch(97% 0.001 106.424)`,
      200: `oklch(92.3% 0.003 48.717)`,
      300: `oklch(86.9% 0.005 56.366)`,
      400: `oklch(70.9% 0.01 56.259)`,
      500: `oklch(55.3% 0.013 58.071)`,
      600: `oklch(44.4% 0.011 73.639)`,
      700: `oklch(37.4% 0.01 67.558)`,
      800: `oklch(26.8% 0.007 34.298)`,
      900: `oklch(21.6% 0.006 56.043)`,
      950: `oklch(14.7% 0.004 49.25)`,
    },
    mauve: {
      50: `oklch(98.5% 0 none)`,
      100: `oklch(96% 0.003 325.6)`,
      200: `oklch(92.2% 0.005 325.62)`,
      300: `oklch(86.5% 0.012 325.68)`,
      400: `oklch(71.1% 0.019 323.02)`,
      500: `oklch(54.2% 0.034 322.5)`,
      600: `oklch(43.5% 0.029 321.78)`,
      700: `oklch(36.4% 0.029 323.89)`,
      800: `oklch(26.3% 0.024 320.12)`,
      900: `oklch(21.2% 0.019 322.12)`,
      950: `oklch(14.5% 0.008 326)`,
    },
    olive: {
      50: `oklch(98.8% 0.003 106.5)`,
      100: `oklch(96.6% 0.005 106.5)`,
      200: `oklch(93% 0.007 106.5)`,
      300: `oklch(88% 0.011 106.6)`,
      400: `oklch(73.7% 0.021 106.9)`,
      500: `oklch(58% 0.031 107.3)`,
      600: `oklch(46.6% 0.025 107.3)`,
      700: `oklch(39.4% 0.023 107.4)`,
      800: `oklch(28.6% 0.016 107.4)`,
      900: `oklch(22.8% 0.013 107.4)`,
      950: `oklch(15.3% 0.006 107.1)`,
    },
    mist: {
      50: `oklch(98.7% 0.002 197.1)`,
      100: `oklch(96.3% 0.002 197.1)`,
      200: `oklch(92.5% 0.005 214.3)`,
      300: `oklch(87.2% 0.007 219.6)`,
      400: `oklch(72.3% 0.014 214.4)`,
      500: `oklch(56% 0.021 213.5)`,
      600: `oklch(45% 0.017 213.2)`,
      700: `oklch(37.8% 0.015 216)`,
      800: `oklch(27.5% 0.011 216.9)`,
      900: `oklch(21.8% 0.008 223.9)`,
      950: `oklch(14.8% 0.004 228.8)`,
    },
    taupe: {
      50: `oklch(98.6% 0.002 67.8)`,
      100: `oklch(96% 0.002 17.2)`,
      200: `oklch(92.2% 0.005 34.3)`,
      300: `oklch(86.8% 0.007 39.5)`,
      400: `oklch(71.4% 0.014 41.2)`,
      500: `oklch(54.7% 0.021 43.1)`,
      600: `oklch(43.8% 0.017 39.3)`,
      700: `oklch(36.7% 0.016 35.7)`,
      800: `oklch(26.8% 0.011 36.5)`,
      900: `oklch(21.4% 0.009 43.1)`,
      950: `oklch(14.7% 0.004 49.3)`,
    },
    red: {
      50: `oklch(97.1% 0.013 17.38)`,
      100: `oklch(93.6% 0.032 17.717)`,
      200: `oklch(88.5% 0.062 18.334)`,
      300: `oklch(80.8% 0.114 19.571)`,
      400: `oklch(70.4% 0.191 22.216)`,
      500: `oklch(63.7% 0.237 25.331)`,
      600: `oklch(57.7% 0.245 27.325)`,
      700: `oklch(50.5% 0.213 27.518)`,
      800: `oklch(44.4% 0.177 26.899)`,
      900: `oklch(39.6% 0.141 25.723)`,
      950: `oklch(25.8% 0.092 26.042)`,
    },
    orange: {
      50: `oklch(98% 0.016 73.684)`,
      100: `oklch(95.4% 0.038 75.164)`,
      200: `oklch(90.1% 0.076 70.697)`,
      300: `oklch(83.7% 0.128 66.29)`,
      400: `oklch(75% 0.183 55.934)`,
      500: `oklch(70.5% 0.213 47.604)`,
      600: `oklch(64.6% 0.222 41.116)`,
      700: `oklch(55.3% 0.195 38.402)`,
      800: `oklch(47% 0.157 37.304)`,
      900: `oklch(40.8% 0.123 38.172)`,
      950: `oklch(26.6% 0.079 36.259)`,
    },
    amber: {
      50: `oklch(98.7% 0.022 95.277)`,
      100: `oklch(96.2% 0.059 95.617)`,
      200: `oklch(92.4% 0.12 95.746)`,
      300: `oklch(87.9% 0.169 91.605)`,
      400: `oklch(82.8% 0.189 84.429)`,
      500: `oklch(76.9% 0.188 70.08)`,
      600: `oklch(66.6% 0.179 58.318)`,
      700: `oklch(55.5% 0.163 48.998)`,
      800: `oklch(47.3% 0.137 46.201)`,
      900: `oklch(41.4% 0.112 45.904)`,
      950: `oklch(27.9% 0.077 45.635)`,
    },
    yellow: {
      50: `oklch(98.7% 0.026 102.212)`,
      100: `oklch(97.3% 0.071 103.193)`,
      200: `oklch(94.5% 0.129 101.54)`,
      300: `oklch(90.5% 0.182 98.111)`,
      400: `oklch(85.2% 0.199 91.936)`,
      500: `oklch(79.5% 0.184 86.047)`,
      600: `oklch(68.1% 0.162 75.834)`,
      700: `oklch(55.4% 0.135 66.442)`,
      800: `oklch(47.6% 0.114 61.907)`,
      900: `oklch(42.1% 0.095 57.708)`,
      950: `oklch(28.6% 0.066 53.813)`,
    },
    lime: {
      50: `oklch(98.6% 0.031 120.757)`,
      100: `oklch(96.7% 0.067 122.328)`,
      200: `oklch(93.8% 0.127 124.321)`,
      300: `oklch(89.7% 0.196 126.665)`,
      400: `oklch(84.1% 0.238 128.85)`,
      500: `oklch(76.8% 0.233 130.85)`,
      600: `oklch(64.8% 0.2 131.684)`,
      700: `oklch(53.2% 0.157 131.589)`,
      800: `oklch(45.3% 0.124 130.933)`,
      900: `oklch(40.5% 0.101 131.063)`,
      950: `oklch(27.4% 0.072 132.109)`,
    },
    green: {
      50: `oklch(98.2% 0.018 155.826)`,
      100: `oklch(96.2% 0.044 156.743)`,
      200: `oklch(92.5% 0.084 155.995)`,
      300: `oklch(87.1% 0.15 154.449)`,
      400: `oklch(79.2% 0.209 151.711)`,
      500: `oklch(72.3% 0.219 149.579)`,
      600: `oklch(62.7% 0.194 149.214)`,
      700: `oklch(52.7% 0.154 150.069)`,
      800: `oklch(44.8% 0.119 151.328)`,
      900: `oklch(39.3% 0.095 152.535)`,
      950: `oklch(26.6% 0.065 152.934)`,
    },
    emerald: {
      50: `oklch(97.9% 0.021 166.113)`,
      100: `oklch(95% 0.052 163.051)`,
      200: `oklch(90.5% 0.093 164.15)`,
      300: `oklch(84.5% 0.143 164.978)`,
      400: `oklch(76.5% 0.177 163.223)`,
      500: `oklch(69.6% 0.17 162.48)`,
      600: `oklch(59.6% 0.145 163.225)`,
      700: `oklch(50.8% 0.118 165.612)`,
      800: `oklch(43.2% 0.095 166.913)`,
      900: `oklch(37.8% 0.077 168.94)`,
      950: `oklch(26.2% 0.051 172.552)`,
    },
    teal: {
      50: `oklch(98.4% 0.014 180.72)`,
      100: `oklch(95.3% 0.051 180.801)`,
      200: `oklch(91% 0.096 180.426)`,
      300: `oklch(85.5% 0.138 181.071)`,
      400: `oklch(77.7% 0.152 181.912)`,
      500: `oklch(70.4% 0.14 182.503)`,
      600: `oklch(60% 0.118 184.704)`,
      700: `oklch(51.1% 0.096 186.391)`,
      800: `oklch(43.7% 0.078 188.216)`,
      900: `oklch(38.6% 0.063 188.416)`,
      950: `oklch(27.7% 0.046 192.524)`,
    },
    cyan: {
      50: `oklch(98.4% 0.019 200.873)`,
      100: `oklch(95.6% 0.045 203.388)`,
      200: `oklch(91.7% 0.08 205.041)`,
      300: `oklch(86.5% 0.127 207.078)`,
      400: `oklch(78.9% 0.154 211.53)`,
      500: `oklch(71.5% 0.143 215.221)`,
      600: `oklch(60.9% 0.126 221.723)`,
      700: `oklch(52% 0.105 223.128)`,
      800: `oklch(45% 0.085 224.283)`,
      900: `oklch(39.8% 0.07 227.392)`,
      950: `oklch(30.2% 0.056 229.695)`,
    },
    sky: {
      50: `oklch(97.7% 0.013 236.62)`,
      100: `oklch(95.1% 0.026 236.824)`,
      200: `oklch(90.1% 0.058 230.902)`,
      300: `oklch(82.8% 0.111 230.318)`,
      400: `oklch(74.6% 0.16 232.661)`,
      500: `oklch(68.5% 0.169 237.323)`,
      600: `oklch(58.8% 0.158 241.966)`,
      700: `oklch(50% 0.134 242.749)`,
      800: `oklch(44.3% 0.11 240.79)`,
      900: `oklch(39.1% 0.09 240.876)`,
      950: `oklch(29.3% 0.066 243.157)`,
    },
    blue: {
      50: `oklch(97% 0.014 254.604)`,
      100: `oklch(93.2% 0.032 255.585)`,
      200: `oklch(88.2% 0.059 254.128)`,
      300: `oklch(80.9% 0.105 251.813)`,
      400: `oklch(70.7% 0.165 254.624)`,
      500: `oklch(62.3% 0.214 259.815)`,
      600: `oklch(54.6% 0.245 262.881)`,
      700: `oklch(48.8% 0.243 264.376)`,
      800: `oklch(42.4% 0.199 265.638)`,
      900: `oklch(37.9% 0.146 265.522)`,
      950: `oklch(28.2% 0.091 267.935)`,
    },
    indigo: {
      50: `oklch(96.2% 0.018 272.314)`,
      100: `oklch(93% 0.034 272.788)`,
      200: `oklch(87% 0.065 274.039)`,
      300: `oklch(78.5% 0.115 274.713)`,
      400: `oklch(67.3% 0.182 276.935)`,
      500: `oklch(58.5% 0.233 277.117)`,
      600: `oklch(51.1% 0.262 276.966)`,
      700: `oklch(45.7% 0.24 277.023)`,
      800: `oklch(39.8% 0.195 277.366)`,
      900: `oklch(35.9% 0.144 278.697)`,
      950: `oklch(25.7% 0.09 281.288)`,
    },
    violet: {
      50: `oklch(96.9% 0.016 293.756)`,
      100: `oklch(94.3% 0.029 294.588)`,
      200: `oklch(89.4% 0.057 293.283)`,
      300: `oklch(81.1% 0.111 293.571)`,
      400: `oklch(70.2% 0.183 293.541)`,
      500: `oklch(60.6% 0.25 292.717)`,
      600: `oklch(54.1% 0.281 293.009)`,
      700: `oklch(49.1% 0.27 292.581)`,
      800: `oklch(43.2% 0.232 292.759)`,
      900: `oklch(38% 0.189 293.745)`,
      950: `oklch(28.3% 0.141 291.089)`,
    },
    purple: {
      50: `oklch(97.7% 0.014 308.299)`,
      100: `oklch(94.6% 0.033 307.174)`,
      200: `oklch(90.2% 0.063 306.703)`,
      300: `oklch(82.7% 0.119 306.383)`,
      400: `oklch(71.4% 0.203 305.504)`,
      500: `oklch(62.7% 0.265 303.9)`,
      600: `oklch(55.8% 0.288 302.321)`,
      700: `oklch(49.6% 0.265 301.924)`,
      800: `oklch(43.8% 0.218 303.724)`,
      900: `oklch(38.1% 0.176 304.987)`,
      950: `oklch(29.1% 0.149 302.717)`,
    },
    fuchsia: {
      50: `oklch(97.7% 0.017 320.058)`,
      100: `oklch(95.2% 0.037 318.852)`,
      200: `oklch(90.3% 0.076 319.62)`,
      300: `oklch(83.3% 0.145 321.434)`,
      400: `oklch(74% 0.238 322.16)`,
      500: `oklch(66.7% 0.295 322.15)`,
      600: `oklch(59.1% 0.293 322.896)`,
      700: `oklch(51.8% 0.253 323.949)`,
      800: `oklch(45.2% 0.211 324.591)`,
      900: `oklch(40.1% 0.17 325.612)`,
      950: `oklch(29.3% 0.136 325.661)`,
    },
    pink: {
      50: `oklch(97.1% 0.014 343.198)`,
      100: `oklch(94.8% 0.028 342.258)`,
      200: `oklch(89.9% 0.061 343.231)`,
      300: `oklch(82.3% 0.12 346.018)`,
      400: `oklch(71.8% 0.202 349.761)`,
      500: `oklch(65.6% 0.241 354.308)`,
      600: `oklch(59.2% 0.249 0.584)`,
      700: `oklch(52.5% 0.223 3.958)`,
      800: `oklch(45.9% 0.187 3.815)`,
      900: `oklch(40.8% 0.153 2.432)`,
      950: `oklch(28.4% 0.109 3.907)`,
    },
    rose: {
      50: `oklch(96.9% 0.015 12.422)`,
      100: `oklch(94.1% 0.03 12.58)`,
      200: `oklch(89.2% 0.058 10.001)`,
      300: `oklch(81% 0.117 11.638)`,
      400: `oklch(71.2% 0.194 13.428)`,
      500: `oklch(64.5% 0.246 16.439)`,
      600: `oklch(58.6% 0.253 17.585)`,
      700: `oklch(51.4% 0.222 16.935)`,
      800: `oklch(45.5% 0.188 13.697)`,
      900: `oklch(41% 0.159 10.272)`,
      950: `oklch(27.1% 0.105 12.094)`,
    },
  },
  Su = () => Promise.resolve(xu);
function Cu(e, t) {
  return ke() ? (Ae(e, t), !0) : !1;
}
function wu() {
  let e = new Set(),
    t = (t) => {
      e.delete(t);
    };
  return {
    on: (n) => {
      e.add(n);
      let r = () => t(n);
      return (Cu(r), { off: r });
    },
    off: t,
    trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
    clear: () => {
      e.clear();
    },
  };
}
var Tu = new WeakMap(),
  Eu = (...e) => {
    let t = e[0],
      n = $a()?.proxy ?? ke();
    if (n == null && !$n()) throw Error(`injectLocal must be called in setup`);
    return n && Tu.has(n) && t in Tu.get(n) ? Tu.get(n)[t] : Qn(...e);
  },
  Du = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var Ou = (e) => e !== void 0,
  ku = Object.prototype.toString,
  Au = (e) => ku.call(e) === `[object Object]`,
  ju = () => {},
  Mu = (e, t) => Object.hasOwn(e, t);
function Nu(...e) {
  if (e.length !== 1) return hn(...e);
  let t = e[0];
  return typeof t == `function` ? Kt(dn(() => ({ get: t, set: ju }))) : F(t);
}
function Pu(e, t) {
  function n(...n) {
    return new Promise((r, i) => {
      Promise.resolve(
        e(() => t.apply(this, n), { fn: t, thisArg: this, args: n }),
      )
        .then(r)
        .catch(i);
    });
  }
  return (
    `cancel` in e &&
      Object.assign(n, {
        cancel: e.cancel,
        flush: e.flush,
        isPending: e.isPending,
      }),
    n
  );
}
var Fu = (e) => e();
function Iu(e, t = {}) {
  let n,
    r,
    i = ju,
    a = ju,
    o = rn(!1),
    s = (e) => {
      (clearTimeout(e), i(), (i = ju));
    },
    c;
  return Object.assign(
    (l) => {
      let u = L(e),
        d = L(t.maxWait);
      return (
        n && s(n),
        u <= 0 || (d !== void 0 && d <= 0)
          ? ((r &&= (s(r), void 0)), (o.value = !1), Promise.resolve(l()))
          : ((o.value = !0),
            new Promise((e, f) => {
              ((i = t.rejectOnCancel ? f : e),
                (a = e),
                (c = l),
                d &&
                  !r &&
                  (r = setTimeout(() => {
                    (n && s(n), (r = void 0), (o.value = !1), e(c()));
                  }, d)),
                (n = setTimeout(() => {
                  (r && s(r), (r = void 0), (o.value = !1), e(l()));
                }, u)));
            }))
      );
    },
    {
      cancel: () => {
        ((n &&= (s(n), void 0)),
          (r &&= (s(r), void 0)),
          (o.value = !1),
          (a = ju));
      },
      flush: () => {
        if (o.value) {
          ((n &&= (clearTimeout(n), void 0)),
            (r &&= (clearTimeout(r), void 0)),
            (o.value = !1));
          let e = a;
          ((i = ju), (a = ju), e(c()));
        }
      },
      isPending: qt(o),
    },
  );
}
function Lu(e = Fu, t = {}) {
  let { initialState: n = `active` } = t,
    r = Nu(n === `active`);
  function i() {
    r.value = !1;
  }
  function a() {
    r.value = !0;
  }
  return {
    isActive: qt(r),
    pause: i,
    resume: a,
    eventFilter: (...t) => {
      r.value && e(...t);
    },
  };
}
function Ru(e) {
  return e.endsWith(`rem`) ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function zu(e) {
  return Array.isArray(e) ? e : [e];
}
function Bu(e) {
  let t = Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}
var Vu = /-(\w)/g,
  Hu = Bu((e) => e.replace(Vu, (e, t) => (t ? t.toUpperCase() : ``)));
function Uu(e) {
  return e || $a();
}
function Wu(e) {
  if (!Du) return e;
  let t = 0,
    n,
    r,
    i = () => {
      (--t, r && t <= 0 && (r.stop(), (n = void 0), (r = void 0)));
    };
  return (...a) => (
    (t += 1),
    r || ((r = Oe(!0)), (n = r.run(() => e(...a)))),
    Cu(i),
    n
  );
}
function Gu(e, t) {
  if (typeof Symbol < `u`) {
    let n = { ...e };
    return (
      Object.defineProperty(n, Symbol.iterator, {
        enumerable: !1,
        value() {
          let e = 0;
          return { next: () => ({ value: t[e++], done: e > t.length }) };
        },
      }),
      n
    );
  }
  return Object.assign([...t], e);
}
function Ku(e, t = 200, n = {}) {
  return Pu(Iu(t, n), e);
}
function qu(e, t, n = {}) {
  let { eventFilter: r = Fu, ...i } = n;
  return z(e, Pu(r, t), i);
}
function Ju(e, t, n = {}) {
  let { eventFilter: r, initialState: i = `active`, ...a } = n,
    {
      eventFilter: o,
      pause: s,
      resume: c,
      isActive: l,
    } = Lu(r, { initialState: i });
  return {
    stop: qu(e, t, { ...a, eventFilter: o }),
    pause: s,
    resume: c,
    isActive: l,
  };
}
function Yu(e, t = !0, n) {
  Uu(n) ? Kr(e, n) : t ? e() : In(e);
}
function Xu(e, t, n) {
  return z(e, t, { ...n, immediate: !0 });
}
function Zu(e = {}) {
  let { inheritAttrs: t = !0, name: n = `ReusableTemplate` } = e,
    r = rn(),
    i = B({
      name: `${n}.define`,
      setup(e, { slots: t }) {
        return () => {
          r.value = t.default;
        };
      },
    }),
    a = B({
      inheritAttrs: t,
      name: `${n}.reuse`,
      props: e.props,
      setup(n, { attrs: i, slots: a }) {
        return () => {
          if (!r.value)
            throw Error(
              `[VueUse] Failed to find the definition of reusable template`,
            );
          let o = r.value?.call(r, {
            ...(e.props == null ? Qu(i) : n),
            $slots: a,
          });
          return t && o?.length === 1 ? o[0] : o;
        };
      },
    });
  return Gu({ define: i, reuse: a }, [i, a]);
}
function Qu(e) {
  let t = {};
  for (let n in e) t[Hu(n)] = e[n];
  return t;
}
var $u = Du ? window : void 0,
  ed = Du ? window.document : void 0;
(Du && window.navigator, Du && window.location);
function td(e) {
  let t = L(e);
  return t?.$el ?? t;
}
function nd(...e) {
  let t = (e, t, n, r) => (
      e.addEventListener(t, n, r),
      () => e.removeEventListener(t, n, r)
    ),
    n = X(() => {
      let t = zu(L(e[0])).filter((e) => e != null);
      return t.every((e) => typeof e != `string`) ? t : void 0;
    });
  return Xu(
    () => [
      n.value?.map((e) => td(e)) ?? [$u].filter((e) => e != null),
      zu(L(n.value ? e[1] : e[0])),
      zu(I(n.value ? e[2] : e[1])),
      L(n.value ? e[3] : e[2]),
    ],
    ([e, n, r, i], a, o) => {
      if (!e?.length || !n?.length || !r?.length) return;
      let s = Au(i) ? { ...i } : i,
        c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
      o(() => {
        c.forEach((e) => e());
      });
    },
    { flush: `post` },
  );
}
function rd() {
  let e = rn(!1),
    t = $a();
  return (
    t &&
      Kr(() => {
        e.value = !0;
      }, t),
    e
  );
}
function id(e) {
  let t = rd();
  return X(() => (t.value, !!e()));
}
var ad = Symbol(`vueuse-ssr-width`);
function od() {
  let e = $n() ? Eu(ad, null) : null;
  return typeof e == `number` ? e : void 0;
}
function sd(e, t = {}) {
  let { window: n = $u, ssrWidth: r = od() } = t,
    i = id(() => n && `matchMedia` in n && typeof n.matchMedia == `function`),
    a = rn(typeof r == `number`),
    o = rn(),
    s = rn(!1);
  return (
    nr(() => {
      if (a.value) {
        a.value = !i.value;
        let t = L(e).split(`,`);
        s.value = t.some((e) => {
          let t = e.includes(`not all`),
            n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
            i = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
            a = !!(n || i);
          return (
            n && a && (a = r >= Ru(n[1])),
            i && a && (a = r <= Ru(i[1])),
            t ? !a : a
          );
        });
      } else
        i.value &&
          ((o.value = n.matchMedia(L(e))), (s.value = o.value.matches));
    }),
    nd(
      o,
      `change`,
      (e) => {
        s.value = e.matches;
      },
      { passive: !0 },
    ),
    X(() => s.value)
  );
}
function cd(e) {
  return JSON.parse(JSON.stringify(e));
}
var ld =
    typeof globalThis < `u`
      ? globalThis
      : typeof window < `u`
        ? window
        : typeof global < `u`
          ? global
          : typeof self < `u`
            ? self
            : {},
  ud = `__vueuse_ssr_handlers__`,
  dd = fd();
function fd() {
  return (ud in ld || (ld[ud] = ld[ud] || {}), ld[ud]);
}
function pd(e, t) {
  return dd[e] || t;
}
function md(e) {
  return sd(`(prefers-color-scheme: dark)`, e);
}
function hd(e) {
  return e == null
    ? `any`
    : e instanceof Set
      ? `set`
      : e instanceof Map
        ? `map`
        : e instanceof Date
          ? `date`
          : typeof e == `boolean`
            ? `boolean`
            : typeof e == `string`
              ? `string`
              : typeof e == `object`
                ? `object`
                : Number.isNaN(e)
                  ? `any`
                  : `number`;
}
var gd = {
    boolean: { read: (e) => e === `true`, write: (e) => String(e) },
    object: { read: (e) => JSON.parse(e), write: (e) => JSON.stringify(e) },
    number: { read: (e) => Number.parseFloat(e), write: (e) => String(e) },
    any: { read: (e) => e, write: (e) => String(e) },
    string: { read: (e) => e, write: (e) => String(e) },
    map: {
      read: (e) => new Map(JSON.parse(e)),
      write: (e) => JSON.stringify(Array.from(e.entries())),
    },
    set: {
      read: (e) => new Set(JSON.parse(e)),
      write: (e) => JSON.stringify(Array.from(e)),
    },
    date: { read: (e) => new Date(e), write: (e) => e.toISOString() },
  },
  _d = `vueuse-storage`;
function vd(e, t, n, r = {}) {
  let {
      flush: i = `pre`,
      deep: a = !0,
      listenToStorageChanges: o = !0,
      writeDefaults: s = !0,
      mergeDefaults: c = !1,
      shallow: l,
      window: u = $u,
      eventFilter: d,
      onError: f = (e) => {
        console.error(e);
      },
      initOnMounted: p,
    } = r,
    m = (l ? rn : F)(typeof t == `function` ? t() : t),
    h = X(() => L(e));
  if (!n)
    try {
      n = pd(`getDefaultStorage`, () => $u?.localStorage)();
    } catch (e) {
      f(e);
    }
  if (!n) return m;
  let g = L(t),
    _ = hd(g),
    v = r.serializer ?? gd[_],
    { pause: y, resume: b } = Ju(m, (e) => te(e), {
      flush: i,
      deep: a,
      eventFilter: d,
    });
  z(h, () => C(), { flush: i });
  let x = !1;
  (u &&
    o &&
    (n instanceof Storage
      ? nd(
          u,
          `storage`,
          (e) => {
            (!p || x) && C(e);
          },
          { passive: !0 },
        )
      : nd(u, _d, (e) => {
          (!p || x) && ne(e);
        })),
    p
      ? Yu(() => {
          ((x = !0), C());
        })
      : C());
  function ee(e, t) {
    if (u) {
      let r = { key: h.value, oldValue: e, newValue: t, storageArea: n };
      u.dispatchEvent(
        n instanceof Storage
          ? new StorageEvent(`storage`, r)
          : new CustomEvent(_d, { detail: r }),
      );
    }
  }
  function te(e) {
    try {
      let t = n.getItem(h.value);
      if (e == null) (ee(t, null), n.removeItem(h.value));
      else {
        let r = v.write(e);
        t !== r && (n.setItem(h.value, r), ee(t, r));
      }
    } catch (e) {
      f(e);
    }
  }
  function S(e) {
    let t = e ? e.newValue : n.getItem(h.value);
    if (t == null) return (s && g != null && n.setItem(h.value, v.write(g)), g);
    if (!e && c) {
      let e = v.read(t);
      return typeof c == `function`
        ? c(e, g)
        : _ === `object` && !Array.isArray(e)
          ? { ...g, ...e }
          : e;
    }
    return typeof t == `string` ? v.read(t) : t;
  }
  function C(e) {
    if (!(e && e.storageArea !== n)) {
      if (e && e.key == null) m.value = g;
      else if (!(e && e.key !== h.value)) {
        y();
        try {
          let t = v.write(m.value);
          (e === void 0 || e?.newValue !== t) && (m.value = S(e));
        } catch (e) {
          f(e);
        } finally {
          e ? In(b) : b();
        }
      }
    }
  }
  function ne(e) {
    C(e.detail);
  }
  return m;
}
var yd = `*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`;
function bd(e = {}) {
  let {
      selector: t = `html`,
      attribute: n = `class`,
      initialValue: r = `auto`,
      window: i = $u,
      storage: a,
      storageKey: o = `vueuse-color-scheme`,
      listenToStorageChanges: s = !0,
      storageRef: c,
      emitAuto: l,
      disableTransition: u = !0,
    } = e,
    d = { auto: ``, light: `light`, dark: `dark`, ...(e.modes || {}) },
    f = md({ window: i }),
    p = X(() => (f.value ? `dark` : `light`)),
    m =
      c ||
      (o == null
        ? Nu(r)
        : vd(o, r, a, { window: i, listenToStorageChanges: s })),
    h = X(() => (m.value === `auto` ? p.value : m.value)),
    g = pd(`updateHTMLAttrs`, (e, t, n) => {
      let r = typeof e == `string` ? i?.document.querySelector(e) : td(e);
      if (!r) return;
      let a = new Set(),
        o = new Set(),
        s = null;
      if (t === `class`) {
        let e = n.split(/\s/g);
        Object.values(d)
          .flatMap((e) => (e || ``).split(/\s/g))
          .filter(Boolean)
          .forEach((t) => {
            e.includes(t) ? a.add(t) : o.add(t);
          });
      } else s = { key: t, value: n };
      if (a.size === 0 && o.size === 0 && s === null) return;
      let c;
      u &&
        ((c = i.document.createElement(`style`)),
        c.appendChild(document.createTextNode(yd)),
        i.document.head.appendChild(c));
      for (let e of a) r.classList.add(e);
      for (let e of o) r.classList.remove(e);
      (s && r.setAttribute(s.key, s.value),
        u && (i.getComputedStyle(c).opacity, document.head.removeChild(c)));
    });
  function _(e) {
    g(t, n, d[e] ?? e);
  }
  function v(t) {
    e.onChanged ? e.onChanged(t, _) : _(t);
  }
  (z(h, v, { flush: `post`, immediate: !0 }), Yu(() => v(h.value)));
  let y = X({
    get() {
      return l ? m.value : h.value;
    },
    set(e) {
      m.value = e;
    },
  });
  return Object.assign(y, { store: m, system: p, state: h });
}
function xd(e = {}) {
  let { valueDark: t = `dark`, valueLight: n = `` } = e,
    r = bd({
      ...e,
      onChanged: (t, n) => {
        var r;
        e.onChanged
          ? (r = e.onChanged) == null || r.call(e, t === `dark`, n, t)
          : n(t);
      },
      modes: { dark: t, light: n },
    }),
    i = X(() => r.system.value);
  return X({
    get() {
      return r.value === `dark`;
    },
    set(e) {
      let t = e ? `dark` : `light`;
      i.value === t ? (r.value = `auto`) : (r.value = t);
    },
  });
}
function Sd(e, t = {}) {
  let n = rn(!1),
    r = rn(null),
    i = 0,
    a = !0;
  if (Du) {
    let o = typeof t == `function` ? { onDrop: t } : t,
      s = o.multiple ?? !0,
      c = o.preventDefaultForUnhandled ?? !1,
      l = (e) => {
        let t = Array.from(e.dataTransfer?.files ?? []);
        return t.length === 0 ? null : s ? t : [t[0]];
      },
      u = (e) => {
        let t = I(o.dataTypes);
        return typeof t == `function`
          ? t(e)
          : !t?.length ||
              (e.length !== 0 && e.every((e) => t.some((t) => e.includes(t))));
      },
      d = (e) => {
        if (o.checkValidity) return o.checkValidity(e);
        let t = Array.from(e ?? []).map((e) => e.type),
          n = u(t),
          r = s || e.length <= 1;
        return n && r;
      },
      f = () =>
        /^(?:(?!chrome|android).)*safari/i.test(navigator.userAgent) &&
        !(`chrome` in window),
      p = (e, t) => {
        let s = e.dataTransfer?.items;
        if (((a = (s && d(s)) ?? !1), c && e.preventDefault(), !f() && !a)) {
          e.dataTransfer && (e.dataTransfer.dropEffect = `none`);
          return;
        }
        (e.preventDefault(),
          e.dataTransfer && (e.dataTransfer.dropEffect = `copy`));
        let u = l(e);
        switch (t) {
          case `enter`:
            var p;
            ((i += 1),
              (n.value = !0),
              (p = o.onEnter) == null || p.call(o, null, e));
            break;
          case `over`:
            var m;
            (m = o.onOver) == null || m.call(o, null, e);
            break;
          case `leave`:
            var h;
            (--i,
              i === 0 && (n.value = !1),
              (h = o.onLeave) == null || h.call(o, null, e));
            break;
          case `drop`:
            if (((i = 0), (n.value = !1), a)) {
              var g;
              ((r.value = u), (g = o.onDrop) == null || g.call(o, u, e));
            }
        }
      };
    (nd(e, `dragenter`, (e) => p(e, `enter`)),
      nd(e, `dragover`, (e) => p(e, `over`)),
      nd(e, `dragleave`, (e) => p(e, `leave`)),
      nd(e, `drop`, (e) => p(e, `drop`)));
  }
  return { files: r, isOverDropZone: n };
}
var Cd = new Map();
function wd(e) {
  function t(t) {
    let n = Cd.get(e) || new Set();
    (n.add(t), Cd.set(e, n));
    let i = () => r(t);
    return (Cu(i), i);
  }
  function n(e) {
    function n(...t) {
      (r(n), e(...t));
    }
    return t(n);
  }
  function r(t) {
    let n = Cd.get(e);
    n && (n.delete(t), n.size || i());
  }
  function i() {
    Cd.delete(e);
  }
  function a(t, n) {
    var r;
    (r = Cd.get(e)) == null || r.forEach((e) => e(t, n));
  }
  return { on: t, once: n, off: r, emit: a, reset: i };
}
var Td = { multiple: !0, accept: `*`, reset: !1, directory: !1 };
function Ed(e) {
  if (!e) return null;
  if (e instanceof FileList) return e;
  let t = new DataTransfer();
  for (let n of e) t.items.add(n);
  return t.files;
}
function Dd(e = {}) {
  let { document: t = ed } = e,
    n = F(Ed(e.initialFiles)),
    { on: r, trigger: i } = wu(),
    { on: a, trigger: o } = wu(),
    s = X(() => {
      let r = td(e.input) ?? (t ? t.createElement(`input`) : void 0);
      return (
        r &&
          ((r.type = `file`),
          (r.onchange = (e) => {
            let t = e.target;
            ((n.value = t.files), i(n.value));
          }),
          (r.oncancel = () => {
            o();
          })),
        r
      );
    }),
    c = () => {
      ((n.value = null),
        s.value && s.value.value && ((s.value.value = ``), i(null)));
    },
    l = (e) => {
      let t = s.value;
      t &&
        ((t.multiple = L(e.multiple)),
        (t.accept = L(e.accept)),
        (t.webkitdirectory = L(e.directory)),
        Mu(e, `capture`) && (t.capture = L(e.capture)));
    };
  return (
    nr(() => {
      l(e);
    }),
    {
      files: Kt(n),
      open: (t) => {
        let n = s.value;
        if (!n) return;
        let r = { ...Td, ...e, ...t };
        (l(r), L(r.reset) && c(), n.click());
      },
      reset: c,
      onCancel: a,
      onChange: r,
    }
  );
}
function Od(e, t, n, r = {}) {
  var i, a;
  let {
      clone: o = !1,
      passive: s = !1,
      eventName: c,
      deep: l = !1,
      defaultValue: u,
      shouldEmit: d,
    } = r,
    f = $a(),
    p =
      n ||
      f?.emit ||
      (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) ||
      (f == null || (a = f.proxy) == null || (a = a.$emit) == null
        ? void 0
        : a.bind(f?.proxy)),
    m = c;
  ((t ||= `modelValue`), (m ||= `update:${t.toString()}`));
  let h = (e) => (o ? (typeof o == `function` ? o(e) : cd(e)) : e),
    g = () => (Ou(e[t]) ? h(e[t]) : u),
    _ = (e) => {
      d ? d(e) && p(m, e) : p(m, e);
    };
  if (s) {
    let n = F(g()),
      r = !1;
    return (
      z(
        () => e[t],
        (e) => {
          r || ((r = !0), (n.value = h(e)), In(() => (r = !1)));
        },
      ),
      z(
        n,
        (n) => {
          !r && (n !== e[t] || l) && _(n);
        },
        { deep: l },
      ),
      n
    );
  }
  return X({
    get() {
      return g();
    },
    set(e) {
      _(e);
    },
  });
}
var kd = {
    ui: {
      colors: {
        primary: `blue`,
        secondary: `zinc`,
        success: `emerald`,
        info: `cyan`,
        warning: `amber`,
        error: `red`,
        neutral: `slate`,
      },
      icons: {
        arrowDown: `i-lucide-arrow-down`,
        arrowLeft: `i-lucide-arrow-left`,
        arrowRight: `i-lucide-arrow-right`,
        arrowUp: `i-lucide-arrow-up`,
        caution: `i-lucide-circle-alert`,
        check: `i-lucide-check`,
        chevronDoubleLeft: `i-lucide-chevrons-left`,
        chevronDoubleRight: `i-lucide-chevrons-right`,
        chevronDown: `i-lucide-chevron-down`,
        chevronLeft: `i-lucide-chevron-left`,
        chevronRight: `i-lucide-chevron-right`,
        chevronUp: `i-lucide-chevron-up`,
        close: `i-lucide-x`,
        copy: `i-lucide-copy`,
        copyCheck: `i-lucide-copy-check`,
        dark: `i-lucide-moon`,
        drag: `i-lucide-grip-vertical`,
        edit: `i-lucide-pencil`,
        ellipsis: `i-lucide-ellipsis`,
        error: `i-lucide-circle-x`,
        external: `i-lucide-arrow-up-right`,
        eye: `i-lucide-eye`,
        eyeOff: `i-lucide-eye-off`,
        file: `i-lucide-file`,
        folder: `i-lucide-folder`,
        folderOpen: `i-lucide-folder-open`,
        hash: `i-lucide-hash`,
        info: `i-lucide-info`,
        light: `i-lucide-sun`,
        loading: `i-lucide-loader-circle`,
        menu: `i-lucide-menu`,
        minus: `i-lucide-minus`,
        panelClose: `i-lucide-panel-left-close`,
        panelOpen: `i-lucide-panel-left-open`,
        plus: `i-lucide-plus`,
        reload: `i-lucide-rotate-ccw`,
        search: `i-lucide-search`,
        stop: `i-lucide-square`,
        star: `i-lucide-star`,
        success: `i-lucide-circle-check`,
        system: `i-lucide-monitor`,
        tip: `i-lucide-lightbulb`,
        trash: `i-lucide-trash`,
        upload: `i-lucide-upload`,
        warning: `i-lucide-triangle-alert`,
      },
      tv: { twMergeConfig: {} },
      alert: { defaultVariants: { variant: `subtle` } },
      badge: { defaultVariants: { variant: `subtle` } },
      button: { defaultVariants: { variant: `outline` } },
    },
    colorMode: !0,
    icon: {},
  },
  Ad = Wt(kd),
  jd = () => Ad;
function Md(e) {
  if (typeof e != `object` || !e) return !1;
  let t = Object.getPrototypeOf(e);
  return (t !== null &&
    t !== Object.prototype &&
    Object.getPrototypeOf(t) !== null) ||
    Symbol.iterator in e
    ? !1
    : Symbol.toStringTag in e
      ? Object.prototype.toString.call(e) === `[object Module]`
      : !0;
}
function Nd(e, t, n = `.`, r) {
  if (!Md(t)) return Nd(e, {}, n, r);
  let i = { ...t };
  for (let t of Object.keys(e)) {
    if (t === `__proto__` || t === `constructor`) continue;
    let a = e[t];
    a != null &&
      ((r && r(i, t, a, n)) ||
        (i[t] =
          Array.isArray(a) && Array.isArray(i[t])
            ? [...a, ...i[t]]
            : Md(a) && Md(i[t])
              ? Nd(a, i[t], (n ? `${n}.` : ``) + t.toString(), r)
              : a));
  }
  return i;
}
function Pd(e) {
  return (...t) => t.reduce((t, n) => Nd(t, n, ``, e), {});
}
var Fd = Pd();
function Id(e) {
  return Fd(e, { dir: `ltr` });
}
String.fromCharCode;
var Ld = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/,
  Rd = /^[\s\w\0+.-]{2,}:([/\\]{2})?/,
  zd = /^([/\\]\s*){2,}[^/\\]/;
function Bd(e, t = {}) {
  return (
    typeof t == `boolean` && (t = { acceptRelative: t }),
    t.strict ? Ld.test(e) : Rd.test(e) || (t.acceptRelative ? zd.test(e) : !1)
  );
}
function Vd(e, t) {
  let n = { ...e };
  for (let e of t) delete n[e];
  return n;
}
function Hd(e, t, n) {
  let r = typeof t == `string` ? t.split(`.`) : t,
    i = e;
  for (let e of r) {
    if (i == null) return n;
    i = i[e];
  }
  return i === void 0 ? n : i;
}
function Ud(e, t, n) {
  let r = [];
  for (let e of typeof t == `string` ? t.split(`.`) : t) {
    let t = String(e);
    if (t === `__proto__` || t === `constructor` || t === `prototype`) return;
    r.push(t);
  }
  let i = e;
  for (let e = 0; e < r.length; e++) {
    let t = r[e];
    if (e === r.length - 1) {
      i[t] = n;
      return;
    }
    ((i[t] === null ||
      (typeof i[t] != `object` && typeof i[t] != `function`)) &&
      (i[t] = /^(?:0|[1-9]\d*)$/.test(r[e + 1]) ? [] : {}),
      (i = i[t]));
  }
}
function Wd(e) {
  let t = Number.parseFloat(e);
  return Number.isNaN(t) ? e : t;
}
function Gd(e) {
  if (e == null) return !0;
  if (typeof e == `boolean` || typeof e == `number`) return !1;
  if (typeof e == `string`) return e.trim().length === 0;
  if (Array.isArray(e)) return e.length === 0;
  if (e instanceof Map || e instanceof Set) return e.size === 0;
  if (e instanceof Date || e instanceof RegExp || typeof e == `function`)
    return !1;
  if (typeof e == `object`) {
    for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t)) return !1;
    return !0;
  }
  return !1;
}
function Kd(e, t) {
  return !e && !t ? `` : [...(Array.isArray(e) ? e : [e]), t].filter(Boolean);
}
function qd(e) {
  if (!e || typeof e != `object`) return !1;
  let t = e;
  return typeof t.render == `function` ||
    typeof t.ssrRender == `function` ||
    typeof t.setup == `function`
    ? !1
    : (t.__v_isVNode ||
          t.__isTeleport ||
          t.__isSuspense ||
          t.__isKeepAlive ||
          Object.hasOwn(t, `__v_raw`)) &&
        !Object.values(t).some((e) => typeof e == `function`)
      ? !0
      : typeof t.template == `string` ||
        (typeof t.template == `object` && t.template !== null) ||
        qd(t.extends) ||
        (Array.isArray(t.mixins) && t.mixins.some(qd));
}
var Jd = new Set([
  `script`,
  `style`,
  `iframe`,
  `frame`,
  `frameset`,
  `object`,
  `embed`,
  `applet`,
  `base`,
  `link`,
  `meta`,
  `noscript`,
]);
function Yd(e) {
  return typeof e == `string`
    ? !/^[a-z][a-z0-9-]*$/i.test(e) || Jd.has(e.toLowerCase())
    : qd(e);
}
function Xd(e, t) {
  return Yd(e)
    ? t
    : typeof e == `string` ||
        typeof e == `function` ||
        typeof e?.render == `function` ||
        typeof e?.setup == `function` ||
        e?.extends ||
        e?.mixins
      ? { ...t, root: e }
      : Fd(
          Object.fromEntries(Object.entries(e ?? {}).filter(([, e]) => !Yd(e))),
          t,
        );
}
function Zd(e) {
  return (t, n) => Qd(t, n, I(e));
}
function Qd(e, t, n) {
  return Hd(n, `messages.${e}`, e).replace(
    /\{(\w+)\}/g,
    (e, n) => `${t?.[n] ?? `{${n}}`}`,
  );
}
function $d(e) {
  return {
    lang: X(() => I(e).name),
    code: X(() => I(e).code),
    dir: X(() => I(e).dir),
    locale: nn(e) ? e : F(e),
    t: Zd(e),
  };
}
var ef = Id({
    name: `English`,
    code: `en`,
    messages: {
      alert: { close: `Close` },
      authForm: {
        hidePassword: `Hide password`,
        showPassword: `Show password`,
        submit: `Continue`,
      },
      banner: { close: `Close` },
      breadcrumb: { label: `breadcrumb` },
      calendar: {
        label: `Event date`,
        monthPicker: `Month picker`,
        nextMonth: `Next month`,
        nextYear: `Next year`,
        prevMonth: `Previous month`,
        prevYear: `Previous year`,
        yearPicker: `Year picker`,
      },
      carousel: {
        dots: `Choose slide to display`,
        goto: `Go to slide {slide}`,
        next: `Next`,
        prev: `Prev`,
        roledescription: `carousel`,
        slide: `slide`,
      },
      chatAttachment: { uploading: `Uploading`, error: `Upload failed` },
      chatMessages: { autoScroll: `Scroll to bottom` },
      chatPrompt: {
        placeholder: `Type your message here…`,
        queue: `Queued messages`,
        sendNow: `Send now`,
        edit: `Edit`,
        remove: `Remove`,
      },
      chatPromptSubmit: {
        label: `Send prompt`,
        reload: `Retry`,
        stop: `Stop generating`,
      },
      colorMode: {
        dark: `Dark`,
        light: `Light`,
        switchToDark: `Switch to dark mode`,
        switchToLight: `Switch to light mode`,
        system: `System`,
      },
      commandPalette: {
        back: `Back`,
        close: `Close`,
        noData: `No data`,
        noMatch: `No matching data`,
        placeholder: `Type a command or search…`,
        results: `Results`,
      },
      contentSearch: { links: `Links`, search: `Results`, theme: `Theme` },
      contentSearchButton: { label: `Search…` },
      contentToc: { title: `On this page` },
      dropdownMenu: { noMatch: `No matching data`, search: `Search…` },
      dashboardSearch: { theme: `Theme` },
      dashboardSearchButton: { label: `Search…` },
      dashboardSidebarCollapse: {
        collapse: `Collapse sidebar`,
        expand: `Expand sidebar`,
      },
      dashboardSidebarToggle: { close: `Close sidebar`, open: `Open sidebar` },
      drawer: { close: `Close` },
      editorEmojiMenu: { label: `Emojis` },
      editorMentionMenu: { label: `Mentions` },
      editorSuggestionMenu: { label: `Suggestions` },
      error: { clear: `Back to home` },
      fileUpload: { removeFile: `Remove {filename}` },
      header: { close: `Close menu`, open: `Open menu` },
      inputDate: {
        day: `day`,
        dayPeriod: `AM/PM`,
        era: `era`,
        hour: `hour`,
        minute: `minute`,
        month: `month`,
        second: `second`,
        timeZoneName: `timezone`,
        year: `year`,
      },
      inputMenu: {
        create: `Create "{label}"`,
        noData: `No data`,
        noMatch: `No matching data`,
        trigger: `Show options`,
      },
      inputNumber: {
        decrement: `Decrement`,
        increment: `Increment`,
        roledescription: `number field`,
      },
      inputRating: { rate: `Rate {value} out of {length}` },
      inputTime: {
        dayPeriod: `AM/PM`,
        hour: `hour`,
        minute: `minute`,
        second: `second`,
        timeZoneName: `timezone`,
      },
      listbox: {
        noData: `No data`,
        noMatch: `No matching data`,
        search: `Search…`,
      },
      modal: { close: `Close` },
      pagination: {
        first: `First page`,
        last: `Last page`,
        next: `Next page`,
        page: `Page {page}`,
        prev: `Previous page`,
      },
      pinInput: { input: `pin input {index} of {length}` },
      pricingTable: { caption: `Pricing plan comparison` },
      prose: {
        codeCollapse: {
          closeText: `Collapse`,
          label: `{text} {name}`,
          name: `code`,
          openText: `Expand`,
        },
        collapsible: {
          closeText: `Hide`,
          label: `{text} {name}`,
          name: `properties`,
          openText: `Show`,
        },
        pre: { copy: `Copy code to clipboard` },
        prompt: { copy: `Copy prompt`, openIn: `Open in {name}` },
      },
      chatReasoning: {
        thinking: `Thinking…`,
        thought: `Thought`,
        thoughtFor: `Thought for {duration}`,
      },
      sidebar: { close: `Close`, toggle: `Toggle` },
      selectMenu: {
        create: `Create "{label}"`,
        noData: `No data`,
        noMatch: `No matching data`,
        search: `Search…`,
      },
      skeleton: { label: `loading` },
      slideover: { close: `Close` },
      slider: {
        max: `Maximum`,
        min: `Minimum`,
        thumb: `Thumb`,
        value: `Value {index} of {total}`,
      },
      stepper: { label: `progress` },
      table: { noData: `No data` },
      toast: { close: `Close` },
      toaster: { label: `Notification`, viewport: `Notifications ({hotkey})` },
    },
  }),
  tf = Symbol.for(`nuxt-ui.locale-context`),
  nf = Wu((e) => {
    let t = e || hn(Qn(tf, ef));
    return $d(X(() => t.value || ef));
  }),
  rf = {},
  af = (e, t) => {
    if (rf[e]) return rf[e];
    let n = F(t());
    return ((rf[e] = n), n);
  },
  of = fl();
function sf() {
  return {
    isHydrating: !0,
    payload: { serverRendered: !1 },
    hooks: of,
    hook: of.hook,
  };
}
function cf(e) {
  return {
    install(t) {
      t.runWithContext(() => e({ vueApp: t }));
    },
  };
}
var lf = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
function uf(e, t, n) {
  return e && t in e && typeof e[t] == `object` && n in e[t] ? e[t][n] : ``;
}
function df(e, t, n, r) {
  let i = r ? `${r}-` : ``;
  return `${lf.map(
    (r) =>
      `--ui-color-${t}-${r}: var(--${i}color-${n === `neutral` ? `old-neutral` : n}-${r}, ${uf(e, n, r)});`,
  ).join(`
  `)}`;
}
function ff(e, t) {
  return `--ui-${e}: var(--ui-color-${e}-${t});`;
}
function pf(e, t, n) {
  let { neutral: r, ...i } = t;
  return `@layer theme {
  :root, :host {
  ${Object.entries(t).map(([t, r]) => df(e, t, r, n)).join(`
  `)}
  }
  :root, :host, .light {
  ${Object.keys(i).map((e) => ff(e, 500)).join(`
  `)}
  }
  .dark {
  ${Object.keys(i).map((e) => ff(e, 400)).join(`
  `)}
  }
}`;
}
var mf = /(var\(--[^,;]+,) [^;]*\);/g;
function hf(e) {
  console.error(`[@nuxt/ui] Failed to load the colors palette:`, e);
}
function gf() {
  document.querySelector(`[data-nuxt-ui-colors]`)?.remove();
}
var _f = cf(async () => {
    let e = jd(),
      t = sf(),
      n = pu(),
      r =
        !xu && t.isHydrating && t.payload.serverRendered
          ? (document.getElementById(`nuxt-ui-colors`)?.textContent ?? void 0)
          : void 0,
      i = r?.replace(mf, `$1 );`),
      a = rn(xu ?? (r === void 0 ? await Su().catch(hf) : void 0)),
      o,
      s = rn(!1);
    r !== void 0 &&
      t.hooks.hookOnce(`app:suspense:resolve`, () => {
        s.value = !0;
      });
    let c = X(() => {
        let t = e.ui.prefix;
        return r === void 0 || a.value
          ? pf(a.value, e.ui.colors, t)
          : (s.value &&
              pf(void 0, e.ui.colors, t) !== i &&
              (o ||= Su().then(
                (e) => {
                  a.value = e;
                },
                (e) => {
                  ((o = void 0), hf(e));
                },
              )),
            r);
      }),
      l = {
        style: [
          { innerHTML: c, tagPriority: `critical`, id: `nuxt-ui-colors` },
        ],
      };
    if (t.isHydrating && !t.payload.serverRendered) {
      let e = document.createElement(`style`);
      ((e.textContent = c.value),
        e.setAttribute(`data-nuxt-ui-colors`, ``),
        document.head.appendChild(e));
      let t = n.hooks?.hook(`dom:rendered`, () => {
        (gf(), t?.());
      });
    }
    _u(l, { head: n });
  }),
  vf = {
    install() {
      xd();
    },
  },
  yf = {
    install(e, t = {}) {
      (e.use(nl, t), e.use(yu, t), e.use(bu, t), e.use(_f, t), e.use(vf, t));
    },
  };
function bf(e, t) {
  let n = typeof e == `string` && !t ? `${e}Context` : t,
    r = Symbol(n);
  return [
    (t) => {
      let n = Qn(r, t);
      if (n || n === null) return n;
      throw Error(
        `Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(`, `)}` : `\`${e}\``}`,
      );
    },
    (e) => (Zn(r, e), e),
  ];
}
function xf() {
  let e = document.activeElement;
  if (e == null) return null;
  for (
    ;
    e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;
  )
    e = e.shadowRoot.activeElement;
  return e;
}
function Sf(e) {
  if (typeof window > `u` || typeof e != `object` || !e) return !1;
  let t = e.ownerDocument?.defaultView ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function Cf(e) {
  return e == null;
}
function wf(e, t) {
  return ke() ? (Ae(e, t), !0) : !1;
}
var Tf = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var Ef = (e) => e !== void 0,
  Df = Object.prototype.toString,
  Of = (e) => Df.call(e) === `[object Object]`,
  kf = () => {};
function Af(e) {
  return Array.isArray(e) ? e : [e];
}
function jf(e, t, n = {}) {
  let { immediate: r = !0, immediateCallback: i = !1 } = n,
    a = rn(!1),
    o;
  function s() {
    o &&= (clearTimeout(o), void 0);
  }
  function c() {
    ((a.value = !1), s());
  }
  function l(...n) {
    (i && e(),
      s(),
      (a.value = !0),
      (o = setTimeout(() => {
        ((a.value = !1), (o = void 0), e(...n));
      }, L(t))));
  }
  return (
    r && ((a.value = !0), Tf && l()),
    wf(c),
    { isPending: qt(a), start: l, stop: c }
  );
}
function Mf(e = 1e3, t = {}) {
  let { controls: n = !1, callback: r } = t,
    i = jf(r ?? kf, e, t),
    a = X(() => !i.isPending.value);
  return n ? { ready: a, ...i } : a;
}
function Nf(e, t, n) {
  return z(e, t, { ...n, immediate: !0 });
}
var Pf = Tf ? window : void 0;
(Tf && window.document, Tf && window.navigator, Tf && window.location);
function Ff(e) {
  let t = L(e);
  return t?.$el ?? t;
}
function If(...e) {
  let t = (e, t, n, r) => (
      e.addEventListener(t, n, r),
      () => e.removeEventListener(t, n, r)
    ),
    n = X(() => {
      let t = Af(L(e[0])).filter((e) => e != null);
      return t.every((e) => typeof e != `string`) ? t : void 0;
    });
  return Nf(
    () => [
      n.value?.map((e) => Ff(e)) ?? [Pf].filter((e) => e != null),
      Af(L(n.value ? e[1] : e[0])),
      Af(I(n.value ? e[2] : e[1])),
      L(n.value ? e[3] : e[2]),
    ],
    ([e, n, r, i], a, o) => {
      if (!e?.length || !n?.length || !r?.length) return;
      let s = Of(i) ? { ...i } : i,
        c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
      o(() => {
        c.forEach((e) => e());
      });
    },
    { flush: `post` },
  );
}
function Lf() {
  let e = rn(!1),
    t = $a();
  return (
    t &&
      Kr(() => {
        e.value = !0;
      }, t),
    e
  );
}
function Rf(e) {
  let t = Lf();
  return X(() => (t.value, !!e()));
}
function zf(e) {
  return typeof e == `function`
    ? e
    : typeof e == `string`
      ? (t) => t.key === e
      : Array.isArray(e)
        ? (t) => e.includes(t.key)
        : () => !0;
}
function Bf(...e) {
  let t,
    n,
    r = {};
  e.length === 3
    ? ((t = e[0]), (n = e[1]), (r = e[2]))
    : e.length === 2
      ? typeof e[1] == `object`
        ? ((t = !0), (n = e[0]), (r = e[1]))
        : ((t = e[0]), (n = e[1]))
      : ((t = !0), (n = e[0]));
  let {
      target: i = Pf,
      eventName: a = `keydown`,
      passive: o = !1,
      dedupe: s = !1,
    } = r,
    c = zf(t);
  return If(
    i,
    a,
    (e) => {
      (e.repeat && L(s)) || (c(e) && n(e));
    },
    o,
  );
}
function Vf(e, t = {}) {
  let {
      immediate: n = !0,
      fpsLimit: r = null,
      window: i = Pf,
      once: a = !1,
    } = t,
    o = rn(!1),
    s = X(() => {
      let e = L(r);
      return e ? 1e3 / e : null;
    }),
    c = 0,
    l = null;
  function u(t) {
    if (!o.value || !i) return;
    c ||= t;
    let n = t - c;
    s.value && n < s.value
      ? (l = i.requestAnimationFrame(u))
      : ((c = t),
        e({ delta: n, timestamp: t }),
        a ? ((o.value = !1), (l = null)) : (l = i.requestAnimationFrame(u)));
  }
  function d() {
    !o.value &&
      i &&
      ((o.value = !0), (c = 0), (l = i.requestAnimationFrame(u)));
  }
  function f() {
    ((o.value = !1), l != null && i && (i.cancelAnimationFrame(l), (l = null)));
  }
  return (n && d(), wf(f), { isActive: qt(o), pause: f, resume: d });
}
function Hf(e) {
  return JSON.parse(JSON.stringify(e));
}
function Uf(e, t, n = {}) {
  let { window: r = Pf, ...i } = n,
    a,
    o = Rf(() => r && `ResizeObserver` in r),
    s = () => {
      a &&= (a.disconnect(), void 0);
    },
    c = z(
      X(() => {
        let t = L(e);
        return Array.isArray(t) ? t.map((e) => Ff(e)) : [Ff(t)];
      }),
      (e) => {
        if ((s(), o.value && r)) {
          a = new ResizeObserver(t);
          for (let t of e) t && a.observe(t, i);
        }
      },
      { immediate: !0, flush: `post` },
    ),
    l = () => {
      (s(), c());
    };
  return (wf(l), { isSupported: o, stop: l });
}
function Wf(e, t, n, r = {}) {
  var i, a;
  let {
      clone: o = !1,
      passive: s = !1,
      eventName: c,
      deep: l = !1,
      defaultValue: u,
      shouldEmit: d,
    } = r,
    f = $a(),
    p =
      n ||
      f?.emit ||
      (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) ||
      (f == null || (a = f.proxy) == null || (a = a.$emit) == null
        ? void 0
        : a.bind(f?.proxy)),
    m = c;
  ((t ||= `modelValue`), (m ||= `update:${t.toString()}`));
  let h = (e) => (o ? (typeof o == `function` ? o(e) : Hf(e)) : e),
    g = () => (Ef(e[t]) ? h(e[t]) : u),
    _ = (e) => {
      d ? d(e) && p(m, e) : p(m, e);
    };
  if (s) {
    let n = F(g()),
      r = !1;
    return (
      z(
        () => e[t],
        (e) => {
          r || ((r = !0), (n.value = h(e)), In(() => (r = !1)));
        },
      ),
      z(
        n,
        (n) => {
          !r && (n !== e[t] || l) && _(n);
        },
        { deep: l },
      ),
      n
    );
  }
  return X({
    get() {
      return g();
    },
    set(e) {
      _(e);
    },
  });
}
function Gf(e) {
  return e ? e.flatMap((e) => (e.type === H ? Gf(e.children) : [e])) : [];
}
var [Kf, qf] = bf(`ConfigProvider`),
  Jf = B({
    inheritAttrs: !1,
    __name: `ConfigProvider`,
    props: {
      dir: { type: String, required: !1, default: `ltr` },
      locale: { type: String, required: !1, default: `en` },
      scrollBody: { type: [Boolean, Object], required: !1, default: !0 },
      nonce: { type: String, required: !1, default: void 0 },
      teleportTo: { type: null, required: !1, default: void 0 },
      useId: { type: Function, required: !1, default: void 0 },
    },
    setup(e) {
      let t = e,
        { dir: n, locale: r, scrollBody: i, nonce: a, teleportTo: o } = fn(t);
      return (
        qf({
          dir: n,
          locale: r,
          scrollBody: i,
          nonce: a,
          teleportTo: o,
          useId: t.useId,
        }),
        (e, t) => V(e.$slots, `default`)
      );
    },
  });
function Yf(e) {
  let t = $a(),
    n = t?.type.emits,
    r = {};
  return (
    n?.length ||
      console.warn(
        `No emitted event found. Please check component: ${t?.type.__name}`,
      ),
    n?.forEach((t) => {
      r[ae(T(t))] = (...n) => e(t, ...n);
    }),
    r
  );
}
function Xf() {
  let e = $a(),
    t = F(),
    n = X(() => r());
  Jr(() => {
    n.value !== r() && sn(t);
  });
  function r() {
    return t.value &&
      `$el` in t.value &&
      [`#text`, `#comment`].includes(t.value.$el.nodeName)
      ? t.value.$el.nextElementSibling
      : Ff(t);
  }
  let i = Object.assign({}, e.exposed),
    a = {};
  for (let t in e.props)
    Object.defineProperty(a, t, {
      enumerable: !0,
      configurable: !0,
      get: () => e.props[t],
    });
  if (Object.keys(i).length > 0)
    for (let e in i)
      Object.defineProperty(a, e, {
        enumerable: !0,
        configurable: !0,
        get: () => i[e],
      });
  (Object.defineProperty(a, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => e.vnode.el,
  }),
    (e.exposed = a));
  function o(n) {
    if (
      ((t.value = n),
      n &&
        (Object.defineProperty(a, "$el", {
          enumerable: !0,
          configurable: !0,
          get: () => (n instanceof Element ? n : n.$el),
        }),
        !(n instanceof Element) && !Object.hasOwn(n, `$el`)))
    ) {
      let t = n.$.exposed,
        r = Object.assign({}, a);
      for (let e in t)
        Object.defineProperty(r, e, {
          enumerable: !0,
          configurable: !0,
          get: () => t[e],
        });
      e.exposed = r;
    }
  }
  return { forwardRef: o, currentRef: t, currentElement: n };
}
function Zf(e) {
  let t = $a(),
    n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
      let r = (t?.type.props[n]).default;
      return (r !== void 0 && (e[n] = r), e);
    }, {}),
    r = hn(e);
  return X(() => {
    let e = {},
      i = t?.vnode.props ?? {};
    return (
      Object.keys(i).forEach((t) => {
        e[T(t)] = i[t];
      }),
      Object.keys({ ...n, ...e }).reduce(
        (e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e),
        {},
      )
    );
  });
}
function Qf(e, t = `reka`) {
  if (e) return e;
  let n,
    r = Kf({ useId: void 0 });
  return ((n = r.useId ? r.useId() : Er?.()), t ? `${t}-${n}` : n);
}
function $f(e, t) {
  let n = F(e);
  function r(e) {
    return t[n.value][e] ?? n.value;
  }
  return {
    state: n,
    dispatch: (e) => {
      n.value = r(e);
    },
  };
}
function ep(e, t) {
  let n = F({}),
    r = F(`none`),
    i = F(e),
    a = e.value ? `mounted` : `unmounted`,
    o,
    s = t.value?.ownerDocument.defaultView ?? Pf,
    { state: c, dispatch: l } = $f(a, {
      mounted: { UNMOUNT: `unmounted`, ANIMATION_OUT: `unmountSuspended` },
      unmountSuspended: { MOUNT: `mounted`, ANIMATION_END: `unmounted` },
      unmounted: { MOUNT: `mounted` },
    }),
    u = (e) => {
      if (Tf) {
        let n = new CustomEvent(e, { bubbles: !1, cancelable: !1 });
        t.value?.dispatchEvent(n);
      }
    };
  z(
    e,
    async (e, i) => {
      let a = i !== e;
      if ((await In(), a)) {
        let a = r.value,
          o = tp(t.value);
        e
          ? (l(`MOUNT`), u(`enter`), o === `none` && u(`after-enter`))
          : o === `none` || o === `undefined` || n.value?.display === `none`
            ? (l(`UNMOUNT`), u(`leave`), u(`after-leave`))
            : i && a !== o
              ? (l(`ANIMATION_OUT`), u(`leave`))
              : (l(`UNMOUNT`), u(`after-leave`));
      }
    },
    { immediate: !0 },
  );
  let d = (e) => {
      if (e.target !== t.value) return;
      let n = tp(t.value),
        r = n.includes(CSS.escape(e.animationName)),
        a = c.value === `mounted` ? `enter` : `leave`;
      if (r && (u(`after-${a}`), l(`ANIMATION_END`), !i.value)) {
        let e = t.value.style.animationFillMode;
        ((t.value.style.animationFillMode = `forwards`),
          (o = s?.setTimeout(() => {
            t.value?.style.animationFillMode === `forwards` &&
              (t.value.style.animationFillMode = e);
          })));
      }
      n === `none` && l(`ANIMATION_END`);
    },
    f = (e) => {
      e.target === t.value && (r.value = tp(t.value));
    },
    p = z(
      t,
      (e, t) => {
        e
          ? ((n.value = getComputedStyle(e)),
            e.addEventListener(`animationstart`, f),
            e.addEventListener(`animationcancel`, d),
            e.addEventListener(`animationend`, d))
          : (l(`ANIMATION_END`),
            o !== void 0 && s?.clearTimeout(o),
            t?.removeEventListener(`animationstart`, f),
            t?.removeEventListener(`animationcancel`, d),
            t?.removeEventListener(`animationend`, d));
      },
      { immediate: !0 },
    ),
    m = z(c, () => {
      let e = tp(t.value);
      r.value = c.value === `mounted` ? e : `none`;
    });
  return (
    Xr(() => {
      (p(),
        m(),
        t.value &&
          (t.value.removeEventListener(`animationstart`, f),
          t.value.removeEventListener(`animationcancel`, d),
          t.value.removeEventListener(`animationend`, d)),
        o !== void 0 && s?.clearTimeout(o));
    }),
    { isPresent: X(() => [`mounted`, `unmountSuspended`].includes(c.value)) }
  );
}
function tp(e) {
  return (e && getComputedStyle(e).animationName) || `none`;
}
var np = B({
    name: `Presence`,
    props: {
      present: { type: Boolean, required: !0 },
      forceMount: { type: Boolean },
    },
    slots: {},
    setup(e, { slots: t, expose: n }) {
      let { present: r, forceMount: i } = fn(e),
        a = F(),
        { isPresent: o } = ep(r, a);
      n({ present: o });
      let s = t.default({ present: o.value });
      s = Gf(s || []);
      let c = $a();
      if (s && s?.length > 1) {
        let e = c?.parent?.type.name
          ? `<${c.parent.type.name} />`
          : `component`;
        throw Error(
          [
            `Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
            ``,
            "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
            `You can apply a few solutions:`,
            [
              "Provide a single child element so that `presence` directive attach correctly.",
              `Ensure the first child is an actual element instead of a raw text node or comment node.`,
            ].map((e) => `  - ${e}`).join(`
`),
          ].join(`
`),
        );
      }
      return () =>
        i.value || r.value || o.value
          ? _o(t.default({ present: o.value })[0], {
              ref: (e) => {
                let t = Ff(e);
                return (
                  t?.hasAttribute === void 0 ||
                    (t?.hasAttribute(`data-reka-popper-content-wrapper`)
                      ? (a.value = t.firstElementChild)
                      : (a.value = t)),
                  t
                );
              },
            })
          : null;
    },
  }),
  rp = B({
    name: `PrimitiveSlot`,
    inheritAttrs: !1,
    setup(e, { attrs: t, slots: n }) {
      return () => {
        if (!n.default) return null;
        let e = Gf(n.default()),
          r = e.findIndex((e) => e.type !== Oa);
        if (r === -1) return e;
        let i = e[r];
        delete i.props?.ref;
        let a = i.props ? Y(t, i.props) : t,
          o = Ha({ ...i, props: {} }, a);
        return e.length === 1 ? o : ((e[r] = o), e);
      };
    },
  }),
  ip = [`area`, `img`, `input`],
  ap = B({
    name: `Primitive`,
    inheritAttrs: !1,
    props: {
      asChild: { type: Boolean, default: !1 },
      as: { type: [String, Object], default: `div` },
    },
    setup(e, { attrs: t, slots: n }) {
      let r = e.asChild ? `template` : e.as;
      return typeof r == `string` && ip.includes(r)
        ? () => _o(r, t)
        : r === `template`
          ? () => _o(rp, t, { default: n.default })
          : () => _o(e.as, t, { default: n.default });
    },
  });
function op() {
  let e = F();
  return {
    primitiveElement: e,
    currentElement: X(() =>
      [`#text`, `#comment`].includes(e.value?.$el.nodeName)
        ? e.value?.$el.nextElementSibling
        : Ff(e),
    ),
  };
}
var [sp, cp] = bf(`CollapsibleRoot`),
  lp = B({
    __name: `CollapsibleRoot`,
    props: {
      defaultOpen: { type: Boolean, required: !1, default: !1 },
      open: { type: Boolean, required: !1, default: void 0 },
      disabled: { type: Boolean, required: !1 },
      unmountOnHide: { type: Boolean, required: !1, default: !0 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    emits: [`update:open`],
    setup(e, { expose: t, emit: n }) {
      let r = e,
        i = Wf(r, `open`, n, {
          defaultValue: r.defaultOpen,
          passive: r.open === void 0,
        }),
        { disabled: a, unmountOnHide: o } = fn(r);
      return (
        cp({
          contentId: ``,
          disabled: a,
          open: i,
          unmountOnHide: o,
          onOpenToggle: () => {
            a.value || (i.value = !i.value);
          },
        }),
        t({ open: i }),
        Xf(),
        (t, n) => (
          U(),
          G(
            I(ap),
            {
              as: e.as,
              "as-child": r.asChild,
              "data-state": I(i) ? `open` : `closed`,
              "data-disabled": I(a) ? `` : void 0,
            },
            {
              default: R(() => [V(t.$slots, `default`, { open: I(i) })]),
              _: 3,
            },
            8,
            [`as`, `as-child`, `data-state`, `data-disabled`],
          )
        )
      );
    },
  }),
  up = B({
    inheritAttrs: !1,
    __name: `CollapsibleContent`,
    props: {
      forceMount: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    emits: [`contentFound`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = sp();
      i.contentId ||= Qf(void 0, `reka-collapsible-content`);
      let a = F(),
        { forwardRef: o, currentElement: s } = Xf(),
        c = F(0),
        l = F(0),
        u = X(() => i.open.value),
        d = F(u.value),
        f = F();
      z(
        () => [u.value, a.value?.present],
        async () => {
          await In();
          let e = s.value;
          if (!e) return;
          ((f.value = f.value || {
            transitionDuration: e.style.transitionDuration,
            animationName: e.style.animationName,
          }),
            (e.style.transitionDuration = `0s`),
            (e.style.animationName = `none`));
          let t = e.getBoundingClientRect();
          ((l.value = t.height),
            (c.value = t.width),
            d.value ||
              ((e.style.transitionDuration = f.value.transitionDuration),
              (e.style.animationName = f.value.animationName)));
        },
        { immediate: !0 },
      );
      let p = X(() => d.value && i.open.value);
      return (
        Kr(() => {
          requestAnimationFrame(() => {
            d.value = !1;
          });
        }),
        If(s, `beforematch`, (e) => {
          requestAnimationFrame(() => {
            (i.onOpenToggle(), r(`contentFound`));
          });
        }),
        (t, r) => (
          U(),
          G(
            I(np),
            {
              ref_key: `presentRef`,
              ref: a,
              present: e.forceMount || I(i).open.value,
              "force-mount": !0,
            },
            {
              default: R(({ present: r }) => [
                q(
                  I(ap),
                  Y(t.$attrs, {
                    id: I(i).contentId,
                    ref: I(o),
                    "as-child": n.asChild,
                    as: e.as,
                    hidden: r
                      ? void 0
                      : I(i).unmountOnHide.value
                        ? ``
                        : `until-found`,
                    "data-state": p.value
                      ? void 0
                      : I(i).open.value
                        ? `open`
                        : `closed`,
                    "data-disabled": I(i).disabled?.value ? `` : void 0,
                    style: {
                      "--reka-collapsible-content-height": `${l.value}px`,
                      "--reka-collapsible-content-width": `${c.value}px`,
                    },
                  }),
                  {
                    default: R(() => [
                      !I(i).unmountOnHide.value || r
                        ? V(t.$slots, `default`, {}, void 0, void 0, 0)
                        : J(`v-if`, !0),
                    ]),
                    _: 2,
                  },
                  1040,
                  [
                    `id`,
                    `as-child`,
                    `as`,
                    `hidden`,
                    `data-state`,
                    `data-disabled`,
                    `style`,
                  ],
                ),
              ]),
              _: 3,
            },
            8,
            [`present`],
          )
        )
      );
    },
  }),
  dp = B({
    __name: `CollapsibleTrigger`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `button` },
    },
    setup(e) {
      let t = e;
      Xf();
      let n = sp();
      return (r, i) => (
        U(),
        G(
          I(ap),
          {
            type: e.as === `button` ? `button` : void 0,
            as: e.as,
            "as-child": t.asChild,
            "aria-controls": I(n).contentId,
            "aria-expanded": I(n).open.value,
            "data-state": I(n).open.value ? `open` : `closed`,
            "data-disabled": I(n).disabled?.value ? `` : void 0,
            disabled: I(n).disabled?.value,
            onClick: I(n).onOpenToggle,
          },
          { default: R(() => [V(r.$slots, `default`)]), _: 3 },
          8,
          [
            `type`,
            `as`,
            `as-child`,
            `aria-controls`,
            `aria-expanded`,
            `data-state`,
            `data-disabled`,
            `disabled`,
            `onClick`,
          ],
        )
      );
    },
  }),
  fp = Wt({
    layersRoot: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  pp = B({
    __name: `DismissableLayerBranch`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    setup(e) {
      let t = e,
        { forwardRef: n, currentElement: r } = Xf(),
        i = null;
      return (
        Kr(() => {
          ((i = r.value), i && fp.branches.add(i));
        }),
        Xr(() => {
          i &&= (fp.branches.delete(i), null);
        }),
        (e, r) => (
          U(),
          G(
            I(ap),
            Y({ ref: I(n) }, t),
            { default: R(() => [V(e.$slots, `default`)]), _: 3 },
            16,
          )
        )
      );
    },
  });
function mp(e, { select: t = !1 } = {}) {
  let n = xf();
  for (let r of e) if ((_p(r, { select: t }), xf() !== n)) return !0;
}
function hp(e) {
  let t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (e) => {
        let t = e.tagName === `INPUT` && e.type === `hidden`;
        return e.disabled || e.hidden || t
          ? NodeFilter.FILTER_SKIP
          : e.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t.sort((e, t) =>
    e.tabIndex === t.tabIndex
      ? 0
      : e.tabIndex === 0
        ? 1
        : t.tabIndex === 0
          ? -1
          : e.tabIndex - t.tabIndex,
  );
}
function gp(e) {
  return e instanceof HTMLInputElement && `select` in e;
}
function _p(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    let n = xf();
    (e.focus({ preventScroll: !0 }), e !== n && gp(e) && t && e.select());
  }
}
var vp = B({
    __name: `Teleport`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 },
    },
    setup(e) {
      let t = e,
        n = Kf({}),
        r = X(() => t.to ?? n.teleportTo?.value ?? `body`),
        i = Lf();
      return (t, n) =>
        I(i) || e.forceMount
          ? (U(),
            G(
              vr,
              { key: 0, to: r.value, disabled: e.disabled, defer: e.defer },
              [V(t.$slots, `default`)],
              8,
              [`to`, `disabled`, `defer`],
            ))
          : J(`v-if`, !0);
    },
  }),
  yp = `data-reka-collection-item`;
function bp(e = {}) {
  let { key: t = ``, isProvider: n = !1 } = e,
    r = `${t}CollectionProvider`,
    i;
  n
    ? ((i = { collectionRef: F(), itemMap: F(new Map()) }), Zn(r, i))
    : (i = Qn(r));
  let a = (e, t = !1) => {
      if (!i.collectionRef.value) return;
      let n = i.itemMap.value.get(e);
      return n && (t || n.ref.dataset.disabled !== ``) ? n : void 0;
    },
    o = (e = !1) => {
      let t = i.collectionRef.value;
      if (!t) return [];
      let n = Array.from(t.querySelectorAll(`[${yp}]`)),
        r = new Map(n.map((e, t) => [e, t])),
        a = Array.from(i.itemMap.value.values()).sort(
          (e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1),
        );
      return e ? a : a.filter((e) => e.ref.dataset.disabled !== ``);
    },
    s = B({
      name: `CollectionSlot`,
      inheritAttrs: !1,
      setup(e, { slots: t, attrs: n }) {
        let { primitiveElement: r, currentElement: a } = op();
        return (
          z(a, () => {
            i.collectionRef.value = a.value;
          }),
          () => _o(rp, { ref: r, ...n }, t)
        );
      },
    }),
    c = B({
      name: `CollectionItem`,
      inheritAttrs: !1,
      props: { value: { validator: () => !0 } },
      setup(e, { slots: t, attrs: n }) {
        let { primitiveElement: r, currentElement: a } = op();
        return (
          nr((t) => {
            if (a.value) {
              let n = $t(a.value);
              (i.itemMap.value.set(n, { ref: a.value, value: e.value }),
                t(() => i.itemMap.value.delete(n)));
            }
          }),
          () => _o(rp, { ...n, [yp]: ``, ref: r }, t)
        );
      },
    });
  return {
    getItems: o,
    getItem: a,
    reactiveItems: X(() => Array.from(i.itemMap.value.values())),
    itemMapSize: X(() => i.itemMap.value.size),
    CollectionSlot: s,
    CollectionItem: c,
  };
}
var xp = B({
    __name: `VisuallyHidden`,
    props: {
      feature: { type: String, required: !1, default: `focusable` },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `span` },
    },
    setup(e) {
      return (t, n) => (
        U(),
        G(
          I(ap),
          {
            as: e.as,
            "as-child": e.asChild,
            "aria-hidden": e.feature === `fully-hidden` ? `true` : void 0,
            "data-hidden": e.feature === `fully-hidden` ? `` : void 0,
            tabindex: e.feature === `fully-hidden` ? `-1` : void 0,
            style: {
              position: `absolute`,
              border: 0,
              width: `1px`,
              height: `1px`,
              padding: 0,
              margin: `-1px`,
              overflow: `hidden`,
              clip: `rect(0, 0, 0, 0)`,
              clipPath: `inset(50%)`,
              whiteSpace: `nowrap`,
              wordWrap: `normal`,
              top: `-1px`,
              left: `-1px`,
            },
          },
          { default: R(() => [V(t.$slots, `default`)]), _: 3 },
          8,
          [`as`, `as-child`, `aria-hidden`, `data-hidden`, `tabindex`],
        )
      );
    },
  }),
  Sp = 100,
  [Cp, wp] = bf(`ProgressRoot`),
  Tp = (e) => typeof e == `number`;
function Ep(e, t) {
  return Cf(e) || (Tp(e) && !Number.isNaN(e) && e <= t && e >= 0)
    ? e
    : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Sp} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`),
      null);
}
function Dp(e) {
  return Tp(e) && !Number.isNaN(e) && e > 0
    ? e
    : (console.error(
        `Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Sp}\`.`,
      ),
      Sp);
}
var Op = B({
    __name: `ProgressRoot`,
    props: {
      modelValue: { type: [Number, null], required: !1 },
      max: { type: Number, required: !1, default: Sp },
      getValueLabel: {
        type: Function,
        required: !1,
        default: (e, t) => (Tp(e) ? `${Math.round((e / t) * Sp)}%` : void 0),
      },
      getValueText: { type: Function, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    emits: [`update:modelValue`, `update:max`],
    setup(e, { emit: t }) {
      let n = e,
        r = t;
      Xf();
      let i = Wf(n, `modelValue`, r, { passive: n.modelValue === void 0 }),
        a = Wf(n, `max`, r, { passive: n.max === void 0 });
      (z(
        () => i.value,
        async (e) => {
          let t = Ep(e, n.max);
          t !== e && (await In(), (i.value = t));
        },
        { immediate: !0 },
      ),
        z(
          () => n.max,
          (e) => {
            let t = Dp(n.max);
            t !== e && (a.value = t);
          },
          { immediate: !0 },
        ));
      let o = X(() =>
        Cf(i.value)
          ? `indeterminate`
          : i.value === a.value
            ? `complete`
            : `loading`,
      );
      return (
        wp({ modelValue: i, max: a, progressState: o }),
        (t, n) => (
          U(),
          G(
            I(ap),
            {
              "as-child": e.asChild,
              as: e.as,
              "aria-valuemax": I(a),
              "aria-valuemin": 0,
              "aria-valuenow": Tp(I(i)) ? I(i) : void 0,
              "aria-valuetext": e.getValueText?.(I(i), I(a)),
              "aria-label": e.getValueLabel(I(i), I(a)),
              role: `progressbar`,
              "data-state": o.value,
              "data-value": I(i) ?? void 0,
              "data-max": I(a),
            },
            {
              default: R(() => [V(t.$slots, `default`, { modelValue: I(i) })]),
              _: 3,
            },
            8,
            [
              `as-child`,
              `as`,
              `aria-valuemax`,
              `aria-valuenow`,
              `aria-valuetext`,
              `aria-label`,
              `data-state`,
              `data-value`,
              `data-max`,
            ],
          )
        )
      );
    },
  }),
  kp = B({
    __name: `ProgressIndicator`,
    props: {
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    setup(e) {
      let t = e,
        n = Cp();
      return (
        Xf(),
        (e, r) => (
          U(),
          G(
            I(ap),
            Y(t, {
              "data-state": I(n).progressState.value,
              "data-value": I(n).modelValue?.value ?? void 0,
              "data-max": I(n).max.value,
            }),
            { default: R(() => [V(e.$slots, `default`)]), _: 3 },
            16,
            [`data-state`, `data-value`, `data-max`],
          )
        )
      );
    },
  }),
  Ap = B({
    __name: `BaseSeparator`,
    props: {
      orientation: { type: String, required: !1, default: `horizontal` },
      decorative: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    setup(e) {
      let t = e,
        n = [`horizontal`, `vertical`];
      function r(e) {
        return n.includes(e);
      }
      let i = X(() => (r(t.orientation) ? t.orientation : `horizontal`)),
        a = X(() => (i.value === `vertical` ? t.orientation : void 0)),
        o = X(() =>
          t.decorative
            ? { role: `none` }
            : { "aria-orientation": a.value, role: `separator` },
        );
      return (t, n) => (
        U(),
        G(
          I(ap),
          Y(
            { as: e.as, "as-child": e.asChild, "data-orientation": i.value },
            o.value,
          ),
          { default: R(() => [V(t.$slots, `default`)]), _: 3 },
          16,
          [`as`, `as-child`, `data-orientation`],
        )
      );
    },
  }),
  jp = B({
    __name: `Separator`,
    props: {
      orientation: { type: String, required: !1, default: `horizontal` },
      decorative: { type: Boolean, required: !1 },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1 },
    },
    setup(e) {
      let t = e;
      return (e, n) => (
        U(),
        G(
          Ap,
          pe(Va(t)),
          { default: R(() => [V(e.$slots, `default`)]), _: 3 },
          16,
        )
      );
    },
  }),
  Mp = Symbol(`ToastManagerSubscribe`),
  Np = 0;
function Pp() {
  return ((Np = (Np + 1) % (2 ** 53 - 1)), `reka-toast-${Np}`);
}
function Fp(e, t) {
  let n = typeof e == `function` ? e(t) : e;
  return typeof n == `string` ? { description: n } : n;
}
function Ip(e, t, n, r) {
  let i = n({
    ...(typeof t.loading == `string` ? { description: t.loading } : t.loading),
    status: `loading`,
  });
  return e.then(
    (e) => (r(i, { ...Fp(t.success, e), status: `success` }), e),
    (e) => {
      throw (r(i, { ...Fp(t.error, e), status: `error` }), e);
    },
  );
}
function Lp() {
  let e = rn([]),
    t = Wt(new Map());
  function n(t) {
    return e.value.find((e) => e.id === t);
  }
  function r(t, n) {
    e.value = e.value.map((e) => (e.id === t ? n : e));
  }
  function i(r) {
    let i = n(r);
    i &&
      !i.open &&
      ((e.value = e.value.filter((e) => e.id !== r)),
      t.delete(r),
      i.onRemove?.());
  }
  function a(i) {
    let a = i.id ?? Pp(),
      o = n(a);
    if (o?.open) {
      let { id: e, ...n } = i;
      return (
        r(a, { ...o, ...n, updateKey: o.updateKey + 1 }),
        t.set(a, (t.get(a) ?? 0) + 1),
        a
      );
    }
    let s = o ? e.value.filter((e) => e.id !== a) : e.value;
    return ((e.value = [{ ...i, id: a, open: !0, updateKey: 0 }, ...s]), a);
  }
  function o(t) {
    let n = e.value.filter((e) => e.open && (t === void 0 || e.id === t));
    n.length &&
      ((e.value = e.value.map((e) => (n.includes(e) ? { ...e, open: !1 } : e))),
      n.forEach((e) => e.onClose?.()));
  }
  function s(e, t) {
    let i = n(e);
    if (!i?.open) return;
    let a = typeof t == `function` ? t(i) : t,
      o = n(e);
    o?.open &&
      r(e, { ...o, ...a, id: e, open: !0, updateKey: o.updateKey + 1 });
  }
  return {
    toasts: e,
    add: a,
    close: o,
    update: s,
    promise: (e, t) => Ip(e, t, a, s),
    remove: i,
    getRestartKey: (e) => t.get(e) ?? 0,
  };
}
var [Rp, zp] = bf(`ToastProvider`),
  Bp = B({
    inheritAttrs: !1,
    __name: `ToastProvider`,
    props: {
      label: { type: String, required: !1, default: `Notification` },
      duration: { type: Number, required: !1, default: 5e3 },
      disableSwipe: { type: Boolean, required: !1 },
      swipeDirection: { type: String, required: !1, default: `right` },
      swipeThreshold: { type: Number, required: !1, default: 50 },
      limit: { type: Number, required: !1 },
      toastManager: { type: Object, required: !1 },
    },
    setup(e) {
      let t = e,
        {
          label: n,
          duration: r,
          disableSwipe: i,
          swipeDirection: a,
          swipeThreshold: o,
        } = fn(t);
      bp({ isProvider: !0 });
      let s = F(),
        c = F(0),
        l = F(!1),
        u = F(!1),
        d = Lp();
      Kr(() => {
        z(
          () => t.toastManager,
          (e, t, n) => {
            e &&
              n(
                e[Mp]((e) => {
                  e.action === `add`
                    ? d.add(e.options)
                    : e.action === `close`
                      ? d.close(e.id)
                      : d.update(e.id, e.updates);
                }),
              );
          },
          { immediate: !0 },
        );
      });
      let f = Gt([]),
        p = 0,
        m = X(() => {
          let e = [...f].sort((e, t) => t.seq - e.seq),
            n = new Map(),
            r = 0,
            i = 0;
          return (
            e.forEach((e, a) => {
              let o = !e.open;
              (n.set(e, {
                index: o ? a : r,
                offsetY: i,
                limited: !o && t.limit !== void 0 && r >= t.limit,
              }),
                o || ((i += e.height), r++));
            }),
            { ordered: e, states: n }
          );
        }),
        h = F(!1),
        g = F(!1);
      if (t.label && typeof t.label == `string` && !t.label.trim())
        throw Error(
          "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.",
        );
      return (
        zp({
          label: n,
          duration: r,
          disableSwipe: i,
          swipeDirection: a,
          swipeThreshold: o,
          toastCount: c,
          viewport: s,
          onViewportChange(e) {
            s.value = e;
          },
          onToastAdd() {
            c.value++;
          },
          onToastRemove() {
            c.value--;
          },
          isFocusedToastEscapeKeyDownRef: l,
          isClosePausedRef: u,
          toastStore: d,
          hovering: h,
          focused: g,
          expanded: X(() => h.value || g.value),
          frontmostHeight: X(
            () => m.value.ordered.find((e) => e.open)?.height || void 0,
          ),
          closingCount: X(() => f.filter((e) => !e.open).length),
          registerToast(e) {
            return (
              (e.seq = ++p),
              f.push(e),
              () => {
                let t = f.indexOf(e);
                t !== -1 && f.splice(t, 1);
              }
            );
          },
          reopenToast(e) {
            e.seq = ++p;
          },
          getToastStack(e) {
            return (
              m.value.states.get(e) ?? { index: 0, offsetY: 0, limited: !1 }
            );
          },
        }),
        (e, t) => V(e.$slots, `default`)
      );
    },
  }),
  Vp = `toast.swipeStart`,
  Hp = `toast.swipeMove`,
  Up = `toast.swipeCancel`,
  Wp = `toast.swipeEnd`,
  Gp = `toast.viewportPause`,
  Kp = `toast.viewportResume`;
function qp(e, t, n) {
  let r = n.originalEvent.currentTarget,
    i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  (t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i));
}
function Jp(e, t, n = 0) {
  let r = Math.abs(e.x),
    i = Math.abs(e.y),
    a = r > i;
  return t === `left` || t === `right` ? a && r > n : !a && i > n;
}
function Yp(e) {
  let t = [];
  return (
    Array.from(e.childNodes).forEach((e) => {
      if (
        (e.nodeType === e.TEXT_NODE && e.textContent && t.push(e.textContent),
        Sf(e))
      ) {
        let n = e.ariaHidden || e.hidden || e.style.display === `none`,
          r = e.dataset.rekaToastAnnounceExclude === ``;
        if (!n) {
          if (r) {
            let n = e.dataset.rekaToastAnnounceAlt;
            n && t.push(n);
          } else t.push(...Yp(e));
        }
      }
    }),
    t
  );
}
var Xp = B({
    __name: `ToastPortal`,
    props: {
      to: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      defer: { type: Boolean, required: !1 },
      forceMount: { type: Boolean, required: !1 },
    },
    setup(e) {
      let t = e;
      return (e, n) => (
        U(),
        G(
          I(vp),
          pe(Va(t)),
          { default: R(() => [V(e.$slots, `default`)]), _: 3 },
          16,
        )
      );
    },
  }),
  Zp = B({
    __name: `FocusProxy`,
    emits: [`focusFromOutsideViewport`],
    setup(e, { emit: t }) {
      let n = t,
        r = Rp();
      return (e, t) => (
        U(),
        G(
          I(xp),
          {
            tabindex: `0`,
            style: { position: `fixed` },
            onFocus: (t[0] ||= (e) => {
              let t = e.relatedTarget;
              I(r).viewport.value?.contains(t) || n(`focusFromOutsideViewport`);
            }),
          },
          { default: R(() => [V(e.$slots, `default`)]), _: 3 },
        )
      );
    },
  }),
  Qp = B({
    inheritAttrs: !1,
    __name: `ToastViewport`,
    props: {
      hotkey: { type: Array, required: !1, default: () => [`F8`] },
      label: {
        type: [String, Function],
        required: !1,
        default: `Notifications ({hotkey})`,
      },
      asChild: { type: Boolean, required: !1 },
      as: { type: null, required: !1, default: `ol` },
    },
    setup(e) {
      let { hotkey: t, label: n } = fn(e),
        { forwardRef: r, currentElement: i } = Xf(),
        { CollectionSlot: a, getItems: o } = bp(),
        s = Rp(),
        c = X(() => s.toastCount.value > 0),
        l = F(),
        u = F(),
        d = /Key/g,
        f = /Digit/g,
        p = X(() => t.value.join(`+`).replace(d, ``).replace(f, ``));
      (Bf(t.value, () => {
        i.value.focus();
      }),
        Kr(() => {
          s.onViewportChange(i.value);
        }));
      let m = F(!1);
      (z([m, s.closingCount], ([e, t]) => {
        e && t === 0 && ((s.hovering.value = !1), (m.value = !1));
      }),
        z(c, (e) => {
          e ||
            ((s.hovering.value = !1), (s.focused.value = !1), (m.value = !1));
        }),
        nr((e) => {
          let t = i.value;
          if (c.value && t) {
            let n = () => {
                if (!s.isClosePausedRef.value) {
                  let e = new CustomEvent(Gp);
                  (t.dispatchEvent(e), (s.isClosePausedRef.value = !0));
                }
              },
              r = () => {
                if (s.isClosePausedRef.value) {
                  let e = new CustomEvent(Kp);
                  (t.dispatchEvent(e), (s.isClosePausedRef.value = !1));
                }
              },
              i = (e) => {
                t.contains(e.relatedTarget) || ((s.focused.value = !1), r());
              },
              a = () => {
                ((m.value = !0), t.contains(xf()) || r());
              },
              o = () => {
                ((m.value = !1), (s.hovering.value = !0));
              },
              c = () => {
                s.focused.value = !0;
              },
              d = (e) => {
                let n = e.altKey || e.ctrlKey || e.metaKey;
                if (e.key === `Tab` && !n) {
                  let n = xf(),
                    r = e.shiftKey;
                  if (e.target === t && r) {
                    l.value?.focus();
                    return;
                  }
                  let i = h({ tabbingDirection: r ? `backwards` : `forwards` }),
                    a = i.findIndex((e) => e === n);
                  mp(i.slice(a + 1))
                    ? e.preventDefault()
                    : r
                      ? l.value?.focus()
                      : u.value?.focus();
                }
              };
            (t.addEventListener(`focusin`, n),
              t.addEventListener(`focusin`, c),
              t.addEventListener(`focusout`, i),
              t.addEventListener(`pointermove`, n),
              t.addEventListener(`pointermove`, o),
              t.addEventListener(`pointerleave`, a),
              t.addEventListener(`keydown`, d),
              window.addEventListener(`blur`, n),
              window.addEventListener(`focus`, r),
              e(() => {
                (t.removeEventListener(`focusin`, n),
                  t.removeEventListener(`focusin`, c),
                  t.removeEventListener(`focusout`, i),
                  t.removeEventListener(`pointermove`, n),
                  t.removeEventListener(`pointermove`, o),
                  t.removeEventListener(`pointerleave`, a),
                  t.removeEventListener(`keydown`, d),
                  window.removeEventListener(`blur`, n),
                  window.removeEventListener(`focus`, r));
              }));
          }
        }));
      function h({ tabbingDirection: e }) {
        let t = o()
          .map((e) => e.ref)
          .map((t) => {
            let n = [t, ...hp(t)];
            return e === `forwards` ? n : n.reverse();
          });
        return (e === `forwards` ? t.reverse() : t).flat();
      }
      return (t, i) => (
        U(),
        G(
          I(pp),
          {
            role: `region`,
            "aria-label":
              typeof I(n) == `string`
                ? I(n).replace(`{hotkey}`, p.value)
                : I(n)(p.value),
            tabindex: `-1`,
            style: le({ pointerEvents: c.value ? void 0 : `none` }),
          },
          {
            default: R(() => [
              c.value
                ? (U(),
                  G(
                    Zp,
                    {
                      key: 0,
                      ref: (e) => {
                        e && (l.value = I(Ff)(e));
                      },
                      onFocusFromOutsideViewport: (i[0] ||= () => {
                        let e = h({ tabbingDirection: `forwards` });
                        I(mp)(e);
                      }),
                    },
                    null,
                    512,
                  ))
                : J(`v-if`, !0),
              q(I(a), null, {
                default: R(() => [
                  q(
                    I(ap),
                    Y(
                      {
                        ref: I(r),
                        tabindex: `-1`,
                        as: e.as,
                        "as-child": e.asChild,
                        "data-expanded": I(s).expanded.value ? `` : void 0,
                        style: {
                          "--reka-toast-frontmost-height": I(s).frontmostHeight
                            .value
                            ? `${I(s).frontmostHeight.value}px`
                            : void 0,
                        },
                      },
                      t.$attrs,
                    ),
                    { default: R(() => [V(t.$slots, `default`)]), _: 3 },
                    16,
                    [`as`, `as-child`, `data-expanded`, `style`],
                  ),
                ]),
                _: 3,
              }),
              c.value
                ? (U(),
                  G(
                    Zp,
                    {
                      key: 1,
                      ref: (e) => {
                        e && (u.value = I(Ff)(e));
                      },
                      onFocusFromOutsideViewport: (i[1] ||= () => {
                        let e = h({ tabbingDirection: `backwards` });
                        I(mp)(e);
                      }),
                    },
                    null,
                    512,
                  ))
                : J(`v-if`, !0),
            ]),
            _: 3,
          },
          8,
          [`aria-label`, `style`],
        )
      );
    },
  }),
  [$p, em] = bf(`TooltipProvider`),
  tm = B({
    inheritAttrs: !1,
    __name: `TooltipProvider`,
    props: {
      delayDuration: { type: Number, required: !1, default: 700 },
      skipDelayDuration: { type: Number, required: !1, default: 300 },
      disableHoverableContent: { type: Boolean, required: !1, default: !1 },
      disableClosingTrigger: { type: Boolean, required: !1 },
      disabled: { type: Boolean, required: !1 },
      ignoreNonKeyboardFocus: { type: Boolean, required: !1, default: !1 },
      content: { type: Object, required: !1 },
    },
    setup(e) {
      let {
        delayDuration: t,
        skipDelayDuration: n,
        disableHoverableContent: r,
        disableClosingTrigger: i,
        ignoreNonKeyboardFocus: a,
        disabled: o,
        content: s,
      } = fn(e);
      Xf();
      let c = F(!0),
        l = F(!1),
        { start: u, stop: d } = jf(
          () => {
            c.value = !0;
          },
          n,
          { immediate: !1 },
        );
      return (
        em({
          isOpenDelayed: c,
          delayDuration: t,
          onOpen() {
            (d(), (c.value = !1));
          },
          onClose() {
            u();
          },
          isPointerInTransitRef: l,
          disableHoverableContent: r,
          disableClosingTrigger: i,
          disabled: o,
          ignoreNonKeyboardFocus: a,
          content: s,
        }),
        (e, t) => V(e.$slots, `default`)
      );
    },
  }),
  nm = Symbol(`nuxt-ui.portal-target`);
function rm(e) {
  let t = Qn(nm, void 0),
    n = X(() => (e.value === !0 ? t?.value : e.value)),
    r = X(() => typeof n.value == `boolean` && !n.value),
    i = X(() => (typeof n.value == `boolean` ? `body` : n.value));
  return X(() => ({ to: i.value, disabled: r.value }));
}
var [im, am] = bf(`UTheme`, `RootContext`),
  om = { defaults: X(() => ({})) };
function sm(e = om) {
  return im(e);
}
var cm = new Map();
function lm(e) {
  let t = cm.get(e);
  return (
    t ||
      ((t = [
        e.replace(/-(\w)/g, (e, t) => t.toUpperCase()),
        e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`),
      ]),
      cm.set(e, t)),
    t
  );
}
function um(e, t) {
  if (!e || !e.props) return !1;
  let [n, r] = lm(t);
  return e.props[n] !== void 0 || e.props[r] !== void 0;
}
function dm(e) {
  return !e || typeof e != `object` || Array.isArray(e) || !Yd(e.as)
    ? e
    : { ...e, as: void 0 };
}
function fm(e, t) {
  let n = $a(),
    { defaults: r } = sm(),
    i = jd(),
    a = e.includes(`.`);
  return new Proxy(t, {
    get(t, o, s) {
      if (o === `__v_isReactive`) return !0;
      if (o === `__v_raw`) return t;
      if (typeof o == `string` && o.startsWith(`__v_`)) return;
      let c = Reflect.get(t, o, s);
      if (typeof o != `string`) return c;
      let l = a ? Hd(r.value, e) : r.value[e];
      if (o === `ui`) {
        let e = l?.ui;
        return !c && !e ? c : Fd(c ?? {}, e ?? {});
      }
      if (o === `class`) {
        let e = l?.class;
        return e === void 0 ? c : c === void 0 ? e : [e, c];
      }
      let u = o === `as` && Yd(c);
      if (!u && n && um(n.vnode, o)) return dm(c);
      let d = l?.[o];
      if (d !== void 0 && !(o === `as` && Yd(d))) return dm(d);
      let f = (a ? Hd(i.ui ?? {}, e) : i.ui?.[e])?.defaultVariants?.[o];
      if (f !== void 0 && !(o === `as` && Yd(f))) return dm(f);
      let p = n?.type?.props?.[o];
      if (p && Object.prototype.hasOwnProperty.call(p, `default`))
        return u
          ? typeof p.default == `function`
            ? p.default(t)
            : p.default
          : dm(c);
    },
    has: (e, t) => Reflect.has(e, t),
    ownKeys: (e) => Reflect.ownKeys(e),
    getOwnPropertyDescriptor: (e, t) => Reflect.getOwnPropertyDescriptor(e, t),
  });
}
function pm(e, t, n) {
  let r = Array.isArray(t) ? t : void 0,
    i = r ? n : t,
    a = i ? Yf(i) : {};
  return X(() => {
    let t = I(e),
      n = { ...a };
    if (r)
      for (let e of r) {
        let r = t[e];
        r !== void 0 && (n[e] = r);
      }
    else
      for (let e in t) {
        let r = t[e];
        r !== void 0 && (n[e] = r);
      }
    return n;
  });
}
var mm = Symbol(`nuxt-ui.toast-max`),
  hm = 200;
function gm() {
  let e = af(`toasts`, () => []),
    t = Qn(mm, void 0),
    n = jd(),
    r = F(!1),
    i = [],
    a = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  function o(t, n) {
    let r = e.value[t],
      i = Date.now(),
      a = i - (r._animatedAt || 0) < hm;
    e.value[t] = {
      ...r,
      ...n,
      _duplicate: a ? r._duplicate : (r._duplicate || 0) + 1,
      _animatedAt: a ? r._animatedAt : i,
    };
  }
  async function s() {
    if (!(r.value || i.length === 0)) {
      for (r.value = !0; i.length > 0; ) {
        await In();
        let n = i.shift();
        if (!n) break;
        let r = t?.value ?? 5;
        if (r <= 0) {
          e.value.length && (e.value = []);
          continue;
        }
        let a = e.value.findIndex((e) => e.id === n.id);
        a === -1
          ? (e.value = [...e.value, { ...n, _animatedAt: Date.now() }].slice(
              -r,
            ))
          : o(a, n);
      }
      r.value = !1;
    }
  }
  function c(t) {
    let n = { id: a(), open: !0, ...t },
      r = e.value.findIndex((e) => e.id === n.id);
    return r === -1 ? (i.push(n), s(), n) : (o(r, n), n);
  }
  function l(t, n) {
    let r = e.value.findIndex((e) => e.id === t);
    r !== -1 &&
      ((e.value[r] = {
        ...e.value[r],
        ...n,
        duration: n.duration,
        open: !0,
        _updated: !0,
      }),
      In(() => {
        let n = e.value.findIndex((e) => e.id === t);
        n !== -1 &&
          e.value[n]._updated &&
          (e.value[n] = { ...e.value[n], _updated: void 0 });
      }));
  }
  function u(t) {
    let n = e.value.findIndex((e) => e.id === t);
    (n !== -1 && e.value[n]._updated) ||
      (n !== -1 && (e.value[n] = { ...e.value[n], open: !1 }),
      setTimeout(() => {
        e.value = e.value.filter((e) => e.id !== t);
      }, 200));
  }
  function d() {
    e.value = [];
  }
  function f(t, r) {
    let a = _m(r.loading),
      o = a.ui?.icon,
      s = c({
        icon: n.ui.icons.loading,
        duration: 0,
        ...a,
        ui: {
          ...a.ui,
          icon:
            typeof o == `function`
              ? (e) => [`animate-spin`, o(e)]
              : [`animate-spin`, o],
        },
      });
    function d() {
      let e = i.findIndex((e) => e.id === s.id);
      e === -1 ? u(s.id) : i.splice(e, 1);
    }
    function f(t, n) {
      if (t === void 0) {
        d();
        return;
      }
      let r;
      try {
        r = _m(typeof t == `function` ? t(n) : t);
      } catch (e) {
        throw (d(), e);
      }
      let o = {
          ...Object.fromEntries(
            Object.keys(a)
              .filter((e) => e !== `id` && e !== `open`)
              .map((e) => [e, void 0]),
          ),
          icon: void 0,
          duration: void 0,
          ui: a.ui,
          ...r,
        },
        c = i.find((e) => e.id === s.id);
      c
        ? Object.assign(c, o)
        : e.value.find((e) => e.id === s.id)?.open && l(s.id, o);
    }
    return (
      t.then(
        (e) => f(r.success, e),
        (e) => f(r.error, e),
      ),
      t
    );
  }
  return { toasts: e, add: c, update: l, remove: u, clear: d, promise: f };
}
function _m(e) {
  return typeof e == `string` ? { title: e } : { ...e };
}
function vm(e) {
  if (typeof window < `u`)
    return typeof window.requestIdleCallback == `function`
      ? window.requestIdleCallback(e)
      : setTimeout(e, 1);
}
function ym(e) {
  typeof window < `u` &&
    e !== void 0 &&
    (typeof window.cancelIdleCallback == `function`
      ? window.cancelIdleCallback(e)
      : clearTimeout(e));
}
var bm = /\s+/g,
  xm = (e) => (typeof e != `string` || !e ? e : e.replace(bm, ` `).trim()),
  Sm = (...e) => {
    let t = [],
      n = (e) => {
        if (!e && e !== 0 && e !== 0n) return;
        if (Array.isArray(e)) {
          for (let t = 0, r = e.length; t < r; t++) n(e[t]);
          return;
        }
        let r = typeof e;
        if (r === `string` || r === `number` || r === `bigint`) {
          if (r === `number` && e !== e) return;
          t.push(String(e));
        } else if (r === `object`) {
          let n = Object.keys(e);
          for (let r = 0, i = n.length; r < i; r++) {
            let i = n[r];
            e[i] && t.push(i);
          }
        }
      };
    for (let t = 0, r = e.length; t < r; t++) {
      let r = e[t];
      r != null && n(r);
    }
    return t.length > 0 ? xm(t.join(` `)) : void 0;
  },
  Cm = (e) => (e === !1 ? `false` : e === !0 ? `true` : e === 0 ? `0` : e),
  wm = (e) => {
    if (!e || typeof e != `object`) return !0;
    for (let t in e) return !1;
    return !0;
  },
  Tm = (e, t) => {
    if (e === t) return !0;
    if (!e || !t) return !1;
    let n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (let i = 0; i < n.length; i++) {
      let a = n[i];
      if (!r.includes(a) || e[a] !== t[a]) return !1;
    }
    return !0;
  },
  Em = (e, t) => {
    for (let n in t)
      if (Object.prototype.hasOwnProperty.call(t, n)) {
        let r = t[n];
        e[n] = n in e ? Sm(e[n], r) : r;
      }
    return e;
  },
  Dm = (e, t) => {
    for (let n = 0; n < e.length; n++) {
      let r = e[n];
      Array.isArray(r) ? Dm(r, t) : r && t.push(r);
    }
  },
  Om = (...e) => {
    let t = [];
    Dm(e, t);
    let n = [];
    for (let e = 0; e < t.length; e++) t[e] && n.push(t[e]);
    return n;
  },
  km = (e, t) => {
    let n = {};
    for (let r in e) {
      let i = e[r];
      if (r in t) {
        let e = t[r];
        n[r] =
          Array.isArray(i) || Array.isArray(e)
            ? Om(e, i)
            : typeof i == `object` && typeof e == `object` && i && e
              ? km(i, e)
              : e + ` ` + i;
      } else n[r] = i;
    }
    for (let r in t) r in e || (n[r] = t[r]);
    return n;
  },
  Am = { twMerge: !0, twMergeConfig: {} };
function jm() {
  let e = null,
    t = {},
    n = !1;
  return {
    get cachedTwMerge() {
      return e;
    },
    set cachedTwMerge(t) {
      e = t;
    },
    get cachedTwMergeConfig() {
      return t;
    },
    set cachedTwMergeConfig(e) {
      t = e;
    },
    get didTwMergeConfigChange() {
      return n;
    },
    set didTwMergeConfigChange(e) {
      n = e;
    },
    reset() {
      ((e = null), (t = {}), (n = !1));
    },
  };
}
var Mm = jm(),
  Nm = (e) => {
    let t = (t, n) => {
      let {
          extend: r = null,
          slots: i = {},
          variants: a = {},
          compoundVariants: o = [],
          compoundSlots: s = [],
          defaultVariants: c = {},
        } = t,
        l = { ...Am, ...n },
        u = r?.base ? Sm(r.base, t?.base) : t?.base,
        d = r?.variants && !wm(r.variants) ? km(a, r.variants) : a,
        f =
          r?.defaultVariants && !wm(r.defaultVariants)
            ? { ...r.defaultVariants, ...c }
            : c;
      !wm(l.twMergeConfig) &&
        !Tm(l.twMergeConfig, Mm.cachedTwMergeConfig) &&
        ((Mm.didTwMergeConfigChange = !0),
        (Mm.cachedTwMergeConfig = l.twMergeConfig));
      let p = wm(r?.slots),
        m = wm(i) ? {} : { base: Sm(t?.base, p && r?.base), ...i },
        h = p ? m : Em({ ...r?.slots }, wm(m) ? { base: t?.base } : m),
        g = wm(r?.compoundVariants) ? o : Om(r?.compoundVariants, o),
        _ = (t) => {
          if (wm(d) && wm(i) && p) return e(u, t?.class, t?.className)(l);
          if (g && !Array.isArray(g))
            throw TypeError(
              `The "compoundVariants" prop must be an array. Received: ${typeof g}`,
            );
          if (s && !Array.isArray(s))
            throw TypeError(
              `The "compoundSlots" prop must be an array. Received: ${typeof s}`,
            );
          let n = (e, n = d, r = null, i = null) => {
              let a = n[e];
              if (!a || wm(a)) return null;
              let o = i?.[e] ?? t?.[e];
              if (o === null) return null;
              let s = Cm(o);
              if (typeof s == `object`) return null;
              let c = f?.[e];
              return a[(s ?? Cm(c)) || `false`];
            },
            r = () => {
              if (!d) return null;
              let e = Object.keys(d),
                t = [];
              for (let r = 0; r < e.length; r++) {
                let i = n(e[r], d);
                i && t.push(i);
              }
              return t;
            },
            a = (e, t) => {
              if (!d || typeof d != `object`) return null;
              let r = [];
              for (let i in d) {
                let a = n(i, d, e, t),
                  o = e === `base` && typeof a == `string` ? a : a && a[e];
                o && r.push(o);
              }
              return r;
            },
            o = {};
          for (let e in t) {
            let n = t[e];
            n !== void 0 && (o[e] = n);
          }
          let c = (e, n) => {
              let r = typeof t?.[e] == `object` ? { [e]: t[e]?.initial } : {};
              return { ...f, ...o, ...r, ...n };
            },
            m = (e = [], t) => {
              let n = [],
                r = e.length;
              for (let i = 0; i < r; i++) {
                let { class: r, className: a, ...o } = e[i],
                  s = !0,
                  l = c(null, t);
                for (let e in o) {
                  let t = o[e],
                    n = l[e];
                  if (Array.isArray(t)) {
                    if (!t.includes(n)) {
                      s = !1;
                      break;
                    }
                  } else {
                    if ((t == null || t === !1) && (n == null || n === !1))
                      continue;
                    if (n !== t) {
                      s = !1;
                      break;
                    }
                  }
                }
                s && (r && n.push(r), a && n.push(a));
              }
              return n;
            },
            _ = (t) => {
              let n = m(g, t);
              if (!Array.isArray(n)) return n;
              let r = {},
                i = e;
              for (let e = 0; e < n.length; e++) {
                let t = n[e];
                if (typeof t == `string`) r.base = i(r.base, t)(l);
                else if (typeof t == `object`)
                  for (let e in t) r[e] = i(r[e], t[e])(l);
              }
              return r;
            },
            v = (e) => {
              if (s.length < 1) return null;
              let t = {},
                n = c(null, e);
              for (let e = 0; e < s.length; e++) {
                let { slots: r = [], class: i, className: a, ...o } = s[e];
                if (!wm(o)) {
                  let e = !0;
                  for (let t in o) {
                    let r = n[t],
                      i = o[t];
                    if (
                      r === void 0 ||
                      (Array.isArray(i) ? !i.includes(r) : i !== r)
                    ) {
                      e = !1;
                      break;
                    }
                  }
                  if (!e) continue;
                }
                for (let e = 0; e < r.length; e++) {
                  let n = r[e];
                  (t[n] || (t[n] = []), t[n].push([i, a]));
                }
              }
              return t;
            };
          if (!wm(i) || !p) {
            let t = {};
            if (typeof h == `object` && !wm(h)) {
              let n = e;
              for (let e in h)
                t[e] = (t) => {
                  let r = _(t),
                    i = v(t);
                  return n(
                    h[e],
                    a(e, t),
                    r ? r[e] : void 0,
                    i ? i[e] : void 0,
                    t?.class,
                    t?.className,
                  )(l);
                };
            }
            return t;
          }
          return e(u, r(), m(g), t?.class, t?.className)(l);
        };
      return (
        (_.variantKeys = (() => {
          if (d && typeof d == `object`) return Object.keys(d);
        })()),
        (_.extend = r),
        (_.base = u),
        (_.slots = h),
        (_.variants = d),
        (_.defaultVariants = f),
        (_.compoundSlots = s),
        (_.compoundVariants = g),
        _
      );
    };
    return { tv: t, createTV: (e) => (n, r) => t(n, r ? km(e, r) : e) };
  },
  Pm = (e, t) => {
    let n = Array(e.length + t.length);
    for (let t = 0; t < e.length; t++) n[t] = e[t];
    for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
    return n;
  },
  Fm = (e, t) => ({ classGroupId: e, validator: t }),
  Im = (e = new Map(), t = null, n) => ({
    nextPart: e,
    validators: t,
    classGroupId: n,
  }),
  Lm = `-`,
  Rm = [],
  zm = `arbitrary..`,
  Bm = (e) => {
    let t = Um(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (e) => {
        if (e.startsWith(`[`) && e.endsWith(`]`)) return Hm(e);
        let n = e.split(Lm);
        return Vm(n, +(n[0] === `` && n.length > 1), t);
      },
      getConflictingClassGroupIds: (e, t) => {
        if (t) {
          let t = r[e],
            i = n[e];
          return t ? (i ? Pm(i, t) : t) : i || Rm;
        }
        return n[e] || Rm;
      },
    };
  },
  Vm = (e, t, n) => {
    if (e.length - t === 0) return n.classGroupId;
    let r = e[t],
      i = n.nextPart.get(r);
    if (i) {
      let n = Vm(e, t + 1, i);
      if (n) return n;
    }
    let a = n.validators;
    if (a === null) return;
    let o = t === 0 ? e.join(Lm) : e.slice(t).join(Lm),
      s = a.length;
    for (let e = 0; e < s; e++) {
      let t = a[e];
      if (t.validator(o)) return t.classGroupId;
    }
  },
  Hm = (e) =>
    e.slice(1, -1).indexOf(`:`) === -1
      ? void 0
      : (() => {
          let t = e.slice(1, -1),
            n = t.indexOf(`:`),
            r = t.slice(0, n);
          return r ? zm + r : void 0;
        })(),
  Um = (e) => {
    let { theme: t, classGroups: n } = e;
    return Wm(n, t);
  },
  Wm = (e, t) => {
    let n = Im();
    for (let r in e) Gm(e[r], n, r, t);
    return n;
  },
  Gm = (e, t, n, r) => {
    let i = e.length;
    for (let a = 0; a < i; a++) Km(e[a], t, n, r);
  },
  Km = (e, t, n, r) => {
    typeof e == `string`
      ? qm(e, t, n)
      : typeof e == `function`
        ? Jm(e, t, n, r)
        : Ym(e, t, n, r);
  },
  qm = (e, t, n) => {
    let r = e === `` ? t : Xm(t, e);
    r.classGroupId = n;
  },
  Jm = (e, t, n, r) => {
    Zm(e)
      ? Gm(e(r), t, n, r)
      : (t.validators === null && (t.validators = []),
        t.validators.push(Fm(n, e)));
  },
  Ym = (e, t, n, r) => {
    let i = Object.entries(e),
      a = i.length;
    for (let e = 0; e < a; e++) {
      let [a, o] = i[e];
      Gm(o, Xm(t, a), n, r);
    }
  },
  Xm = (e, t) => {
    let n = e,
      r = t.split(Lm),
      i = r.length;
    for (let e = 0; e < i; e++) {
      let t = r[e],
        i = n.nextPart.get(t);
      (i || ((i = Im()), n.nextPart.set(t, i)), (n = i));
    }
    return n;
  },
  Zm = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
  Qm = (e) => {
    if (e < 1) return { get: () => void 0, set: () => {} };
    let t = 0,
      n = Object.create(null),
      r = Object.create(null),
      i = (i, a) => {
        ((n[i] = a),
          t++,
          t > e && ((t = 0), (r = n), (n = Object.create(null))));
      };
    return {
      get(e) {
        let t = n[e];
        if (t !== void 0) return t;
        if ((t = r[e]) !== void 0) return (i(e, t), t);
      },
      set(e, t) {
        e in n ? (n[e] = t) : i(e, t);
      },
    };
  },
  $m = `!`,
  eh = `:`,
  th = [],
  nh = (e, t, n, r, i) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: n,
    maybePostfixModifierPosition: r,
    isExternal: i,
  }),
  rh = (e) => {
    let { prefix: t, experimentalParseClassName: n } = e,
      r = (e) => {
        let t = [],
          n = 0,
          r = 0,
          i = 0,
          a,
          o = e.length;
        for (let s = 0; s < o; s++) {
          let c = e[s];
          if (n === 0 && r === 0) {
            if (c === eh) {
              (t.push(e.slice(i, s)), (i = s + 1));
              continue;
            }
            if (c === `/`) {
              a = s;
              continue;
            }
          }
          if (c === `[`) n++;
          else if (c === `]`) n--;
          else if (c === `(`) r++;
          else if (c === `)`) r--;
          else if (c === `\\`) s++;
          else if (c === `"` || c === `'`)
            for (; ++s < o; ) {
              let t = e[s];
              if (t === `\\`) s++;
              else if (t === c) break;
            }
        }
        let s = t.length === 0 ? e : e.slice(i),
          c = s,
          l = !1;
        s.endsWith($m)
          ? ((c = s.slice(0, -1)), (l = !0))
          : s.startsWith($m) && ((c = s.slice(1)), (l = !0));
        let u = l && s.startsWith($m) ? 1 : 0,
          d = a && a > i ? a - i - u : void 0;
        return nh(t, l, c, d);
      };
    if (t) {
      let e = t + eh,
        n = r;
      r = (t) =>
        t.startsWith(e) ? n(t.slice(e.length)) : nh(th, !1, t, void 0, !0);
    }
    if (n) {
      let e = r;
      r = (t) => n({ className: t, parseClassName: e });
    }
    return r;
  },
  ih = (e) => {
    let t = new Map();
    return (
      e.orderSensitiveModifiers.forEach((e, n) => {
        t.set(e, 1e6 + n);
      }),
      (e) => {
        let n = [],
          r = [];
        for (let i = 0; i < e.length; i++) {
          let a = e[i],
            o = a[0] === `[`,
            s = t.has(a);
          o || s
            ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])), n.push(a))
            : r.push(a);
        }
        return (r.length > 0 && (r.sort(), n.push(...r)), n);
      }
    );
  },
  ah = (e) => ({
    cache: Qm(e.cacheSize),
    parseClassName: rh(e),
    sortModifiers: ih(e),
    postfixLookupClassGroupIds: oh(e),
    ...Bm(e),
  }),
  oh = (e) => {
    let t = Object.create(null),
      n = e.postfixLookupClassGroups;
    if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
    return t;
  },
  sh = /\s+/,
  ch = (e, t) => {
    let {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: i,
        sortModifiers: a,
        postfixLookupClassGroupIds: o,
      } = t,
      s = [],
      c = e.trim().split(sh),
      l = ``;
    for (let e = c.length - 1; e >= 0; --e) {
      let t = c[e],
        {
          isExternal: u,
          modifiers: d,
          hasImportantModifier: f,
          baseClassName: p,
          maybePostfixModifierPosition: m,
        } = n(t);
      if (u) {
        l = t + (l.length > 0 ? ` ` + l : l);
        continue;
      }
      let h = !!m,
        g;
      if (h) {
        g = r(p.substring(0, m));
        let e = g && o[g] ? r(p) : void 0;
        e && e !== g && ((g = e), (h = !1));
      } else g = r(p);
      if (!g) {
        if (!h || ((g = r(p)), !g)) {
          l = t + (l.length > 0 ? ` ` + l : l);
          continue;
        }
        h = !1;
      }
      let _ = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`),
        v = f ? _ + $m : _,
        y = v + g;
      if (s.indexOf(y) > -1) continue;
      s.push(y);
      let b = i(g, h);
      for (let e = 0; e < b.length; ++e) {
        let t = b[e];
        s.push(v + t);
      }
      l = t + (l.length > 0 ? ` ` + l : l);
    }
    return l;
  },
  lh = (...e) => {
    let t = 0,
      n,
      r,
      i = ``;
    for (; t < e.length; )
      (n = e[t++]) && (r = uh(n)) && (i && (i += ` `), (i += r));
    return i;
  },
  uh = (e) => {
    if (typeof e == `string`) return e;
    let t,
      n = ``;
    for (let r = 0; r < e.length; r++)
      e[r] && (t = uh(e[r])) && (n && (n += ` `), (n += t));
    return n;
  },
  dh = (e, ...t) => {
    let n,
      r,
      i,
      a,
      o = (o) => (
        (n = ah(t.reduce((e, t) => t(e), e()))),
        (r = n.cache.get),
        (i = n.cache.set),
        (a = s),
        s(o)
      ),
      s = (e) => {
        let t = r(e);
        if (t) return t;
        let a = ch(e, n);
        return (i(e, a), a);
      };
    return ((a = o), (...e) => a(lh(...e)));
  },
  fh = [],
  ph = (e) => {
    let t = (t) => t[e] || fh;
    return ((t.isThemeGetter = !0), (t.themeKey = e), t);
  },
  mh = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  hh = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  gh = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  _h = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  vh =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
  yh =
    /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
  bh =
    /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
  xh = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  Sh =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  Ch = (e) => gh.test(e),
  Z = (e) => !!e && !Number.isNaN(Number(e)),
  wh = (e) => !!e && Number.isInteger(Number(e)),
  Th = (e) => e.endsWith(`%`) && Z(e.slice(0, -1)),
  Eh = (e) => _h.test(e),
  Dh = () => !0,
  Oh = (e) => vh.test(e) && !yh.test(e),
  kh = (e) => bh.test(e) && !yh.test(e),
  Ah = () => !1,
  jh = (e) => xh.test(e),
  Mh = (e) => Sh.test(e),
  Nh = (e) => !Q(e) && !$(e),
  Ph = (e) =>
    e.startsWith(`@container`) &&
    ((e[10] === `/` && e[11] !== void 0) ||
      (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
      (e[11] === `n` && e[18] !== void 0 && e.startsWith(`-normal/`, 10))),
  Fh = (e) => Qh(e, ng, Ah),
  Q = (e) => mh.test(e),
  Ih = (e) => Qh(e, rg, Oh),
  Lh = (e) => Qh(e, ig, kh),
  Rh = (e) => Qh(e, ag, Z),
  zh = (e) => Qh(e, sg, Dh),
  Bh = (e) => Qh(e, og, Ah),
  Vh = (e) => Qh(e, eg, Ah),
  Hh = (e) => Qh(e, tg, Mh),
  Uh = (e) => Qh(e, cg, jh),
  $ = (e) => hh.test(e),
  Wh = (e) => $h(e, rg),
  Gh = (e) => $h(e, ig, !0),
  Kh = (e) => $h(e, og),
  qh = (e) => $h(e, eg),
  Jh = (e) => $h(e, ng),
  Yh = (e) => $h(e, tg),
  Xh = (e) => $h(e, cg, !0),
  Zh = (e) => $h(e, sg, !0),
  Qh = (e, t, n) => {
    let r = mh.exec(e);
    return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
  },
  $h = (e, t, n = !1) => {
    let r = hh.exec(e);
    return r ? (r[1] ? t(r[1]) : n) : !1;
  },
  eg = (e) => e === `position` || e === `percentage`,
  tg = (e) => e === `image` || e === `url`,
  ng = (e) => e === `length` || e === `size` || e === `bg-size`,
  rg = (e) => e === `length`,
  ig = (e) => e !== `color`,
  ag = (e) => e === `number`,
  og = (e) => e === `family-name`,
  sg = (e) => e === `number` || e === `weight`,
  cg = (e) => e === `shadow`,
  lg = () => {
    let e = ph(`color`),
      t = ph(`font`),
      n = ph(`text`),
      r = ph(`font-weight`),
      i = ph(`tracking`),
      a = ph(`leading`),
      o = ph(`breakpoint`),
      s = ph(`container`),
      c = ph(`spacing`),
      l = ph(`radius`),
      u = ph(`shadow`),
      d = ph(`inset-shadow`),
      f = ph(`text-shadow`),
      p = ph(`drop-shadow`),
      m = ph(`blur`),
      h = ph(`perspective`),
      g = ph(`aspect`),
      _ = ph(`ease`),
      v = ph(`animate`),
      y = () => [
        `auto`,
        `avoid`,
        `all`,
        `avoid-page`,
        `page`,
        `left`,
        `right`,
        `column`,
      ],
      b = () => [
        `center`,
        `top`,
        `bottom`,
        `left`,
        `right`,
        `top-left`,
        `left-top`,
        `top-right`,
        `right-top`,
        `bottom-right`,
        `right-bottom`,
        `bottom-left`,
        `left-bottom`,
      ],
      x = () => [...b(), $, Q],
      ee = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
      te = () => [`auto`, `contain`, `none`],
      S = () => [$, Q, c],
      C = () => [Ch, `full`, `auto`, ...S()],
      ne = () => [wh, `none`, `subgrid`, $, Q],
      re = () => [`auto`, { span: [`full`, wh, $, Q] }, wh, $, Q],
      w = () => [wh, `auto`, $, Q],
      T = () => [`auto`, `min`, `max`, `fr`, $, Q],
      ie = () => [
        `start`,
        `end`,
        `center`,
        `between`,
        `around`,
        `evenly`,
        `stretch`,
        `baseline`,
        `center-safe`,
        `end-safe`,
      ],
      E = () => [
        `start`,
        `end`,
        `center`,
        `stretch`,
        `center-safe`,
        `end-safe`,
      ],
      D = () => [`auto`, ...S()],
      ae = () => [
        Ch,
        `auto`,
        `full`,
        `dvw`,
        `dvh`,
        `lvw`,
        `lvh`,
        `svw`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...S(),
      ],
      O = () => [
        s,
        Ch,
        `screen`,
        `full`,
        `dvw`,
        `lvw`,
        `svw`,
        `min`,
        `max`,
        `fit`,
        ...S(),
      ],
      k = () => [
        Ch,
        `screen`,
        `full`,
        `lh`,
        `dvh`,
        `lvh`,
        `svh`,
        `min`,
        `max`,
        `fit`,
        ...S(),
      ],
      A = () => [e, $, Q],
      oe = () => [...b(), qh, Vh, { position: [$, Q] }],
      se = () => [`no-repeat`, { repeat: [``, `x`, `y`, `space`, `round`] }],
      ce = () => [`auto`, `cover`, `contain`, Jh, Fh, { size: [$, Q] }],
      le = () => [Th, Wh, Ih],
      j = () => [``, `none`, `full`, l, $, Q],
      ue = () => [``, Z, Wh, Ih],
      de = () => [`solid`, `dashed`, `dotted`, `double`],
      fe = () => [
        `normal`,
        `multiply`,
        `screen`,
        `overlay`,
        `darken`,
        `lighten`,
        `color-dodge`,
        `color-burn`,
        `hard-light`,
        `soft-light`,
        `difference`,
        `exclusion`,
        `hue`,
        `saturation`,
        `color`,
        `luminosity`,
      ],
      M = () => [Z, Th, Gh, Lh],
      pe = () => [``, `none`, m, $, Q],
      me = () => [`none`, Z, $, Q],
      he = () => [`none`, Z, $, Q],
      ge = () => [Z, $, Q],
      _e = () => [Ch, `full`, ...S()];
    return {
      cacheSize: 500,
      theme: {
        animate: [`spin`, `ping`, `pulse`, `bounce`],
        aspect: [`video`],
        blur: [Eh],
        breakpoint: [Eh],
        color: [Dh],
        container: [Eh],
        "drop-shadow": [Eh],
        ease: [`in`, `out`, `in-out`],
        font: [Nh],
        "font-weight": [
          `thin`,
          `extralight`,
          `light`,
          `normal`,
          `medium`,
          `semibold`,
          `bold`,
          `extrabold`,
          `black`,
        ],
        "inset-shadow": [Eh],
        leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
        perspective: [
          `dramatic`,
          `near`,
          `normal`,
          `midrange`,
          `distant`,
          `none`,
        ],
        radius: [Eh],
        shadow: [Eh],
        spacing: [`px`, Z],
        text: [Eh],
        "text-shadow": [Eh],
        tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`],
      },
      classGroups: {
        aspect: [{ aspect: [`auto`, `square`, Ch, Q, $, g] }],
        container: [`container`],
        "container-type": [{ "@container": [``, `normal`, `size`, $, Q] }],
        "container-named": [Ph],
        columns: [{ columns: [Z, `auto`, Q, $, s] }],
        "break-after": [{ "break-after": y() }],
        "break-before": [{ "break-before": y() }],
        "break-inside": [
          { "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`] },
        ],
        "box-decoration": [{ "box-decoration": [`slice`, `clone`] }],
        box: [{ box: [`border`, `content`] }],
        display: [
          `block`,
          `inline-block`,
          `inline`,
          `flex`,
          `inline-flex`,
          `table`,
          `inline-table`,
          `table-caption`,
          `table-cell`,
          `table-column`,
          `table-column-group`,
          `table-footer-group`,
          `table-header-group`,
          `table-row-group`,
          `table-row`,
          `flow-root`,
          `grid`,
          `inline-grid`,
          `contents`,
          `list-item`,
          `hidden`,
        ],
        sr: [`sr-only`],
        "not-sr": [`not-sr-only`],
        float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
        clear: [{ clear: [`left`, `right`, `both`, `none`, `start`, `end`] }],
        isolation: [`isolate`, `isolation-auto`],
        "object-fit": [
          { object: [`contain`, `cover`, `fill`, `none`, `scale-down`] },
        ],
        "object-position": [{ object: x() }],
        overflow: [{ overflow: ee() }],
        "overflow-x": [{ "overflow-x": ee() }],
        "overflow-y": [{ "overflow-y": ee() }],
        overscroll: [{ overscroll: te() }],
        "overscroll-x": [{ "overscroll-x": te() }],
        "overscroll-y": [{ "overscroll-y": te() }],
        position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
        inset: [{ inset: C() }],
        "inset-x": [{ "inset-x": C() }],
        "inset-y": [{ "inset-y": C() }],
        start: [{ "inset-s": C(), start: C() }],
        end: [{ "inset-e": C(), end: C() }],
        "inset-bs": [{ "inset-bs": C() }],
        "inset-be": [{ "inset-be": C() }],
        top: [{ top: C() }],
        right: [{ right: C() }],
        bottom: [{ bottom: C() }],
        left: [{ left: C() }],
        visibility: [`visible`, `invisible`, `collapse`],
        z: [{ z: [wh, `auto`, $, Q] }],
        basis: [{ basis: [Ch, `full`, `auto`, s, ...S()] }],
        "flex-direction": [
          { flex: [`row`, `row-reverse`, `col`, `col-reverse`] },
        ],
        "flex-wrap": [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
        flex: [{ flex: [Z, Ch, `auto`, `initial`, `none`, $, Q] }],
        grow: [{ grow: [``, Z, $, Q] }],
        shrink: [{ shrink: [``, Z, $, Q] }],
        order: [{ order: [wh, `first`, `last`, `none`, $, Q] }],
        "grid-cols": [{ "grid-cols": ne() }],
        "col-start-end": [{ col: re() }],
        "col-start": [{ "col-start": w() }],
        "col-end": [{ "col-end": w() }],
        "grid-rows": [{ "grid-rows": ne() }],
        "row-start-end": [{ row: re() }],
        "row-start": [{ "row-start": w() }],
        "row-end": [{ "row-end": w() }],
        "grid-flow": [
          { "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`] },
        ],
        "auto-cols": [{ "auto-cols": T() }],
        "auto-rows": [{ "auto-rows": T() }],
        gap: [{ gap: S() }],
        "gap-x": [{ "gap-x": S() }],
        "gap-y": [{ "gap-y": S() }],
        "justify-content": [{ justify: [...ie(), `normal`] }],
        "justify-items": [{ "justify-items": [...E(), `normal`] }],
        "justify-self": [{ "justify-self": [`auto`, ...E()] }],
        "align-content": [{ content: [`normal`, ...ie()] }],
        "align-items": [{ items: [...E(), { baseline: [``, `last`] }] }],
        "align-self": [{ self: [`auto`, ...E(), { baseline: [``, `last`] }] }],
        "place-content": [{ "place-content": ie() }],
        "place-items": [{ "place-items": [...E(), `baseline`] }],
        "place-self": [{ "place-self": [`auto`, ...E()] }],
        p: [{ p: S() }],
        px: [{ px: S() }],
        py: [{ py: S() }],
        ps: [{ ps: S() }],
        pe: [{ pe: S() }],
        pbs: [{ pbs: S() }],
        pbe: [{ pbe: S() }],
        pt: [{ pt: S() }],
        pr: [{ pr: S() }],
        pb: [{ pb: S() }],
        pl: [{ pl: S() }],
        m: [{ m: D() }],
        mx: [{ mx: D() }],
        my: [{ my: D() }],
        ms: [{ ms: D() }],
        me: [{ me: D() }],
        mbs: [{ mbs: D() }],
        mbe: [{ mbe: D() }],
        mt: [{ mt: D() }],
        mr: [{ mr: D() }],
        mb: [{ mb: D() }],
        ml: [{ ml: D() }],
        "space-x": [{ "space-x": S() }],
        "space-x-reverse": [`space-x-reverse`],
        "space-y": [{ "space-y": S() }],
        "space-y-reverse": [`space-y-reverse`],
        size: [{ size: ae() }],
        "inline-size": [{ inline: [`auto`, ...O()] }],
        "min-inline-size": [{ "min-inline": [`auto`, ...O()] }],
        "max-inline-size": [{ "max-inline": [`none`, ...O()] }],
        "block-size": [{ block: [`auto`, ...k()] }],
        "min-block-size": [{ "min-block": [`auto`, ...k()] }],
        "max-block-size": [{ "max-block": [`none`, ...k()] }],
        w: [{ w: [s, `screen`, ...ae()] }],
        "min-w": [{ "min-w": [s, `screen`, `none`, ...ae()] }],
        "max-w": [
          { "max-w": [s, `screen`, `none`, `prose`, { screen: [o] }, ...ae()] },
        ],
        h: [{ h: [`screen`, `lh`, ...ae()] }],
        "min-h": [{ "min-h": [`screen`, `lh`, `none`, ...ae()] }],
        "max-h": [{ "max-h": [`screen`, `lh`, `none`, ...ae()] }],
        "font-size": [{ text: [`base`, n, Wh, Ih] }],
        "font-smoothing": [`antialiased`, `subpixel-antialiased`],
        "font-style": [`italic`, `not-italic`],
        "font-weight": [{ font: [r, Zh, zh] }],
        "font-stretch": [
          {
            "font-stretch": [
              `ultra-condensed`,
              `extra-condensed`,
              `condensed`,
              `semi-condensed`,
              `normal`,
              `semi-expanded`,
              `expanded`,
              `extra-expanded`,
              `ultra-expanded`,
              Th,
              Q,
            ],
          },
        ],
        "font-family": [{ font: [Kh, Bh, t] }],
        "font-features": [{ "font-features": [Q] }],
        "fvn-normal": [`normal-nums`],
        "fvn-ordinal": [`ordinal`],
        "fvn-slashed-zero": [`slashed-zero`],
        "fvn-figure": [`lining-nums`, `oldstyle-nums`],
        "fvn-spacing": [`proportional-nums`, `tabular-nums`],
        "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
        tracking: [{ tracking: [i, $, Q] }],
        "line-clamp": [{ "line-clamp": [Z, `none`, $, Q] }],
        leading: [{ leading: [`none`, a, ...S()] }],
        "list-image": [{ "list-image": [`none`, $, Q] }],
        "list-style-position": [{ list: [`inside`, `outside`] }],
        "list-style-type": [{ list: [`disc`, `decimal`, `none`, $, Q] }],
        "text-alignment": [
          { text: [`left`, `center`, `right`, `justify`, `start`, `end`] },
        ],
        "placeholder-color": [{ placeholder: A() }],
        "text-color": [{ text: A() }],
        "text-decoration": [
          `underline`,
          `overline`,
          `line-through`,
          `no-underline`,
        ],
        "text-decoration-style": [{ decoration: [...de(), `wavy`] }],
        "text-decoration-thickness": [
          { decoration: [Z, `from-font`, `auto`, Wh, qh, Ih] },
        ],
        "text-decoration-color": [{ decoration: A() }],
        "underline-offset": [{ "underline-offset": [Z, `auto`, $, Q] }],
        "text-transform": [
          `uppercase`,
          `lowercase`,
          `capitalize`,
          `normal-case`,
        ],
        "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
        "text-wrap": [{ text: [`wrap`, `nowrap`, `balance`, `pretty`] }],
        indent: [{ indent: S() }],
        "tab-size": [{ tab: [wh, $, Q] }],
        "vertical-align": [
          {
            align: [
              `baseline`,
              `top`,
              `middle`,
              `bottom`,
              `text-top`,
              `text-bottom`,
              `sub`,
              `super`,
              $,
              Q,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              `normal`,
              `nowrap`,
              `pre`,
              `pre-line`,
              `pre-wrap`,
              `break-spaces`,
            ],
          },
        ],
        break: [{ break: [`normal`, `words`, `all`, `keep`] }],
        wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
        hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
        content: [{ content: [`none`, $, Q] }],
        "bg-attachment": [{ bg: [`fixed`, `local`, `scroll`] }],
        "bg-clip": [{ "bg-clip": [`border`, `padding`, `content`, `text`] }],
        "bg-origin": [{ "bg-origin": [`border`, `padding`, `content`] }],
        "bg-position": [{ bg: oe() }],
        "bg-repeat": [{ bg: se() }],
        "bg-size": [{ bg: ce() }],
        "bg-image": [
          {
            bg: [
              `none`,
              {
                linear: [
                  { to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`] },
                  wh,
                  $,
                  Q,
                ],
                radial: [``, $, Q],
                conic: [``, wh, $, Q],
              },
              Yh,
              Hh,
            ],
          },
        ],
        "bg-color": [{ bg: A() }],
        "gradient-from-pos": [{ from: le() }],
        "gradient-via-pos": [{ via: le() }],
        "gradient-to-pos": [{ to: le() }],
        "gradient-from": [{ from: A() }],
        "gradient-via": [{ via: A() }],
        "gradient-to": [{ to: A() }],
        rounded: [{ rounded: j() }],
        "rounded-s": [{ "rounded-s": j() }],
        "rounded-e": [{ "rounded-e": j() }],
        "rounded-t": [{ "rounded-t": j() }],
        "rounded-r": [{ "rounded-r": j() }],
        "rounded-b": [{ "rounded-b": j() }],
        "rounded-l": [{ "rounded-l": j() }],
        "rounded-ss": [{ "rounded-ss": j() }],
        "rounded-se": [{ "rounded-se": j() }],
        "rounded-ee": [{ "rounded-ee": j() }],
        "rounded-es": [{ "rounded-es": j() }],
        "rounded-tl": [{ "rounded-tl": j() }],
        "rounded-tr": [{ "rounded-tr": j() }],
        "rounded-br": [{ "rounded-br": j() }],
        "rounded-bl": [{ "rounded-bl": j() }],
        "border-w": [{ border: ue() }],
        "border-w-x": [{ "border-x": ue() }],
        "border-w-y": [{ "border-y": ue() }],
        "border-w-s": [{ "border-s": ue() }],
        "border-w-e": [{ "border-e": ue() }],
        "border-w-bs": [{ "border-bs": ue() }],
        "border-w-be": [{ "border-be": ue() }],
        "border-w-t": [{ "border-t": ue() }],
        "border-w-r": [{ "border-r": ue() }],
        "border-w-b": [{ "border-b": ue() }],
        "border-w-l": [{ "border-l": ue() }],
        "divide-x": [{ "divide-x": ue() }],
        "divide-x-reverse": [`divide-x-reverse`],
        "divide-y": [{ "divide-y": ue() }],
        "divide-y-reverse": [`divide-y-reverse`],
        "border-style": [{ border: [...de(), `hidden`, `none`] }],
        "divide-style": [{ divide: [...de(), `hidden`, `none`] }],
        "border-color": [{ border: A() }],
        "border-color-x": [{ "border-x": A() }],
        "border-color-y": [{ "border-y": A() }],
        "border-color-s": [{ "border-s": A() }],
        "border-color-e": [{ "border-e": A() }],
        "border-color-bs": [{ "border-bs": A() }],
        "border-color-be": [{ "border-be": A() }],
        "border-color-t": [{ "border-t": A() }],
        "border-color-r": [{ "border-r": A() }],
        "border-color-b": [{ "border-b": A() }],
        "border-color-l": [{ "border-l": A() }],
        "divide-color": [{ divide: A() }],
        "outline-style": [{ outline: [...de(), `none`, `hidden`] }],
        "outline-offset": [{ "outline-offset": [Z, $, Q] }],
        "outline-w": [{ outline: [``, Z, Wh, Ih] }],
        "outline-color": [{ outline: A() }],
        shadow: [{ shadow: [``, `inner`, `none`, u, Xh, Uh] }],
        "shadow-color": [{ shadow: A() }],
        "inset-shadow": [{ "inset-shadow": [`none`, d, Xh, Uh] }],
        "inset-shadow-color": [{ "inset-shadow": A() }],
        "ring-w": [{ ring: ue() }],
        "ring-w-inset": [`ring-inset`],
        "ring-color": [{ ring: A() }],
        "ring-offset-w": [{ "ring-offset": [Z, Ih] }],
        "ring-offset-color": [{ "ring-offset": A() }],
        "inset-ring-w": [{ "inset-ring": ue() }],
        "inset-ring-color": [{ "inset-ring": A() }],
        "text-shadow": [{ "text-shadow": [`none`, f, Xh, Uh] }],
        "text-shadow-color": [{ "text-shadow": A() }],
        opacity: [{ opacity: [Z, $, Q] }],
        "mix-blend": [
          { "mix-blend": [...fe(), `plus-darker`, `plus-lighter`] },
        ],
        "bg-blend": [{ "bg-blend": fe() }],
        "mask-clip": [
          {
            "mask-clip": [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`,
            ],
          },
          `mask-no-clip`,
        ],
        "mask-composite": [
          { mask: [`add`, `subtract`, `intersect`, `exclude`] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [Z] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": M() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": M() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": A() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": A() }],
        "mask-image-t-from-pos": [{ "mask-t-from": M() }],
        "mask-image-t-to-pos": [{ "mask-t-to": M() }],
        "mask-image-t-from-color": [{ "mask-t-from": A() }],
        "mask-image-t-to-color": [{ "mask-t-to": A() }],
        "mask-image-r-from-pos": [{ "mask-r-from": M() }],
        "mask-image-r-to-pos": [{ "mask-r-to": M() }],
        "mask-image-r-from-color": [{ "mask-r-from": A() }],
        "mask-image-r-to-color": [{ "mask-r-to": A() }],
        "mask-image-b-from-pos": [{ "mask-b-from": M() }],
        "mask-image-b-to-pos": [{ "mask-b-to": M() }],
        "mask-image-b-from-color": [{ "mask-b-from": A() }],
        "mask-image-b-to-color": [{ "mask-b-to": A() }],
        "mask-image-l-from-pos": [{ "mask-l-from": M() }],
        "mask-image-l-to-pos": [{ "mask-l-to": M() }],
        "mask-image-l-from-color": [{ "mask-l-from": A() }],
        "mask-image-l-to-color": [{ "mask-l-to": A() }],
        "mask-image-x-from-pos": [{ "mask-x-from": M() }],
        "mask-image-x-to-pos": [{ "mask-x-to": M() }],
        "mask-image-x-from-color": [{ "mask-x-from": A() }],
        "mask-image-x-to-color": [{ "mask-x-to": A() }],
        "mask-image-y-from-pos": [{ "mask-y-from": M() }],
        "mask-image-y-to-pos": [{ "mask-y-to": M() }],
        "mask-image-y-from-color": [{ "mask-y-from": A() }],
        "mask-image-y-to-color": [{ "mask-y-to": A() }],
        "mask-image-radial": [{ "mask-radial": [$, Q] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": M() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": M() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": A() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": A() }],
        "mask-image-radial-shape": [{ mask: [`circle`, `ellipse`] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: [`side`, `corner`], farthest: [`side`, `corner`] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": b() }],
        "mask-image-conic-pos": [{ "mask-conic": [Z] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": M() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": M() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": A() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": A() }],
        "mask-mode": [{ mask: [`alpha`, `luminance`, `match`] }],
        "mask-origin": [
          {
            "mask-origin": [
              `border`,
              `padding`,
              `content`,
              `fill`,
              `stroke`,
              `view`,
            ],
          },
        ],
        "mask-position": [{ mask: oe() }],
        "mask-repeat": [{ mask: se() }],
        "mask-size": [{ mask: ce() }],
        "mask-type": [{ "mask-type": [`alpha`, `luminance`] }],
        "mask-image": [{ mask: [`none`, $, Q] }],
        filter: [{ filter: [``, `none`, $, Q] }],
        blur: [{ blur: pe() }],
        brightness: [{ brightness: [Z, $, Q] }],
        contrast: [{ contrast: [Z, $, Q] }],
        "drop-shadow": [{ "drop-shadow": [``, `none`, p, Xh, Uh] }],
        "drop-shadow-color": [{ "drop-shadow": A() }],
        grayscale: [{ grayscale: [``, Z, $, Q] }],
        "hue-rotate": [{ "hue-rotate": [Z, $, Q] }],
        invert: [{ invert: [``, Z, $, Q] }],
        saturate: [{ saturate: [Z, $, Q] }],
        sepia: [{ sepia: [``, Z, $, Q] }],
        "backdrop-filter": [{ "backdrop-filter": [``, `none`, $, Q] }],
        "backdrop-blur": [{ "backdrop-blur": pe() }],
        "backdrop-brightness": [{ "backdrop-brightness": [Z, $, Q] }],
        "backdrop-contrast": [{ "backdrop-contrast": [Z, $, Q] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [``, Z, $, Q] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [Z, $, Q] }],
        "backdrop-invert": [{ "backdrop-invert": [``, Z, $, Q] }],
        "backdrop-opacity": [{ "backdrop-opacity": [Z, $, Q] }],
        "backdrop-saturate": [{ "backdrop-saturate": [Z, $, Q] }],
        "backdrop-sepia": [{ "backdrop-sepia": [``, Z, $, Q] }],
        "border-collapse": [{ border: [`collapse`, `separate`] }],
        "border-spacing": [{ "border-spacing": S() }],
        "border-spacing-x": [{ "border-spacing-x": S() }],
        "border-spacing-y": [{ "border-spacing-y": S() }],
        "table-layout": [{ table: [`auto`, `fixed`] }],
        caption: [{ caption: [`top`, `bottom`] }],
        transition: [
          {
            transition: [
              ``,
              `all`,
              `colors`,
              `opacity`,
              `shadow`,
              `transform`,
              `none`,
              $,
              Q,
            ],
          },
        ],
        "transition-behavior": [{ transition: [`normal`, `discrete`] }],
        duration: [{ duration: [Z, `initial`, $, Q] }],
        ease: [{ ease: [`linear`, `initial`, _, $, Q] }],
        delay: [{ delay: [Z, $, Q] }],
        animate: [{ animate: [`none`, v, $, Q] }],
        backface: [{ backface: [`hidden`, `visible`] }],
        perspective: [{ perspective: [h, $, Q] }],
        "perspective-origin": [{ "perspective-origin": x() }],
        rotate: [{ rotate: me() }],
        "rotate-x": [{ "rotate-x": me() }],
        "rotate-y": [{ "rotate-y": me() }],
        "rotate-z": [{ "rotate-z": me() }],
        scale: [{ scale: he() }],
        "scale-x": [{ "scale-x": he() }],
        "scale-y": [{ "scale-y": he() }],
        "scale-z": [{ "scale-z": he() }],
        "scale-3d": [`scale-3d`],
        skew: [{ skew: ge() }],
        "skew-x": [{ "skew-x": ge() }],
        "skew-y": [{ "skew-y": ge() }],
        transform: [{ transform: [$, Q, ``, `none`, `gpu`, `cpu`] }],
        "transform-origin": [{ origin: x() }],
        "transform-style": [{ transform: [`3d`, `flat`] }],
        translate: [{ translate: _e() }],
        "translate-x": [{ "translate-x": _e() }],
        "translate-y": [{ "translate-y": _e() }],
        "translate-z": [{ "translate-z": _e() }],
        "translate-none": [`translate-none`],
        zoom: [{ zoom: [wh, $, Q] }],
        accent: [{ accent: A() }],
        appearance: [{ appearance: [`none`, `auto`] }],
        "caret-color": [{ caret: A() }],
        "color-scheme": [
          {
            scheme: [
              `normal`,
              `dark`,
              `light`,
              `light-dark`,
              `only-dark`,
              `only-light`,
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              `auto`,
              `default`,
              `pointer`,
              `wait`,
              `text`,
              `move`,
              `help`,
              `not-allowed`,
              `none`,
              `context-menu`,
              `progress`,
              `cell`,
              `crosshair`,
              `vertical-text`,
              `alias`,
              `copy`,
              `no-drop`,
              `grab`,
              `grabbing`,
              `all-scroll`,
              `col-resize`,
              `row-resize`,
              `n-resize`,
              `e-resize`,
              `s-resize`,
              `w-resize`,
              `ne-resize`,
              `nw-resize`,
              `se-resize`,
              `sw-resize`,
              `ew-resize`,
              `ns-resize`,
              `nesw-resize`,
              `nwse-resize`,
              `zoom-in`,
              `zoom-out`,
              $,
              Q,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": [`fixed`, `content`] }],
        "pointer-events": [{ "pointer-events": [`auto`, `none`] }],
        resize: [{ resize: [`none`, ``, `y`, `x`] }],
        "scroll-behavior": [{ scroll: [`auto`, `smooth`] }],
        "scrollbar-thumb-color": [{ "scrollbar-thumb": A() }],
        "scrollbar-track-color": [{ "scrollbar-track": A() }],
        "scrollbar-gutter": [
          { "scrollbar-gutter": [`auto`, `stable`, `both`] },
        ],
        "scrollbar-w": [{ scrollbar: [`auto`, `thin`, `none`] }],
        "scroll-m": [{ "scroll-m": S() }],
        "scroll-mx": [{ "scroll-mx": S() }],
        "scroll-my": [{ "scroll-my": S() }],
        "scroll-ms": [{ "scroll-ms": S() }],
        "scroll-me": [{ "scroll-me": S() }],
        "scroll-mbs": [{ "scroll-mbs": S() }],
        "scroll-mbe": [{ "scroll-mbe": S() }],
        "scroll-mt": [{ "scroll-mt": S() }],
        "scroll-mr": [{ "scroll-mr": S() }],
        "scroll-mb": [{ "scroll-mb": S() }],
        "scroll-ml": [{ "scroll-ml": S() }],
        "scroll-p": [{ "scroll-p": S() }],
        "scroll-px": [{ "scroll-px": S() }],
        "scroll-py": [{ "scroll-py": S() }],
        "scroll-ps": [{ "scroll-ps": S() }],
        "scroll-pe": [{ "scroll-pe": S() }],
        "scroll-pbs": [{ "scroll-pbs": S() }],
        "scroll-pbe": [{ "scroll-pbe": S() }],
        "scroll-pt": [{ "scroll-pt": S() }],
        "scroll-pr": [{ "scroll-pr": S() }],
        "scroll-pb": [{ "scroll-pb": S() }],
        "scroll-pl": [{ "scroll-pl": S() }],
        "snap-align": [{ snap: [`start`, `end`, `center`, `align-none`] }],
        "snap-stop": [{ snap: [`normal`, `always`] }],
        "snap-type": [{ snap: [`none`, `x`, `y`, `both`] }],
        "snap-strictness": [{ snap: [`mandatory`, `proximity`] }],
        touch: [{ touch: [`auto`, `none`, `manipulation`] }],
        "touch-x": [{ "touch-pan": [`x`, `left`, `right`] }],
        "touch-y": [{ "touch-pan": [`y`, `up`, `down`] }],
        "touch-pz": [`touch-pinch-zoom`],
        select: [{ select: [`none`, `text`, `all`, `auto`] }],
        "will-change": [
          { "will-change": [`auto`, `scroll`, `contents`, `transform`, $, Q] },
        ],
        fill: [{ fill: [`none`, ...A()] }],
        "stroke-w": [{ stroke: [Z, Wh, Ih, Rh] }],
        stroke: [{ stroke: [`none`, ...A()] }],
        "forced-color-adjust": [{ "forced-color-adjust": [`auto`, `none`] }],
      },
      conflictingClassGroups: {
        "container-named": [`container-type`],
        overflow: [`overflow-x`, `overflow-y`],
        overscroll: [`overscroll-x`, `overscroll-y`],
        inset: [
          `inset-x`,
          `inset-y`,
          `inset-bs`,
          `inset-be`,
          `start`,
          `end`,
          `top`,
          `right`,
          `bottom`,
          `left`,
        ],
        "inset-x": [`start`, `end`, `right`, `left`],
        "inset-y": [`inset-bs`, `inset-be`, `top`, `bottom`],
        flex: [`basis`, `grow`, `shrink`],
        gap: [`gap-x`, `gap-y`],
        "place-content": [`align-content`, `justify-content`],
        "place-items": [`align-items`, `justify-items`],
        "place-self": [`align-self`, `justify-self`],
        p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
        px: [`ps`, `pe`, `pr`, `pl`],
        py: [`pbs`, `pbe`, `pt`, `pb`],
        m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
        mx: [`ms`, `me`, `mr`, `ml`],
        my: [`mbs`, `mbe`, `mt`, `mb`],
        size: [`w`, `h`],
        "fvn-normal": [
          `fvn-ordinal`,
          `fvn-slashed-zero`,
          `fvn-figure`,
          `fvn-spacing`,
          `fvn-fraction`,
        ],
        "fvn-ordinal": [`fvn-normal`],
        "fvn-slashed-zero": [`fvn-normal`],
        "fvn-figure": [`fvn-normal`],
        "fvn-spacing": [`fvn-normal`],
        "fvn-fraction": [`fvn-normal`],
        "line-clamp": [`display`, `overflow`],
        sr: `not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace`.split(
          `.`,
        ),
        "not-sr": [`sr`],
        rounded: [
          `rounded-s`,
          `rounded-e`,
          `rounded-t`,
          `rounded-r`,
          `rounded-b`,
          `rounded-l`,
          `rounded-ss`,
          `rounded-se`,
          `rounded-ee`,
          `rounded-es`,
          `rounded-tl`,
          `rounded-tr`,
          `rounded-br`,
          `rounded-bl`,
        ],
        "rounded-s": [`rounded-ss`, `rounded-es`],
        "rounded-e": [`rounded-se`, `rounded-ee`],
        "rounded-t": [`rounded-tl`, `rounded-tr`],
        "rounded-r": [`rounded-tr`, `rounded-br`],
        "rounded-b": [`rounded-br`, `rounded-bl`],
        "rounded-l": [`rounded-tl`, `rounded-bl`],
        "border-spacing": [`border-spacing-x`, `border-spacing-y`],
        "border-w": [
          `border-w-x`,
          `border-w-y`,
          `border-w-s`,
          `border-w-e`,
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-r`,
          `border-w-b`,
          `border-w-l`,
        ],
        "border-w-x": [`border-w-s`, `border-w-e`, `border-w-r`, `border-w-l`],
        "border-w-y": [
          `border-w-bs`,
          `border-w-be`,
          `border-w-t`,
          `border-w-b`,
        ],
        "border-color": [
          `border-color-x`,
          `border-color-y`,
          `border-color-s`,
          `border-color-e`,
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-r`,
          `border-color-b`,
          `border-color-l`,
        ],
        "border-color-x": [
          `border-color-s`,
          `border-color-e`,
          `border-color-r`,
          `border-color-l`,
        ],
        "border-color-y": [
          `border-color-bs`,
          `border-color-be`,
          `border-color-t`,
          `border-color-b`,
        ],
        "mask-image-x-from-pos": [
          `mask-image-r-from-pos`,
          `mask-image-l-from-pos`,
        ],
        "mask-image-x-to-pos": [`mask-image-r-to-pos`, `mask-image-l-to-pos`],
        "mask-image-x-from-color": [
          `mask-image-r-from-color`,
          `mask-image-l-from-color`,
        ],
        "mask-image-x-to-color": [
          `mask-image-r-to-color`,
          `mask-image-l-to-color`,
        ],
        "mask-image-y-from-pos": [
          `mask-image-t-from-pos`,
          `mask-image-b-from-pos`,
        ],
        "mask-image-y-to-pos": [`mask-image-t-to-pos`, `mask-image-b-to-pos`],
        "mask-image-y-from-color": [
          `mask-image-t-from-color`,
          `mask-image-b-from-color`,
        ],
        "mask-image-y-to-color": [
          `mask-image-t-to-color`,
          `mask-image-b-to-color`,
        ],
        translate: [`translate-x`, `translate-y`, `translate-none`],
        "translate-none": [
          `translate`,
          `translate-x`,
          `translate-y`,
          `translate-z`,
        ],
        "scroll-m": [
          `scroll-mx`,
          `scroll-my`,
          `scroll-ms`,
          `scroll-me`,
          `scroll-mbs`,
          `scroll-mbe`,
          `scroll-mt`,
          `scroll-mr`,
          `scroll-mb`,
          `scroll-ml`,
        ],
        "scroll-mx": [`scroll-ms`, `scroll-me`, `scroll-mr`, `scroll-ml`],
        "scroll-my": [`scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mb`],
        "scroll-p": [
          `scroll-px`,
          `scroll-py`,
          `scroll-ps`,
          `scroll-pe`,
          `scroll-pbs`,
          `scroll-pbe`,
          `scroll-pt`,
          `scroll-pr`,
          `scroll-pb`,
          `scroll-pl`,
        ],
        "scroll-px": [`scroll-ps`, `scroll-pe`, `scroll-pr`, `scroll-pl`],
        "scroll-py": [`scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pb`],
        touch: [`touch-x`, `touch-y`, `touch-pz`],
        "touch-x": [`touch`],
        "touch-y": [`touch`],
        "touch-pz": [`touch`],
      },
      conflictingClassGroupModifiers: { "font-size": [`leading`] },
      postfixLookupClassGroups: [`container-type`],
      orderSensitiveModifiers: [
        `*`,
        `**`,
        `after`,
        `backdrop`,
        `before`,
        `details-content`,
        `file`,
        `first-letter`,
        `first-line`,
        `marker`,
        `placeholder`,
        `selection`,
      ],
    };
  },
  ug = (
    e,
    {
      cacheSize: t,
      prefix: n,
      experimentalParseClassName: r,
      extend: i = {},
      override: a = {},
    },
  ) => (
    dg(e, `cacheSize`, t),
    dg(e, `prefix`, n),
    dg(e, `experimentalParseClassName`, r),
    fg(e.theme, a.theme),
    fg(e.classGroups, a.classGroups),
    fg(e.conflictingClassGroups, a.conflictingClassGroups),
    fg(e.conflictingClassGroupModifiers, a.conflictingClassGroupModifiers),
    dg(e, `postfixLookupClassGroups`, a.postfixLookupClassGroups),
    dg(e, `orderSensitiveModifiers`, a.orderSensitiveModifiers),
    pg(e.theme, i.theme),
    pg(e.classGroups, i.classGroups),
    pg(e.conflictingClassGroups, i.conflictingClassGroups),
    pg(e.conflictingClassGroupModifiers, i.conflictingClassGroupModifiers),
    mg(e, i, `postfixLookupClassGroups`),
    mg(e, i, `orderSensitiveModifiers`),
    e
  ),
  dg = (e, t, n) => {
    n !== void 0 && (e[t] = n);
  },
  fg = (e, t) => {
    if (t) for (let n in t) dg(e, n, t[n]);
  },
  pg = (e, t) => {
    if (t) for (let n in t) mg(e, t, n);
  },
  mg = (e, t, n) => {
    let r = t[n];
    r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
  },
  hg = (e, ...t) =>
    typeof e == `function` ? dh(lg, e, ...t) : dh(() => ug(lg(), e), ...t),
  gg = dh(lg),
  _g = (e) =>
    wm(e)
      ? gg
      : hg({
          ...e,
          extend: {
            theme: e.theme,
            classGroups: e.classGroups,
            conflictingClassGroupModifiers: e.conflictingClassGroupModifiers,
            conflictingClassGroups: e.conflictingClassGroups,
            ...e.extend,
          },
        }),
  vg = (e, t) => {
    let n = Sm(e);
    return !n || !(t?.twMerge ?? !0)
      ? n
      : ((!Mm.cachedTwMerge || Mm.didTwMergeConfigChange) &&
          ((Mm.didTwMergeConfigChange = !1),
          (Mm.cachedTwMerge = _g(Mm.cachedTwMergeConfig))),
        Mm.cachedTwMerge(n) || void 0);
  },
  yg =
    (...e) =>
    (t) =>
      vg(e, t),
  { createTV: bg, tv: xg } = Nm(yg),
  Sg = kd.ui?.tv,
  Cg = bg(Sg);
function wg(e) {
  if (typeof e == `function`) return e;
  if (Array.isArray(e))
    for (let t = e.length - 1; t >= 0; t--) {
      let n = wg(e[t]);
      if (n) return n;
    }
}
function Tg(e) {
  return Array.isArray(e)
    ? e.flatMap((e) => Tg(e))
    : typeof e == `function`
      ? []
      : [e];
}
function Eg(e, t, n) {
  return yg(e(n()), ...Tg(t.class), ...Tg(t.className))(Sg) ?? ``;
}
function Dg(e, t = 0) {
  if (e == null) return !0;
  let n = typeof e;
  if (n === `string` || n === `boolean`) return !0;
  if (n === `number`) return Number.isFinite(e);
  if (Array.isArray(e)) {
    if (t >= 4) return !1;
    for (let n of e) if (!Dg(n, t + 1)) return !1;
    return !0;
  }
  return !1;
}
function Og(e) {
  let t = Object.getPrototypeOf(e);
  if (t !== Object.prototype && t !== null) return;
  let n = Object.keys(e);
  if (n.length === Object.getOwnPropertyNames(e).length) {
    for (let t of n) if (!Dg(e[t])) return;
    return JSON.stringify(e);
  }
}
function kg(e) {
  let t = new Map();
  return new Proxy(e, {
    get(e, n) {
      let r = e[n];
      return typeof r == `function`
        ? (e = {}) => {
            let i = wg(e.class) ?? wg(e.className);
            if (!i) {
              let i = Og(e);
              if (i === void 0) return r(e);
              let a = t.get(n);
              a || ((a = new Map()), t.set(n, a));
              let o = a.get(i);
              return (
                o === void 0 &&
                  !a.has(i) &&
                  (a.size >= 500 && a.clear(), (o = r(e)), a.set(i, o)),
                o
              );
            }
            return Eg(i, e, () =>
              r({ ...e, class: void 0, className: void 0 }),
            );
          }
        : r;
    },
  });
}
function Ag(e) {
  return yg(e)(Sg) ?? ``;
}
function jg(e) {
  if (!e || typeof e != `object`) return e;
  let t = e.slots,
    n =
      t && typeof t == `object`
        ? Object.entries(t).filter((e) => typeof e[1] == `function`)
        : [],
    r = typeof e.base == `function` ? e.base : void 0;
  if (!n.length && !r) return e;
  let i = e.extend,
    a = { ...e },
    o,
    s = !1;
  if (
    (r &&
      ((a.base = r(Ag(i?.slots?.base ?? i?.base))),
      i?.slots?.base && ((o ??= { ...i.slots }), (o.base = ``)),
      i?.base && (s = !0)),
    n.length)
  ) {
    let e = { ...t };
    for (let [t, r] of n)
      ((e[t] = r(Ag(i?.slots?.[t]))),
        i?.slots?.[t] && ((o ??= { ...i.slots }), (o[t] = ``)));
    a.slots = e;
  }
  if (o || s) {
    let e = { ...i };
    (o && (e.slots = o), s && (e.base = ``), (a.extend = e));
  }
  return a;
}
var Mg = new WeakMap(),
  Ng = Symbol(`unmemoizable`);
function Pg(e) {
  try {
    return JSON.stringify(e, function (t, n) {
      if (this === e && t === `extend`) return;
      if (this[t] !== n) throw Ng;
      if (n === void 0) return `\0undefined`;
      let r = typeof n;
      if (
        (r === `string` && n.startsWith(`\0`)) ||
        r === `function` ||
        r === `symbol` ||
        r === `bigint` ||
        (r === `number` && !Number.isFinite(n))
      )
        throw Ng;
      if (r === `object` && n && !Array.isArray(n)) {
        let e = Object.getPrototypeOf(n);
        if (e !== Object.prototype && e !== null) throw Ng;
      }
      return n;
    });
  } catch {
    return;
  }
}
function Fg(e, t, n) {
  let r = Reflect.apply(e, t, n);
  if (r && typeof r == `object`) return kg(r);
  if (typeof r == `string`) {
    let r = n[0] ?? {},
      i = wg(r.class) ?? wg(r.className);
    if (i)
      return Eg(i, r, () =>
        Reflect.apply(e, t, [{ ...r, class: void 0, className: void 0 }]),
      );
  }
  return r;
}
function Ig(e) {
  let t = Cg(jg(e)),
    n = new Map();
  return new Proxy(t, {
    apply(e, t, r) {
      let i = r[0],
        a = r.length === 1 && i && typeof i == `object` ? Og(i) : void 0;
      if (a === void 0) return Fg(e, t, r);
      let o = n.get(a);
      return (
        o === void 0 &&
          (n.size >= 500 && n.clear(),
          (o = Fg(e, t, [JSON.parse(a)])),
          n.set(a, o)),
        o
      );
    },
  });
}
var Lg = (e) => {
    let t = e?.extend,
      n = t && typeof t == `object` ? Pg(e) : void 0;
    if (n === void 0) return Ig(e);
    let r = Mg.get(t);
    r || ((r = new Map()), Mg.set(t, r));
    let i = r.get(n);
    return (
      i === void 0 && (r.size >= 500 && r.clear(), (i = Ig(e)), r.set(n, i)),
      i
    );
  },
  Rg = {
    slots: {
      viewport: `fixed flex flex-col w-[calc(100%-2rem)] sm:w-96 z-[100] data-[expanded=true]:h-(--height) focus:outline-none`,
      base: `pointer-events-auto absolute inset-x-0 z-(--index) transform-(--transform) data-[collapsed=true]:data-[front=false]:h-(--front-height) data-[collapsed=true]:data-[front=false]:*:opacity-0 data-[front=false]:*:transition-opacity data-[front=false]:*:duration-100 data-[state=closed]:animate-[toast-closed_200ms_var(--ease-out)] data-[state=closed]:data-[collapsed=true]:data-[front=false]:animate-[toast-collapsed-closed_200ms_var(--ease-out)] motion-safe:data-[state=open]:data-[pulsing=odd]:animate-[toast-pulse-a_200ms_var(--ease-out)] motion-safe:data-[state=open]:data-[pulsing=even]:animate-[toast-pulse-b_200ms_var(--ease-out)] data-[swipe=move]:transition-none transition-[transform,translate,height] duration-200 ease-out motion-reduce:transition-none`,
    },
    variants: {
      position: {
        "top-left": { viewport: `left-4` },
        "top-center": { viewport: `left-1/2 transform -translate-x-1/2` },
        "top-right": { viewport: `right-4` },
        "bottom-left": { viewport: `left-4` },
        "bottom-center": { viewport: `left-1/2 transform -translate-x-1/2` },
        "bottom-right": { viewport: `right-4` },
      },
      swipeDirection: {
        up: `data-[swipe=end]:animate-[toast-slide-up_200ms_var(--ease-out)]`,
        right: `data-[swipe=end]:animate-[toast-slide-right_200ms_var(--ease-out)]`,
        down: `data-[swipe=end]:animate-[toast-slide-down_200ms_var(--ease-out)]`,
        left: `data-[swipe=end]:animate-[toast-slide-left_200ms_var(--ease-out)]`,
      },
    },
    compoundVariants: [
      {
        position: [`top-left`, `top-center`, `top-right`],
        class: {
          viewport: `top-4`,
          base: `top-0 data-[state=open]:animate-[toast-slide-in-from-top_200ms_var(--ease-out)]`,
        },
      },
      {
        position: [`bottom-left`, `bottom-center`, `bottom-right`],
        class: {
          viewport: `bottom-4`,
          base: `bottom-0 data-[state=open]:animate-[toast-slide-in-from-bottom_200ms_var(--ease-out)]`,
        },
      },
      {
        swipeDirection: [`left`, `right`],
        class: `data-[swipe=move]:translate-x-(--reka-toast-swipe-move-x) data-[swipe=end]:translate-x-(--reka-toast-swipe-end-x) data-[swipe=cancel]:translate-x-0`,
      },
      {
        swipeDirection: [`up`, `down`],
        class: `data-[swipe=move]:translate-y-(--reka-toast-swipe-move-y) data-[swipe=end]:translate-y-(--reka-toast-swipe-end-y) data-[swipe=cancel]:translate-y-0`,
      },
    ],
    defaultVariants: { position: `bottom-right` },
  },
  zg = `modulepreload`,
  Bg = function (e) {
    return `/` + e;
  },
  Vg = {},
  Hg = {},
  Ug = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Wg = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw (delete e[t], n);
      },
    );
    return ((e[t] = i), i);
  },
  Gg = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url);
      }
      r = o(
        t
          .map((t) => {
            t = Bg(t, n);
            let r = s(t),
              i = Ug(r);
            return Wg(Vg, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              let t = i ? e.styles : e.all,
                n = i ? Hg[r.href] : void 0;
              if (!n && t.has(r.href)) return;
              let o = document.createElement(`link`);
              if (
                ((o.rel = i ? `stylesheet` : zg),
                i || (o.as = `script`),
                (o.crossOrigin = ``),
                (o.href = r.href),
                a && o.setAttribute(`nonce`, a),
                n && delete Hg[r.href],
                n?.isConnected
                  ? n.replaceWith(o)
                  : document.head.appendChild(o),
                i)
              )
                return new Promise((e, t) => {
                  let n = (i) => {
                    (o.removeEventListener(`load`, n),
                      o.removeEventListener(`error`, n),
                      i.type === `error`
                        ? ((Hg[r.href] = o),
                          t(Error(`Unable to preload CSS for ${r}`)))
                        : e(i));
                  };
                  (o.addEventListener(`load`, n),
                    o.addEventListener(`error`, n));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  Kg = Object.assign(
    { name: `Toaster` },
    { inheritAttrs: !1 },
    {
      props: {
        position: { type: null, required: !1 },
        expand: { type: Boolean, required: !1, default: !0 },
        progress: { type: Boolean, required: !1, default: !0 },
        portal: {
          type: [Boolean, String],
          required: !1,
          skipCheck: !0,
          default: !0,
        },
        max: { type: Number, required: !1, default: 5 },
        class: { type: null, required: !1 },
        ui: { type: Object, required: !1 },
        label: { type: String, required: !1 },
        duration: { type: Number, required: !1, default: 5e3 },
        disableSwipe: { type: Boolean, required: !1 },
        swipeThreshold: { type: Number, required: !1 },
      },
      setup(e) {
        let t = fm(`toaster`, e),
          n = () => Gg(() => import(`./Toast-GWuzm7LL.js`), []),
          r = Ir(n),
          i;
        (Kr(() => {
          i = vm(() => {
            n().catch(() => {});
          });
        }),
          Yr(() => {
            ym(i);
          }));
        let { toasts: a, remove: o } = gm(),
          { t: s } = nf(),
          c = jd();
        Zn(
          mm,
          hn(() => t.max),
        );
        let l = pm(t, [`duration`, `swipeThreshold`, `disableSwipe`]),
          u = rm(hn(() => t.portal)),
          d = X(() => {
            switch (t.position) {
              case `top-center`:
                return `up`;
              case `top-right`:
              case `bottom-right`:
                return `right`;
              case `bottom-center`:
                return `down`;
              case `top-left`:
              case `bottom-left`:
                return `left`;
            }
            return `right`;
          }),
          f = X(() =>
            Lg({ extend: Rg, ...(c.ui?.toaster || {}) })({
              position: t.position,
              swipeDirection: d.value,
            }),
          );
        function p(e, t) {
          e || o(t);
        }
        let m = F(!1),
          h = F(!1),
          g = X(() => t.expand || m.value || h.value);
        function _(e) {
          h.value = e.target.matches(`:focus-visible`);
        }
        function v(e) {
          e.currentTarget.contains(e.relatedTarget) || (h.value = !1);
        }
        let y = F([]),
          b = X(() => y.value.reduce((e, { height: t }) => e + t + 16, 0)),
          x = X(() => y.value[y.value.length - 1]?.height || 0);
        function ee(e) {
          return y.value
            .slice(e + 1)
            .reduce((e, { height: t }) => e + t + 16, 0);
        }
        return (e, n) => (
          U(),
          G(
            I(Bp),
            Y(
              {
                "swipe-direction": d.value,
                label: I(t).label ?? I(s)(`toaster.label`),
              },
              I(l),
            ),
            {
              default: R(() => [
                V(e.$slots, `default`),
                (U(!0),
                W(
                  H,
                  null,
                  oi(
                    I(a),
                    (e, n) => (
                      U(),
                      G(
                        I(r),
                        Y(
                          {
                            key: e.id,
                            ref_for: !0,
                            ref_key: `refs`,
                            ref: y,
                            progress: I(t).progress,
                          },
                          { ref_for: !0 },
                          I(Vd)(e, [
                            `id`,
                            `close`,
                            `_duplicate`,
                            `_updated`,
                            `_animatedAt`,
                            `onClick`,
                          ]),
                          {
                            close: e.close,
                            "data-collapsed": !g.value,
                            "data-front": !g.value && n === I(a).length - 1,
                            "data-pulsing": e._duplicate
                              ? e._duplicate % 2 == 0
                                ? `even`
                                : `odd`
                              : void 0,
                            style: {
                              "--index": n - I(a).length + I(a).length,
                              "--before": I(a).length - 1 - n,
                              "--offset": ee(n),
                              "--scale": g.value
                                ? `1`
                                : `calc(1 - var(--before) * var(--scale-factor))`,
                              "--translate": g.value
                                ? `calc(var(--offset) * var(--translate-factor))`
                                : `calc(var(--before) * var(--gap))`,
                              "--transform": `translateY(var(--translate)) scale(var(--scale))`,
                            },
                            "data-slot": `base`,
                            class: f.value.base({
                              class: [
                                I(t).ui?.base,
                                e.onClick ? `cursor-pointer` : void 0,
                              ],
                            }),
                            "onUpdate:open": (t) => p(t, e.id),
                            onClick: (t) => e.onClick && e.onClick(e),
                          },
                        ),
                        null,
                        16,
                        [
                          `progress`,
                          `close`,
                          `data-collapsed`,
                          `data-front`,
                          `data-pulsing`,
                          `style`,
                          `class`,
                          `onUpdate:open`,
                          `onClick`,
                        ],
                      )
                    ),
                  ),
                  128,
                )),
                q(
                  I(Xp),
                  pe(Va(I(u))),
                  {
                    default: R(() => [
                      q(
                        I(Qp),
                        {
                          label: I(s)(`toaster.viewport`),
                          "data-expanded": g.value,
                          "data-slot": `viewport`,
                          class: M(
                            f.value.viewport({
                              class: [I(t).ui?.viewport, I(t).class],
                            }),
                          ),
                          style: le({
                            "--scale-factor": `0.05`,
                            "--translate-factor": I(t).position?.startsWith(
                              `top`,
                            )
                              ? `1px`
                              : `-1px`,
                            "--gap": I(t).position?.startsWith(`top`)
                              ? `16px`
                              : `-16px`,
                            "--front-height": `${x.value}px`,
                            "--height": `${b.value}px`,
                          }),
                          onMouseenter: (n[0] ||= (e) => (m.value = !0)),
                          onMouseleave: (n[1] ||= (e) => (m.value = !1)),
                          onFocusin: _,
                          onFocusout: v,
                        },
                        null,
                        8,
                        [`label`, `data-expanded`, `class`, `style`],
                      ),
                    ]),
                    _: 1,
                  },
                  16,
                ),
              ]),
              _: 3,
            },
            16,
            [`swipe-direction`, `label`],
          )
        );
      },
    },
  );
function qg() {
  let e = Gt([]),
    t = (t, i) => {
      let { props: a, defaultOpen: s, destroyOnClose: c } = i || {},
        l = Wt({
          id: Symbol(import.meta.dev ? `useOverlay` : ``),
          isOpen: !!s,
          component: $t(t),
          isMounted: !!s,
          destroyOnClose: !!c,
          originalProps: a || {},
          props: { ...a },
          resolvers: [],
        });
      return (
        e.push(l),
        {
          ...l,
          open: (e) => n(l.id, e),
          close: (e) => r(l.id, e),
          patch: (e) => o(l.id, e),
        }
      );
    },
    n = (e, t) => {
      let n = s(e);
      ((n.props = t ? { ...n.originalProps, ...t } : { ...n.originalProps }),
        (n.isOpen = !0),
        (n.isMounted = !0));
      let r = new Promise((e) => n.resolvers.push(e));
      return Object.assign(r, {
        id: e,
        isMounted: n.isMounted,
        isOpen: n.isOpen,
        result: r,
      });
    },
    r = (e, t) => {
      let n = s(e);
      n.isOpen = !1;
      for (let e of n.resolvers.splice(0)) e(t);
    },
    i = () => {
      e.forEach((e) => r(e.id));
    },
    a = (t) => {
      let n = s(t);
      if (((n.isMounted = !1), n.destroyOnClose)) {
        let n = e.findIndex((e) => e.id === t);
        e.splice(n, 1);
      }
    },
    o = (e, t) => {
      let n = s(e);
      n.props = { ...n.props, ...t };
    },
    s = (t) => {
      let n = e.find((e) => e.id === t);
      if (!n) throw Error(`Overlay not found`);
      return n;
    };
  return {
    overlays: e,
    open: n,
    close: r,
    closeAll: i,
    create: t,
    patch: o,
    unmount: a,
    isOpen: (e) => s(e).isOpen,
  };
}
var Jg = Wu(qg),
  Yg = {
    __name: `OverlayProvider`,
    setup(e) {
      let { overlays: t, unmount: n, close: r } = Jg(),
        i = X(() => t.filter((e) => e.isMounted)),
        a = (e) => {
          (r(e), n(e));
        },
        o = (e, t) => {
          r(e, t);
        };
      return (e, t) => (
        U(!0),
        W(
          H,
          null,
          oi(
            i.value,
            (e) => (
              U(),
              G(
                ri(e.component),
                Y({ key: e.id }, { ref_for: !0 }, e.props, {
                  open: e.isOpen,
                  "onUpdate:open": (t) => (e.isOpen = t),
                  onClose: (t) => o(e.id, t),
                  "onAfter:leave": (t) => a(e.id),
                }),
                null,
                16,
                [`open`, `onUpdate:open`, `onClose`, `onAfter:leave`],
              )
            ),
          ),
          128,
        )
      );
    },
  },
  Xg = Object.assign(
    { name: `App` },
    {
      props: {
        tooltip: { type: Object, required: !1 },
        toaster: { type: [Object, null], required: !1 },
        locale: { type: Object, required: !1 },
        portal: {
          type: [Boolean, String],
          required: !1,
          skipCheck: !0,
          default: `body`,
        },
        dir: { type: String, required: !1 },
        scrollBody: { type: [Boolean, Object], required: !1 },
        nonce: { type: String, required: !1 },
      },
      setup(e) {
        let t = e,
          n = Zf(X(() => ({ scrollBody: t.scrollBody, nonce: t.nonce }))),
          r = hn(() => t.tooltip),
          i = hn(() => t.toaster),
          a = Qn(tf, void 0),
          o = hn(() => {
            let e = t.locale || a?.value;
            return t.dir ? { ...(e || ef), dir: t.dir } : e;
          });
        return (
          Zn(tf, o),
          Zn(
            nm,
            hn(() => t.portal),
          ),
          (a, s) => (
            U(),
            G(
              I(Jf),
              Y(
                {
                  "use-id": () => Er(),
                  dir: t.dir || o.value?.dir,
                  locale: o.value?.code,
                },
                I(n),
              ),
              {
                default: R(() => [
                  q(
                    I(tm),
                    pe(Va(r.value)),
                    {
                      default: R(() => [
                        e.toaster === null
                          ? V(a.$slots, `default`, {}, void 0, void 0, 1)
                          : (U(),
                            G(
                              Kg,
                              pe(Y({ key: 0 }, i.value)),
                              {
                                default: R(() => [V(a.$slots, `default`)]),
                                _: 3,
                              },
                              16,
                            )),
                        q(Yg),
                      ]),
                      _: 3,
                    },
                    16,
                  ),
                ]),
                _: 3,
              },
              16,
              [`use-id`, `dir`, `locale`],
            )
          )
        );
      },
    },
  ),
  Zg = { base: `w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8` },
  Qg = {
    __name: `Container`,
    props: {
      as: { type: null, required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
    },
    setup(e) {
      let t = fm(`container`, e),
        n = jd(),
        r = X(() => Lg({ extend: Zg, ...(n.ui?.container || {}) }));
      return (e, n) => (
        U(),
        G(
          I(ap),
          {
            as: I(t).as,
            class: M(r.value({ class: [I(t).ui?.base, I(t).class] })),
          },
          { default: R(() => [V(e.$slots, `default`)]), _: 3 },
          8,
          [`as`, `class`],
        )
      );
    },
  },
  $g = {
    slots: {
      root: ``,
      top: `py-8 lg:py-12`,
      bottom: `py-8 lg:py-12`,
      container: `py-8 lg:py-4 lg:flex lg:items-center lg:justify-between lg:gap-x-3`,
      left: `flex items-center justify-center lg:justify-start lg:flex-1 gap-x-1.5 mt-3 lg:mt-0 lg:order-1`,
      center: `mt-3 lg:mt-0 lg:order-2 flex items-center justify-center`,
      right: `lg:flex-1 flex items-center justify-center lg:justify-end gap-x-1.5 lg:order-3`,
    },
  },
  e_ = {
    __name: `Footer`,
    props: {
      as: { type: null, required: !1, default: `footer` },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
    },
    setup(e) {
      let t = e,
        n = fi(),
        r = fm(`footer`, t),
        i = jd(),
        a = X(() => Lg({ extend: $g, ...(i.ui?.footer || {}) })());
      return (e, t) => (
        U(),
        G(
          I(ap),
          {
            as: I(r).as,
            "data-slot": `root`,
            class: M(a.value.root({ class: [I(r).ui?.root, I(r).class] })),
          },
          {
            default: R(() => [
              n.top
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 0,
                      "data-slot": `top`,
                      class: M(a.value.top({ class: I(r).ui?.top })),
                    },
                    [V(e.$slots, `top`)],
                    2,
                  ))
                : J(``, !0),
              q(
                Qg,
                {
                  "data-slot": `container`,
                  class: M(a.value.container({ class: I(r).ui?.container })),
                },
                {
                  default: R(() => [
                    K(
                      `div`,
                      {
                        "data-slot": `right`,
                        class: M(a.value.right({ class: I(r).ui?.right })),
                      },
                      [V(e.$slots, `right`)],
                      2,
                    ),
                    K(
                      `div`,
                      {
                        "data-slot": `center`,
                        class: M(a.value.center({ class: I(r).ui?.center })),
                      },
                      [V(e.$slots, `default`)],
                      2,
                    ),
                    K(
                      `div`,
                      {
                        "data-slot": `left`,
                        class: M(a.value.left({ class: I(r).ui?.left })),
                      },
                      [V(e.$slots, `left`)],
                      2,
                    ),
                  ]),
                  _: 3,
                },
                8,
                [`class`],
              ),
              n.bottom
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 1,
                      "data-slot": `bottom`,
                      class: M(a.value.bottom({ class: I(r).ui?.bottom })),
                    },
                    [V(e.$slots, `bottom`)],
                    2,
                  ))
                : J(``, !0),
            ]),
            _: 3,
          },
          8,
          [`as`, `class`],
        )
      );
    },
  },
  t_ = { base: `min-h-[calc(100vh-var(--ui-header-height))]` },
  n_ = {
    __name: `Main`,
    props: {
      as: { type: null, required: !1, default: `main` },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
    },
    setup(e) {
      let t = fm(`main`, e),
        n = jd(),
        r = X(() => Lg({ extend: t_, ...(n.ui?.main || {}) }));
      return (e, n) => (
        U(),
        G(
          I(ap),
          {
            as: I(t).as,
            class: M(r.value({ class: [I(t).ui?.base, I(t).class] })),
          },
          { default: R(() => [V(e.$slots, `default`)]), _: 3 },
          8,
          [`as`, `class`],
        )
      );
    },
  },
  r_ = Symbol(`nuxt-ui.avatar-group`);
function i_(e) {
  let t = Qn(r_, void 0),
    n = X(() => e.size ?? t?.value.size),
    r = X(() => e.color ?? t?.value.color);
  return (
    Zn(
      r_,
      X(() => ({ size: n.value, color: r.value })),
    ),
    { size: n, color: r }
  );
}
var a_ = {
    __name: `Icon`,
    props: {
      name: { type: null, required: !0 },
      mode: { type: String, required: !1 },
      size: { type: [String, Number], required: !1 },
      customize: { type: [Function, Boolean, null], required: !1 },
    },
    setup(e) {
      let t = e,
        n = jd();
      function r(e, t) {
        if (e !== !1) return e === !0 || e === null ? t : e;
      }
      let i = X(() => {
          let e = t.mode || n.icon?.mode;
          return e === `css` ? `style` : e;
        }),
        a = X(() => t.size || n.icon?.size),
        o = X(() => r(t.customize, n.icon?.customize)),
        s = X(() =>
          typeof t.name == `string` ? t.name.replace(/^i-/, ``) : ``,
        ),
        c = X(() => Bs(s.value));
      return (t, n) =>
        typeof e.name == `string`
          ? (U(),
            G(
              I($c),
              {
                key: 0,
                icon: s.value,
                mode: i.value,
                width: a.value,
                height: a.value,
                customise: o.value,
                ssr: c.value,
              },
              null,
              8,
              [`icon`, `mode`, `width`, `height`, `customise`, `ssr`],
            ))
          : I(qd)(e.name)
            ? J(``, !0)
            : (U(), G(ri(e.name), { key: 1 }));
    },
  },
  o_ = {
    slots: {
      root: `relative inline-flex items-center justify-center shrink-0`,
      base: `rounded-full ring ring-bg flex items-center justify-center text-inverted font-medium whitespace-nowrap`,
    },
    variants: {
      color: {
        primary: `bg-primary`,
        secondary: `bg-secondary`,
        success: `bg-success`,
        info: `bg-info`,
        warning: `bg-warning`,
        error: `bg-error`,
        neutral: `bg-inverted`,
      },
      size: {
        "3xs": `h-[4px] min-w-[4px] text-[4px]`,
        "2xs": `h-[5px] min-w-[5px] text-[5px]`,
        xs: `h-[6px] min-w-[6px] text-[6px]`,
        sm: `h-[7px] min-w-[7px] text-[7px]`,
        md: `h-[8px] min-w-[8px] text-[8px]`,
        lg: `h-[9px] min-w-[9px] text-[9px]`,
        xl: `h-[10px] min-w-[10px] text-[10px]`,
        "2xl": `h-[11px] min-w-[11px] text-[11px]`,
        "3xl": `h-[12px] min-w-[12px] text-[12px]`,
      },
      position: {
        "top-right": `top-0 right-0`,
        "bottom-right": `bottom-0 right-0`,
        "top-left": `top-0 left-0`,
        "bottom-left": `bottom-0 left-0`,
      },
      inset: { false: `` },
      standalone: { false: `absolute` },
    },
    compoundVariants: [
      {
        position: `top-right`,
        inset: !1,
        class: `-translate-y-1/2 translate-x-1/2 transform`,
      },
      {
        position: `bottom-right`,
        inset: !1,
        class: `translate-y-1/2 translate-x-1/2 transform`,
      },
      {
        position: `top-left`,
        inset: !1,
        class: `-translate-y-1/2 -translate-x-1/2 transform`,
      },
      {
        position: `bottom-left`,
        inset: !1,
        class: `translate-y-1/2 -translate-x-1/2 transform`,
      },
    ],
    defaultVariants: { size: `md`, color: `primary`, position: `top-right` },
  },
  s_ = Object.assign(
    { inheritAttrs: !1 },
    {
      __name: `Chip`,
      props: hi(
        {
          as: { type: null, required: !1 },
          text: { type: [String, Number], required: !1 },
          color: { type: null, required: !1 },
          size: { type: null, required: !1 },
          position: { type: null, required: !1 },
          inset: { type: Boolean, required: !1, default: !1 },
          standalone: { type: Boolean, required: !1, default: !1 },
          class: { type: null, required: !1 },
          ui: { type: Object, required: !1 },
        },
        { show: { type: Boolean, default: !0 }, showModifiers: {} },
      ),
      emits: [`update:show`],
      setup(e) {
        let t = e,
          n = fm(`chip`, t),
          r = Fi(e, `show`, { type: Boolean, default: !0 }),
          { size: i } = i_(t),
          a = jd(),
          o = X(() =>
            Lg({ extend: o_, ...(a.ui?.chip || {}) })({
              color: n.color,
              size: i.value ?? n.size,
              position: n.position,
              inset: n.inset,
              standalone: n.standalone,
            }),
          );
        return (e, t) => (
          U(),
          G(
            I(ap),
            {
              as: I(n).as,
              "data-slot": e.$attrs[`data-slot`] ?? `root`,
              class: M(o.value.root({ class: [I(n).ui?.root, I(n).class] })),
            },
            {
              default: R(() => [
                q(
                  I(rp),
                  pe(Va({ ...e.$attrs, "data-slot": void 0 })),
                  { default: R(() => [V(e.$slots, `default`)]), _: 3 },
                  16,
                ),
                r.value
                  ? (U(),
                    W(
                      `span`,
                      {
                        key: 0,
                        "data-slot": `base`,
                        class: M(o.value.base({ class: I(n).ui?.base })),
                      },
                      [V(e.$slots, `content`, {}, () => [Ua(N(I(n).text), 1)])],
                      2,
                    ))
                  : J(``, !0),
              ]),
              _: 3,
            },
            8,
            [`as`, `data-slot`, `class`],
          )
        );
      },
    },
  ),
  c_ = {
    slots: {
      root: `inline-flex items-center justify-center shrink-0 select-none rounded-full align-middle`,
      image: `h-full w-full rounded-[inherit] object-cover`,
      fallback: `font-medium truncate`,
      icon: `shrink-0`,
    },
    variants: {
      color: {
        primary: {
          root: `bg-primary/10`,
          fallback: `text-primary`,
          icon: `text-primary`,
        },
        secondary: {
          root: `bg-secondary/10`,
          fallback: `text-secondary`,
          icon: `text-secondary`,
        },
        success: {
          root: `bg-success/10`,
          fallback: `text-success`,
          icon: `text-success`,
        },
        info: { root: `bg-info/10`, fallback: `text-info`, icon: `text-info` },
        warning: {
          root: `bg-warning/10`,
          fallback: `text-warning`,
          icon: `text-warning`,
        },
        error: {
          root: `bg-error/10`,
          fallback: `text-error`,
          icon: `text-error`,
        },
        neutral: {
          root: `bg-elevated`,
          fallback: `text-muted`,
          icon: `text-muted`,
        },
      },
      size: {
        "3xs": { root: `size-4 text-[8px]` },
        "2xs": { root: `size-5 text-[10px]` },
        xs: { root: `size-6 text-xs` },
        sm: { root: `size-7 text-sm` },
        md: { root: `size-8 text-base` },
        lg: { root: `size-9 text-lg` },
        xl: { root: `size-10 text-xl` },
        "2xl": { root: `size-11 text-[22px]` },
        "3xl": { root: `size-12 text-2xl` },
      },
    },
    defaultVariants: { size: `md`, color: `neutral` },
  },
  l_ = Object.assign(
    { inheritAttrs: !1 },
    {
      __name: `Avatar`,
      props: {
        as: { type: null, required: !1 },
        src: { type: String, required: !1 },
        alt: { type: String, required: !1 },
        icon: { type: null, required: !1 },
        text: { type: String, required: !1 },
        size: { type: null, required: !1 },
        color: { type: null, required: !1 },
        chip: { type: [Boolean, Object], required: !1 },
        class: { type: null, required: !1 },
        style: { type: null, required: !1 },
        ui: { type: Object, required: !1 },
      },
      setup(e) {
        let t = e,
          n = fm(`avatar`, t),
          r = X(() => Xd(n.as, { root: `span` })),
          i = X(
            () =>
              n.text ||
              (n.alt || ``)
                .split(` `)
                .map((e) => e.charAt(0))
                .join(``)
                .substring(0, 2),
          ),
          a = jd(),
          { size: o, color: s } = i_(t),
          c = X(() =>
            Lg({ extend: c_, ...(a.ui?.avatar || {}) })({
              size: o.value ?? n.size,
              color: s.value ?? n.color,
            }),
          ),
          l = X(() => c.value.root({ class: [n.ui?.root, n.class] })),
          u = X(() => {
            let e = (l.value || ``)
              .split(` `)
              .find((e) => /^size-\d+$/.test(e));
            if (e) {
              let t = Number.parseFloat(e.split(`-`)[1] ?? ``);
              if (!Number.isNaN(t)) return t * 4;
            }
            return null;
          }),
          d = F(!1);
        z(
          () => n.src,
          () => {
            d.value &&= !1;
          },
        );
        function f() {
          d.value = !0;
        }
        return (e, t) => (
          U(),
          G(
            ri(I(n).chip ? s_ : I(ap)),
            Y(
              { as: r.value.root },
              I(n).chip
                ? typeof I(n).chip == `object`
                  ? { inset: !0, ...I(n).chip }
                  : { inset: !0 }
                : {},
              {
                "data-slot": e.$attrs[`data-slot`] ?? `root`,
                class: l.value,
                style: I(n).style,
              },
            ),
            {
              default: R(() => [
                I(n).src && !d.value
                  ? (U(),
                    G(
                      ri(r.value.img || I(`img`)),
                      Y(
                        {
                          key: 0,
                          src: I(n).src,
                          alt: I(n).alt,
                          width: u.value,
                          height: u.value,
                        },
                        e.$attrs,
                        {
                          "data-slot": `image`,
                          class: c.value.image({ class: I(n).ui?.image }),
                          onError: f,
                        },
                      ),
                      null,
                      16,
                      [`src`, `alt`, `width`, `height`, `class`],
                    ))
                  : (U(),
                    G(
                      I(rp),
                      pe(Y({ key: 1 }, { ...e.$attrs, "data-slot": void 0 })),
                      {
                        default: R(() => [
                          V(e.$slots, `default`, {}, () => [
                            I(n).icon
                              ? (U(),
                                G(
                                  a_,
                                  {
                                    key: 0,
                                    name: I(n).icon,
                                    "data-slot": `icon`,
                                    class: M(
                                      c.value.icon({ class: I(n).ui?.icon }),
                                    ),
                                  },
                                  null,
                                  8,
                                  [`name`, `class`],
                                ))
                              : (U(),
                                W(
                                  `span`,
                                  {
                                    key: 1,
                                    "data-slot": `fallback`,
                                    class: M(
                                      c.value.fallback({
                                        class: I(n).ui?.fallback,
                                      }),
                                    ),
                                  },
                                  N(i.value || `\xA0`),
                                  3,
                                )),
                          ]),
                        ]),
                        _: 3,
                      },
                      16,
                    )),
              ]),
              _: 3,
            },
            16,
            [`as`, `data-slot`, `class`, `style`],
          )
        );
      },
    },
  ),
  u_ = {
    slots: {
      root: `flex gap-1.5`,
      item: `group relative flex flex-1 gap-3`,
      container: `relative flex items-center gap-1.5`,
      indicator: `group-data-[state=completed]:text-inverted group-data-[state=active]:text-inverted text-muted`,
      separator: `flex-1 rounded-full bg-elevated`,
      wrapper: `w-full`,
      date: `text-dimmed text-xs/5`,
      title: `font-medium text-highlighted text-sm`,
      description: `text-muted text-wrap text-sm`,
    },
    variants: {
      orientation: {
        horizontal: {
          root: `flex-row w-full`,
          item: `flex-col`,
          separator: `h-0.5`,
        },
        vertical: {
          root: `flex-col`,
          container: `flex-col`,
          separator: `w-0.5`,
        },
      },
      color: {
        primary: {
          indicator: `group-data-[state=completed]:bg-primary group-data-[state=active]:bg-primary`,
        },
        secondary: {
          indicator: `group-data-[state=completed]:bg-secondary group-data-[state=active]:bg-secondary`,
        },
        success: {
          indicator: `group-data-[state=completed]:bg-success group-data-[state=active]:bg-success`,
        },
        info: {
          indicator: `group-data-[state=completed]:bg-info group-data-[state=active]:bg-info`,
        },
        warning: {
          indicator: `group-data-[state=completed]:bg-warning group-data-[state=active]:bg-warning`,
        },
        error: {
          indicator: `group-data-[state=completed]:bg-error group-data-[state=active]:bg-error`,
        },
        neutral: {
          indicator: `group-data-[state=completed]:bg-inverted group-data-[state=active]:bg-inverted`,
        },
      },
      size: {
        "3xs": ``,
        "2xs": ``,
        xs: ``,
        sm: ``,
        md: ``,
        lg: ``,
        xl: ``,
        "2xl": ``,
        "3xl": ``,
      },
      reverse: { true: `` },
    },
    compoundVariants: [
      {
        color: `primary`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-primary` },
      },
      {
        color: `secondary`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-secondary` },
      },
      {
        color: `success`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-success` },
      },
      {
        color: `info`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-info` },
      },
      {
        color: `warning`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-warning` },
      },
      {
        color: `error`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-error` },
      },
      {
        color: `primary`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-primary group-data-[state=completed]:bg-primary`,
        },
      },
      {
        color: `secondary`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-secondary group-data-[state=completed]:bg-secondary`,
        },
      },
      {
        color: `success`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-success group-data-[state=completed]:bg-success`,
        },
      },
      {
        color: `info`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-info group-data-[state=completed]:bg-info`,
        },
      },
      {
        color: `warning`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-warning group-data-[state=completed]:bg-warning`,
        },
      },
      {
        color: `error`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-error group-data-[state=completed]:bg-error`,
        },
      },
      {
        color: `neutral`,
        reverse: !1,
        class: { separator: `group-data-[state=completed]:bg-inverted` },
      },
      {
        color: `neutral`,
        reverse: !0,
        class: {
          separator: `group-data-[state=active]:bg-inverted group-data-[state=completed]:bg-inverted`,
        },
      },
      { orientation: `horizontal`, size: `3xs`, class: { wrapper: `pe-4.5` } },
      { orientation: `horizontal`, size: `2xs`, class: { wrapper: `pe-5` } },
      { orientation: `horizontal`, size: `xs`, class: { wrapper: `pe-5.5` } },
      { orientation: `horizontal`, size: `sm`, class: { wrapper: `pe-6` } },
      { orientation: `horizontal`, size: `md`, class: { wrapper: `pe-6.5` } },
      { orientation: `horizontal`, size: `lg`, class: { wrapper: `pe-7` } },
      { orientation: `horizontal`, size: `xl`, class: { wrapper: `pe-7.5` } },
      { orientation: `horizontal`, size: `2xl`, class: { wrapper: `pe-8` } },
      { orientation: `horizontal`, size: `3xl`, class: { wrapper: `pe-8.5` } },
      {
        orientation: `vertical`,
        size: `3xs`,
        class: { wrapper: `-mt-0.5 pb-4.5` },
      },
      { orientation: `vertical`, size: `2xs`, class: { wrapper: `pb-5` } },
      {
        orientation: `vertical`,
        size: `xs`,
        class: { wrapper: `mt-0.5 pb-5.5` },
      },
      { orientation: `vertical`, size: `sm`, class: { wrapper: `mt-1 pb-6` } },
      {
        orientation: `vertical`,
        size: `md`,
        class: { wrapper: `mt-1.5 pb-6.5` },
      },
      { orientation: `vertical`, size: `lg`, class: { wrapper: `mt-2 pb-7` } },
      {
        orientation: `vertical`,
        size: `xl`,
        class: { wrapper: `mt-2.5 pb-7.5` },
      },
      { orientation: `vertical`, size: `2xl`, class: { wrapper: `mt-3 pb-8` } },
      {
        orientation: `vertical`,
        size: `3xl`,
        class: { wrapper: `mt-3.5 pb-8.5` },
      },
    ],
    defaultVariants: { size: `md`, color: `primary` },
  },
  d_ = [`data-state`, `onClick`],
  f_ = {
    __name: `Timeline`,
    props: hi(
      {
        as: { type: null, required: !1 },
        items: { type: Array, required: !0 },
        size: { type: null, required: !1 },
        color: { type: null, required: !1 },
        orientation: { type: null, required: !1, default: `vertical` },
        valueKey: { type: null, required: !1, default: `value` },
        defaultValue: { type: [String, Number], required: !1 },
        reverse: { type: Boolean, required: !1 },
        class: { type: null, required: !1 },
        ui: { type: Object, required: !1 },
      },
      { modelValue: { type: [String, Number] }, modelModifiers: {} },
    ),
    emits: hi([`select`], [`update:modelValue`]),
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = fi(),
        a = fm(`timeline`, n),
        o = Fi(e, `modelValue`),
        s = jd(),
        c = X(() =>
          Lg({ extend: u_, ...(s.ui?.timeline || {}) })({
            orientation: a.orientation,
            size: a.size,
            color: a.color,
            reverse: a.reverse,
          }),
        ),
        l = X(() => {
          let e = o.value ?? a.defaultValue;
          return typeof e == `string`
            ? (a.items.findIndex((t) => Hd(t, a.valueKey) === e) ?? -1)
            : a.reverse
              ? e == null
                ? -1
                : a.items.length - 1 - e
              : (e ?? -1);
        });
      function u(e) {
        if (l.value !== -1)
          return e === l.value
            ? `active`
            : a.reverse
              ? e > l.value
                ? `completed`
                : void 0
              : e < l.value
                ? `completed`
                : void 0;
      }
      function d(e, t) {
        r(`select`, e, t);
      }
      return (e, t) => (
        U(),
        G(
          I(ap),
          {
            as: I(a).as,
            "data-orientation": I(a).orientation,
            "data-slot": `root`,
            class: M(c.value.root({ class: [I(a).ui?.root, I(a).class] })),
          },
          {
            default: R(() => [
              (U(!0),
              W(
                H,
                null,
                oi(
                  I(a).items,
                  (t, n) => (
                    U(),
                    W(
                      `div`,
                      {
                        key: n,
                        "data-slot": `item`,
                        class: M(
                          c.value.item({
                            class: [I(a).ui?.item, t.ui?.item, t.class],
                          }),
                        ),
                        "data-state": u(n),
                        onClick: (e) => d(e, t),
                      },
                      [
                        K(
                          `div`,
                          {
                            "data-slot": `container`,
                            class: M(
                              c.value.container({
                                class: [I(a).ui?.container, t.ui?.container],
                              }),
                            ),
                          },
                          [
                            q(
                              l_,
                              Y(
                                { size: I(a).size, icon: t.icon },
                                { ref_for: !0 },
                                typeof t.avatar == `object` ? t.avatar : {},
                                {
                                  "data-slot": `indicator`,
                                  class: c.value.indicator({
                                    class: [
                                      I(a).ui?.indicator,
                                      t.ui?.indicator,
                                    ],
                                  }),
                                  ui: {
                                    icon: `text-inherit`,
                                    fallback: `text-inherit`,
                                  },
                                },
                              ),
                              {
                                default: R(() => [
                                  V(
                                    e.$slots,
                                    t.slot
                                      ? `${t.slot}-indicator`
                                      : `indicator`,
                                    { item: t },
                                  ),
                                ]),
                                _: 2,
                              },
                              1040,
                              [`size`, `icon`, `class`],
                            ),
                            n < I(a).items.length - 1
                              ? (U(),
                                G(
                                  I(jp),
                                  {
                                    key: 0,
                                    "data-slot": `separator`,
                                    class: M(
                                      c.value.separator({
                                        class: [
                                          I(a).ui?.separator,
                                          t.ui?.separator,
                                        ],
                                      }),
                                    ),
                                    orientation: I(a).orientation,
                                  },
                                  null,
                                  8,
                                  [`class`, `orientation`],
                                ))
                              : J(``, !0),
                          ],
                          2,
                        ),
                        K(
                          `div`,
                          {
                            "data-slot": `wrapper`,
                            class: M(
                              c.value.wrapper({
                                class: [I(a).ui?.wrapper, t.ui?.wrapper],
                              }),
                            ),
                          },
                          [
                            V(
                              e.$slots,
                              t.slot ? `${t.slot}-wrapper` : `wrapper`,
                              { item: t },
                              () => [
                                t.date || i[t.slot ? `${t.slot}-date` : `date`]
                                  ? (U(),
                                    W(
                                      `div`,
                                      {
                                        key: 0,
                                        "data-slot": `date`,
                                        class: M(
                                          c.value.date({
                                            class: [I(a).ui?.date, t.ui?.date],
                                          }),
                                        ),
                                      },
                                      [
                                        V(
                                          e.$slots,
                                          t.slot ? `${t.slot}-date` : `date`,
                                          { item: t },
                                          () => [Ua(N(t.date), 1)],
                                        ),
                                      ],
                                      2,
                                    ))
                                  : J(``, !0),
                                t.title ||
                                i[t.slot ? `${t.slot}-title` : `title`]
                                  ? (U(),
                                    W(
                                      `div`,
                                      {
                                        key: 1,
                                        "data-slot": `title`,
                                        class: M(
                                          c.value.title({
                                            class: [
                                              I(a).ui?.title,
                                              t.ui?.title,
                                            ],
                                          }),
                                        ),
                                      },
                                      [
                                        V(
                                          e.$slots,
                                          t.slot ? `${t.slot}-title` : `title`,
                                          { item: t },
                                          () => [Ua(N(t.title), 1)],
                                        ),
                                      ],
                                      2,
                                    ))
                                  : J(``, !0),
                                t.description ||
                                i[
                                  t.slot
                                    ? `${t.slot}-description`
                                    : `description`
                                ]
                                  ? (U(),
                                    W(
                                      `div`,
                                      {
                                        key: 2,
                                        "data-slot": `description`,
                                        class: M(
                                          c.value.description({
                                            class: [
                                              I(a).ui?.description,
                                              t.ui?.description,
                                            ],
                                          }),
                                        ),
                                      },
                                      [
                                        V(
                                          e.$slots,
                                          t.slot
                                            ? `${t.slot}-description`
                                            : `description`,
                                          { item: t },
                                          () => [Ua(N(t.description), 1)],
                                        ),
                                      ],
                                      2,
                                    ))
                                  : J(``, !0),
                              ],
                            ),
                          ],
                          2,
                        ),
                      ],
                      10,
                      d_,
                    )
                  ),
                ),
                128,
              )),
            ]),
            _: 3,
          },
          8,
          [`as`, `data-orientation`, `class`],
        )
      );
    },
  },
  p_ = {
    slots: {
      root: `rounded-lg overflow-hidden`,
      header: `p-4 sm:px-6`,
      title: `text-highlighted font-semibold`,
      description: `mt-1 text-muted text-sm`,
      body: `p-4 sm:p-6`,
      footer: `p-4 sm:px-6`,
    },
    variants: {
      variant: {
        solid: {
          root: `bg-inverted text-inverted`,
          title: `text-inverted`,
          description: `text-dimmed`,
        },
        outline: {
          root: `bg-default ring ring-default divide-y divide-default`,
        },
        soft: { root: `bg-elevated/50 divide-y divide-default` },
        subtle: {
          root: `bg-elevated/50 ring ring-default divide-y divide-default`,
        },
      },
    },
    defaultVariants: { variant: `outline` },
  },
  m_ = {
    __name: `Card`,
    props: {
      as: { type: null, required: !1 },
      title: { type: String, required: !1 },
      description: { type: String, required: !1 },
      variant: { type: null, required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
    },
    setup(e) {
      let t = e,
        n = fi(),
        r = fm(`card`, t),
        i = jd(),
        a = X(() => Xd(r.as, { root: `div`, title: `div` })),
        o = X(() =>
          Lg({ extend: p_, ...(i.ui?.card || {}) })({ variant: r.variant }),
        );
      return (e, t) => (
        U(),
        G(
          I(ap),
          {
            as: a.value.root,
            "data-slot": `root`,
            class: M(o.value.root({ class: [I(r).ui?.root, I(r).class] })),
          },
          {
            default: R(() => [
              n.header ||
              I(r).title ||
              n.title ||
              I(r).description ||
              n.description
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 0,
                      "data-slot": `header`,
                      class: M(o.value.header({ class: I(r).ui?.header })),
                    },
                    [
                      V(e.$slots, `header`, {}, () => [
                        I(r).title || n.title
                          ? (U(),
                            G(
                              I(ap),
                              {
                                key: 0,
                                as: a.value.title,
                                "data-slot": `title`,
                                class: M(
                                  o.value.title({ class: I(r).ui?.title }),
                                ),
                              },
                              {
                                default: R(() => [
                                  V(e.$slots, `title`, {}, () => [
                                    Ua(N(I(r).title), 1),
                                  ]),
                                ]),
                                _: 3,
                              },
                              8,
                              [`as`, `class`],
                            ))
                          : J(``, !0),
                        I(r).description || n.description
                          ? (U(),
                            W(
                              `div`,
                              {
                                key: 1,
                                "data-slot": `description`,
                                class: M(
                                  o.value.description({
                                    class: I(r).ui?.description,
                                  }),
                                ),
                              },
                              [
                                V(e.$slots, `description`, {}, () => [
                                  Ua(N(I(r).description), 1),
                                ]),
                              ],
                              2,
                            ))
                          : J(``, !0),
                      ]),
                    ],
                    2,
                  ))
                : J(``, !0),
              n.default
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 1,
                      "data-slot": `body`,
                      class: M(o.value.body({ class: I(r).ui?.body })),
                    },
                    [V(e.$slots, `default`)],
                    2,
                  ))
                : J(``, !0),
              n.footer
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 2,
                      "data-slot": `footer`,
                      class: M(o.value.footer({ class: I(r).ui?.footer })),
                    },
                    [V(e.$slots, `footer`)],
                    2,
                  ))
                : J(``, !0),
            ]),
            _: 3,
          },
          8,
          [`as`, `class`],
        )
      );
    },
  };
function h_(e) {
  let t = jd(),
    n = X(() => L(e)),
    r = X(
      () =>
        (n.value.icon && n.value.leading) ||
        (n.value.icon && !n.value.trailing) ||
        (n.value.loading && !n.value.trailing) ||
        !!n.value.leadingIcon,
    );
  return {
    isLeading: r,
    isTrailing: X(
      () =>
        (n.value.icon && n.value.trailing) ||
        (n.value.loading && n.value.trailing && !r.value) ||
        (!!n.value.trailingIcon && n.value.trailing !== !1),
    ),
    leadingIconName: X(() =>
      n.value.loading
        ? n.value.loadingIcon || t.ui.icons.loading
        : n.value.leadingIcon || n.value.icon,
    ),
    trailingIconName: X(() =>
      n.value.loading && !r.value
        ? n.value.loadingIcon || t.ui.icons.loading
        : n.value.trailingIcon || n.value.icon,
    ),
  };
}
var g_ = Symbol(`nuxt-ui.field-group`);
function __(e) {
  let t = Qn(g_, void 0);
  return {
    orientation: X(() => t?.value.orientation),
    size: X(() => e?.size ?? t?.value.size),
  };
}
var v_ = Symbol(`nuxt-ui.form-options`),
  y_ = Symbol(`nuxt-ui.form-events`),
  b_ = Symbol(`nuxt-ui.form-state`),
  x_ = Symbol(`nuxt-ui.form-field`),
  S_ = Symbol(`nuxt-ui.input-id`),
  C_ = Symbol(`nuxt-ui.form-inputs`),
  w_ = Symbol(`nuxt-ui.form-loading`),
  T_ = Symbol(`nuxt-ui.form-errors`);
function E_(e, t) {
  let n = Qn(v_, void 0),
    r = Qn(y_, void 0),
    i = Qn(x_, void 0),
    a = Qn(S_, void 0);
  (Zn(x_, void 0),
    i &&
      a &&
      (t?.bind === !1 ? (a.value = void 0) : e?.id && (a.value = e?.id)));
  function o(e, t, n) {
    r && i && t && r.emit({ type: e, name: t, ...n });
  }
  function s() {
    o(`blur`, i?.value.name);
  }
  function c() {
    o(`focus`, i?.value.name);
  }
  function l() {
    o(`change`, i?.value.name);
  }
  let u = !1;
  ke() &&
    Ae(() => {
      u = !0;
    });
  let d = Ku(
    () => {
      u ||
        o(`input`, i?.value.name, {
          eager: !t?.deferInputValidation || i?.value.eagerValidation,
          track: !1,
        });
    },
    i?.value.validateOnInputDelay ?? n?.value.validateOnInputDelay ?? 0,
  );
  function f() {
    return (o(`input`, i?.value.name, { validate: !1 }), d());
  }
  return {
    id: X(() => e?.id ?? a?.value),
    labelId: X(() => i?.value.labelId),
    name: X(() => e?.name ?? i?.value.name),
    size: X(() => e?.size ?? i?.value.size),
    color: X(() => (i?.value.error ? `error` : e?.color)),
    highlight: X(() => (i?.value.error ? !0 : e?.highlight || void 0)),
    disabled: X(() => n?.value.disabled || e?.disabled || void 0),
    emitFormBlur: s,
    emitFormInput: f,
    emitFormChange: l,
    emitFormFocus: c,
    ariaAttrs: X(() => {
      if (!i?.value) return;
      let e =
          [`error`, `hint`, `description`, `help`]
            .filter((e) => i?.value?.[e])
            .map((e) => `${i?.value.ariaId}-${e}`) || [],
        t = { "aria-invalid": !!i?.value.error };
      return (e.length > 0 && (t[`aria-describedby`] = e.join(` `)), t);
    }),
  };
}
var D_ =
  `active.activeClass.ariaCurrentValue.as.disabled.download.exact.exactActiveClass.exactHash.exactQuery.external.form.formaction.formenctype.formmethod.formnovalidate.formtarget.href.hreflang.inactiveClass.locale.media.noPrefetch.noRel.onClick.ping.prefetch.prefetchOn.prefetchedClass.referrerpolicy.rel.replace.target.title.to.trailingSlash.type.viewTransition`.split(
    `.`,
  );
new Set(D_);
var O_ = (e, { attrs: t, slots: n }) => {
  let r = n.default?.({
    ...t,
    as: e.as,
    type: e.type,
    disabled: e.disabled,
    active: e.active ?? !1,
    isExternal: !1,
  });
  return r?.length === 1 ? r[0] : r;
};
((O_.props = [`as`, `type`, `disabled`, `active`, `custom`]),
  (O_.inheritAttrs = !1));
var k_ = {
    __name: `LinkBase`,
    props: {
      as: { type: String, required: !1, default: `button` },
      type: { type: String, required: !1, default: `button` },
      disabled: { type: Boolean, required: !1 },
      onClick: { type: [Function, Array], required: !1 },
      href: { type: [String, null], required: !1 },
      navigate: { type: Function, required: !1 },
      target: { type: [String, Object, null], required: !1 },
      rel: { type: [String, Object, null], required: !1 },
      active: { type: Boolean, required: !1 },
      isExternal: { type: Boolean, required: !1 },
    },
    setup(e) {
      let t = e;
      function n(e) {
        if (t.disabled) {
          (e.stopPropagation(), e.preventDefault());
          return;
        }
        let n = [];
        if (t.onClick)
          for (let r of Array.isArray(t.onClick) ? t.onClick : [t.onClick])
            n.push(r(e));
        return (
          t.href && t.navigate && !t.isExternal && t.navigate(e),
          Promise.all(n)
        );
      }
      return (t, r) => (
        U(),
        G(
          I(ap),
          Y(
            e.href
              ? {
                  as: `a`,
                  href: e.disabled ? void 0 : e.href,
                  "aria-disabled": e.disabled ? `true` : void 0,
                  role: e.disabled ? `link` : void 0,
                  tabindex: e.disabled ? -1 : void 0,
                }
              : e.as === `button` || I(Yd)(e.as)
                ? { as: `button`, type: e.type, disabled: e.disabled }
                : { as: e.as },
            { rel: e.rel, target: e.target, onClick: n },
          ),
          { default: R(() => [V(t.$slots, `default`)]), _: 3 },
          16,
          [`rel`, `target`],
        )
      );
    },
  },
  A_ = {
    base: `outline-primary/25 focus-visible:outline-3 rounded-md`,
    variants: {
      active: { true: `text-primary`, false: `text-muted` },
      disabled: { true: `cursor-not-allowed opacity-75` },
    },
    compoundVariants: [
      {
        active: !1,
        disabled: !1,
        class: [`hover:text-default`, `transition-colors`],
      },
    ],
  },
  j_ = Object.assign(
    { inheritAttrs: !1 },
    {
      __name: `Link`,
      props: {
        as: { type: null, required: !1, default: `button` },
        type: { type: null, required: !1, default: `button` },
        disabled: { type: Boolean, required: !1 },
        active: { type: Boolean, required: !1, default: void 0 },
        exact: { type: Boolean, required: !1 },
        exactQuery: { type: [Boolean, String], required: !1 },
        exactHash: { type: Boolean, required: !1 },
        inactiveClass: { type: String, required: !1 },
        activeClass: { type: String, required: !1 },
        ariaCurrentValue: { type: String, required: !1, default: `page` },
        custom: { type: Boolean, required: !1 },
        raw: { type: Boolean, required: !1 },
        class: { type: null, required: !1 },
        to: { type: String, required: !1 },
        href: { type: String, required: !1 },
        external: { type: Boolean, required: !1 },
        target: { type: [String, Object, null], required: !1 },
        rel: { type: [String, Object, null], required: !1 },
        noRel: { type: Boolean, required: !1 },
      },
      setup(e) {
        let t = e,
          n = jd(),
          r = X(() =>
            Lg({
              extend: A_,
              ...Fd(
                {
                  variants: {
                    active: {
                      true: Kd(
                        n.ui?.link?.variants?.active?.true,
                        t.activeClass,
                      ),
                      false: Kd(
                        n.ui?.link?.variants?.active?.false,
                        t.inactiveClass,
                      ),
                    },
                  },
                },
                n.ui?.link || {},
              ),
            }),
          ),
          i = X(() => t.to ?? t.href),
          a = X(() =>
            t.target === `_blank` || t.external
              ? !0
              : i.value
                ? Bd(i.value, { acceptRelative: !0 })
                : !1,
          ),
          o = X(() => !!t.target && t.target !== `_self`),
          s = X(() => t.active !== void 0 && t.active),
          c = X(() => {
            let e = s.value;
            return t.raw
              ? [t.class, e ? t.activeClass : t.inactiveClass]
              : r.value({ class: t.class, active: e, disabled: t.disabled });
          }),
          l = X(() =>
            t.noRel
              ? null
              : t.rel === void 0
                ? a.value || o.value
                  ? `noopener noreferrer`
                  : null
                : t.rel || null,
          ),
          u = Qn(`nuxtui:router`, void 0),
          d = u
            ? (e) => {
                u(e, {
                  href: i.value || ``,
                  external: a.value,
                  target: t.target || (a.value ? `_blank` : void 0),
                });
              }
            : void 0;
        return (t, n) =>
          e.custom
            ? (U(),
              G(
                I(rp),
                { key: 0 },
                {
                  default: R(() => [
                    V(
                      t.$slots,
                      `default`,
                      pe(
                        Va({
                          ...t.$attrs,
                          as: e.as,
                          type: e.type,
                          disabled: e.disabled,
                          href: i.value,
                          navigate: I(d),
                          rel: l.value,
                          target: e.target || (a.value ? `_blank` : void 0),
                          isExternal: a.value,
                          active: s.value,
                        }),
                      ),
                    ),
                  ]),
                  _: 3,
                },
              ))
            : (U(),
              G(
                k_,
                Y(
                  { key: 1 },
                  {
                    ...t.$attrs,
                    as: e.as,
                    type: e.type,
                    disabled: e.disabled,
                    href: i.value,
                    navigate: I(d),
                    rel: l.value,
                    target: e.target || (a.value ? `_blank` : void 0),
                    isExternal: a.value,
                  },
                  { class: c.value },
                ),
                {
                  default: R(() => [
                    V(t.$slots, `default`, { active: s.value }),
                  ]),
                  _: 3,
                },
                16,
                [`class`],
              ));
      },
    },
  ),
  M_ = {
    slots: {
      base: [
        `rounded-md font-medium inline-flex items-center disabled:cursor-not-allowed aria-disabled:cursor-not-allowed disabled:opacity-75 aria-disabled:opacity-75`,
        `transition-colors`,
      ],
      label: `truncate`,
      leadingIcon: `shrink-0`,
      leadingAvatar: `shrink-0`,
      leadingAvatarSize: ``,
      trailingIcon: `shrink-0`,
    },
    variants: {
      fieldGroup: {
        horizontal: `not-only:first:rounded-e-none not-only:last:rounded-s-none not-last:not-first:rounded-none focus-visible:z-[1]`,
        vertical: `not-only:first:rounded-b-none not-only:last:rounded-t-none not-last:not-first:rounded-none focus-visible:z-[1]`,
      },
      color: {
        primary: ``,
        secondary: ``,
        success: ``,
        info: ``,
        warning: ``,
        error: ``,
        neutral: ``,
      },
      variant: {
        solid: ``,
        outline: ``,
        soft: ``,
        subtle: ``,
        ghost: ``,
        link: ``,
      },
      size: {
        xs: {
          base: `px-2 py-1 text-xs gap-1`,
          leadingIcon: `size-4`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-4`,
        },
        sm: {
          base: `px-2.5 py-1.5 text-xs gap-1.5`,
          leadingIcon: `size-4`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-4`,
        },
        md: {
          base: `px-2.5 py-1.5 text-sm gap-1.5`,
          leadingIcon: `size-5`,
          leadingAvatarSize: `2xs`,
          trailingIcon: `size-5`,
        },
        lg: {
          base: `px-3 py-2 text-sm gap-2`,
          leadingIcon: `size-5`,
          leadingAvatarSize: `2xs`,
          trailingIcon: `size-5`,
        },
        xl: {
          base: `px-3 py-2 text-base gap-2`,
          leadingIcon: `size-6`,
          leadingAvatarSize: `xs`,
          trailingIcon: `size-6`,
        },
      },
      block: {
        true: { base: `w-full justify-center`, trailingIcon: `ms-auto` },
      },
      square: { true: `` },
      leading: { true: `` },
      trailing: { true: `` },
      loading: { true: `` },
      active: { true: { base: `` }, false: { base: `` } },
    },
    compoundVariants: [
      {
        color: `primary`,
        variant: `solid`,
        class: `text-inverted bg-primary hover:bg-primary/75 active:bg-primary/75 disabled:bg-primary aria-disabled:bg-primary outline-primary/25 focus-visible:outline-3`,
      },
      {
        color: `secondary`,
        variant: `solid`,
        class: `text-inverted bg-secondary hover:bg-secondary/75 active:bg-secondary/75 disabled:bg-secondary aria-disabled:bg-secondary outline-secondary/25 focus-visible:outline-3`,
      },
      {
        color: `success`,
        variant: `solid`,
        class: `text-inverted bg-success hover:bg-success/75 active:bg-success/75 disabled:bg-success aria-disabled:bg-success outline-success/25 focus-visible:outline-3`,
      },
      {
        color: `info`,
        variant: `solid`,
        class: `text-inverted bg-info hover:bg-info/75 active:bg-info/75 disabled:bg-info aria-disabled:bg-info outline-info/25 focus-visible:outline-3`,
      },
      {
        color: `warning`,
        variant: `solid`,
        class: `text-inverted bg-warning hover:bg-warning/75 active:bg-warning/75 disabled:bg-warning aria-disabled:bg-warning outline-warning/25 focus-visible:outline-3`,
      },
      {
        color: `error`,
        variant: `solid`,
        class: `text-inverted bg-error hover:bg-error/75 active:bg-error/75 disabled:bg-error aria-disabled:bg-error outline-error/25 focus-visible:outline-3`,
      },
      {
        color: `primary`,
        variant: `outline`,
        class: `ring ring-inset ring-primary/50 text-primary hover:bg-primary/10 active:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-primary/25 focus-visible:outline-3 focus-visible:ring-primary`,
      },
      {
        color: `secondary`,
        variant: `outline`,
        class: `ring ring-inset ring-secondary/50 text-secondary hover:bg-secondary/10 active:bg-secondary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-secondary/25 focus-visible:outline-3 focus-visible:ring-secondary`,
      },
      {
        color: `success`,
        variant: `outline`,
        class: `ring ring-inset ring-success/50 text-success hover:bg-success/10 active:bg-success/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-success/25 focus-visible:outline-3 focus-visible:ring-success`,
      },
      {
        color: `info`,
        variant: `outline`,
        class: `ring ring-inset ring-info/50 text-info hover:bg-info/10 active:bg-info/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-info/25 focus-visible:outline-3 focus-visible:ring-info`,
      },
      {
        color: `warning`,
        variant: `outline`,
        class: `ring ring-inset ring-warning/50 text-warning hover:bg-warning/10 active:bg-warning/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-warning/25 focus-visible:outline-3 focus-visible:ring-warning`,
      },
      {
        color: `error`,
        variant: `outline`,
        class: `ring ring-inset ring-error/50 text-error hover:bg-error/10 active:bg-error/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-error/25 focus-visible:outline-3 focus-visible:ring-error`,
      },
      {
        color: `primary`,
        variant: `soft`,
        class: `text-primary bg-primary/10 hover:bg-primary/15 active:bg-primary/15 outline-primary/25 focus-visible:outline-3 disabled:bg-primary/10 aria-disabled:bg-primary/10`,
      },
      {
        color: `secondary`,
        variant: `soft`,
        class: `text-secondary bg-secondary/10 hover:bg-secondary/15 active:bg-secondary/15 outline-secondary/25 focus-visible:outline-3 disabled:bg-secondary/10 aria-disabled:bg-secondary/10`,
      },
      {
        color: `success`,
        variant: `soft`,
        class: `text-success bg-success/10 hover:bg-success/15 active:bg-success/15 outline-success/25 focus-visible:outline-3 disabled:bg-success/10 aria-disabled:bg-success/10`,
      },
      {
        color: `info`,
        variant: `soft`,
        class: `text-info bg-info/10 hover:bg-info/15 active:bg-info/15 outline-info/25 focus-visible:outline-3 disabled:bg-info/10 aria-disabled:bg-info/10`,
      },
      {
        color: `warning`,
        variant: `soft`,
        class: `text-warning bg-warning/10 hover:bg-warning/15 active:bg-warning/15 outline-warning/25 focus-visible:outline-3 disabled:bg-warning/10 aria-disabled:bg-warning/10`,
      },
      {
        color: `error`,
        variant: `soft`,
        class: `text-error bg-error/10 hover:bg-error/15 active:bg-error/15 outline-error/25 focus-visible:outline-3 disabled:bg-error/10 aria-disabled:bg-error/10`,
      },
      {
        color: `primary`,
        variant: `subtle`,
        class: `text-primary ring ring-inset ring-primary/25 bg-primary/10 hover:bg-primary/15 active:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10 outline-primary/25 focus-visible:outline-3 focus-visible:ring-primary`,
      },
      {
        color: `secondary`,
        variant: `subtle`,
        class: `text-secondary ring ring-inset ring-secondary/25 bg-secondary/10 hover:bg-secondary/15 active:bg-secondary/15 disabled:bg-secondary/10 aria-disabled:bg-secondary/10 outline-secondary/25 focus-visible:outline-3 focus-visible:ring-secondary`,
      },
      {
        color: `success`,
        variant: `subtle`,
        class: `text-success ring ring-inset ring-success/25 bg-success/10 hover:bg-success/15 active:bg-success/15 disabled:bg-success/10 aria-disabled:bg-success/10 outline-success/25 focus-visible:outline-3 focus-visible:ring-success`,
      },
      {
        color: `info`,
        variant: `subtle`,
        class: `text-info ring ring-inset ring-info/25 bg-info/10 hover:bg-info/15 active:bg-info/15 disabled:bg-info/10 aria-disabled:bg-info/10 outline-info/25 focus-visible:outline-3 focus-visible:ring-info`,
      },
      {
        color: `warning`,
        variant: `subtle`,
        class: `text-warning ring ring-inset ring-warning/25 bg-warning/10 hover:bg-warning/15 active:bg-warning/15 disabled:bg-warning/10 aria-disabled:bg-warning/10 outline-warning/25 focus-visible:outline-3 focus-visible:ring-warning`,
      },
      {
        color: `error`,
        variant: `subtle`,
        class: `text-error ring ring-inset ring-error/25 bg-error/10 hover:bg-error/15 active:bg-error/15 disabled:bg-error/10 aria-disabled:bg-error/10 outline-error/25 focus-visible:outline-3 focus-visible:ring-error`,
      },
      {
        color: `primary`,
        variant: `ghost`,
        class: `text-primary hover:bg-primary/10 active:bg-primary/10 outline-primary/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent`,
      },
      {
        color: `secondary`,
        variant: `ghost`,
        class: `text-secondary hover:bg-secondary/10 active:bg-secondary/10 outline-secondary/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent`,
      },
      {
        color: `success`,
        variant: `ghost`,
        class: `text-success hover:bg-success/10 active:bg-success/10 outline-success/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent`,
      },
      {
        color: `info`,
        variant: `ghost`,
        class: `text-info hover:bg-info/10 active:bg-info/10 outline-info/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent`,
      },
      {
        color: `warning`,
        variant: `ghost`,
        class: `text-warning hover:bg-warning/10 active:bg-warning/10 outline-warning/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent`,
      },
      {
        color: `error`,
        variant: `ghost`,
        class: `text-error hover:bg-error/10 active:bg-error/10 outline-error/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent`,
      },
      {
        color: `primary`,
        variant: `link`,
        class: `text-primary hover:text-primary/75 active:text-primary/75 disabled:text-primary aria-disabled:text-primary outline-primary/25 focus-visible:outline-3`,
      },
      {
        color: `secondary`,
        variant: `link`,
        class: `text-secondary hover:text-secondary/75 active:text-secondary/75 disabled:text-secondary aria-disabled:text-secondary outline-secondary/25 focus-visible:outline-3`,
      },
      {
        color: `success`,
        variant: `link`,
        class: `text-success hover:text-success/75 active:text-success/75 disabled:text-success aria-disabled:text-success outline-success/25 focus-visible:outline-3`,
      },
      {
        color: `info`,
        variant: `link`,
        class: `text-info hover:text-info/75 active:text-info/75 disabled:text-info aria-disabled:text-info outline-info/25 focus-visible:outline-3`,
      },
      {
        color: `warning`,
        variant: `link`,
        class: `text-warning hover:text-warning/75 active:text-warning/75 disabled:text-warning aria-disabled:text-warning outline-warning/25 focus-visible:outline-3`,
      },
      {
        color: `error`,
        variant: `link`,
        class: `text-error hover:text-error/75 active:text-error/75 disabled:text-error aria-disabled:text-error outline-error/25 focus-visible:outline-3`,
      },
      {
        color: `neutral`,
        variant: `solid`,
        class: `text-inverted bg-inverted hover:bg-inverted/90 active:bg-inverted/90 disabled:bg-inverted aria-disabled:bg-inverted outline-inverted/25 focus-visible:outline-3`,
      },
      {
        color: `neutral`,
        variant: `outline`,
        class: `ring ring-inset ring-accented text-default bg-default hover:bg-elevated active:bg-elevated disabled:bg-default aria-disabled:bg-default outline-inverted/25 focus-visible:outline-3 focus-visible:ring-inverted`,
      },
      {
        color: `neutral`,
        variant: `soft`,
        class: `text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 outline-inverted/25 focus-visible:outline-3 disabled:bg-elevated aria-disabled:bg-elevated`,
      },
      {
        color: `neutral`,
        variant: `subtle`,
        class: `ring ring-inset ring-accented text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated outline-inverted/25 focus-visible:outline-3 focus-visible:ring-inverted`,
      },
      {
        color: `neutral`,
        variant: `ghost`,
        class: `text-default hover:bg-elevated active:bg-elevated outline-inverted/25 focus-visible:outline-3 hover:disabled:bg-transparent dark:hover:disabled:bg-transparent hover:aria-disabled:bg-transparent dark:hover:aria-disabled:bg-transparent`,
      },
      {
        color: `neutral`,
        variant: `link`,
        class: `text-muted hover:text-default active:text-default disabled:text-muted aria-disabled:text-muted outline-inverted/25 focus-visible:outline-3`,
      },
      { size: `xs`, square: !0, class: `p-1` },
      { size: `sm`, square: !0, class: `p-1.5` },
      { size: `md`, square: !0, class: `p-1.5` },
      { size: `lg`, square: !0, class: `p-2` },
      { size: `xl`, square: !0, class: `p-2` },
      { loading: !0, leading: !0, class: { leadingIcon: `animate-spin` } },
      {
        loading: !0,
        leading: !1,
        trailing: !0,
        class: { trailingIcon: `animate-spin` },
      },
    ],
    defaultVariants: { color: `primary`, variant: `solid`, size: `md` },
  },
  N_ = {
    __name: `Button`,
    props: {
      label: { type: String, required: !1 },
      color: { type: null, required: !1 },
      activeColor: { type: null, required: !1 },
      variant: { type: null, required: !1 },
      activeVariant: { type: null, required: !1 },
      size: { type: null, required: !1 },
      square: { type: Boolean, required: !1 },
      block: { type: Boolean, required: !1 },
      loadingAuto: { type: Boolean, required: !1 },
      onClick: { type: [Function, Array], required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
      icon: { type: null, required: !1 },
      avatar: { type: Object, required: !1 },
      leading: { type: Boolean, required: !1 },
      leadingIcon: { type: null, required: !1 },
      trailing: { type: Boolean, required: !1 },
      trailingIcon: { type: null, required: !1 },
      loading: { type: Boolean, required: !1 },
      loadingIcon: { type: null, required: !1 },
      as: { type: null, required: !1 },
      type: { type: null, required: !1 },
      disabled: { type: Boolean, required: !1 },
      active: { type: Boolean, required: !1 },
      exact: { type: Boolean, required: !1 },
      exactQuery: { type: [Boolean, String], required: !1 },
      exactHash: { type: Boolean, required: !1 },
      inactiveClass: { type: String, required: !1 },
      locale: { type: [Boolean, String], required: !1 },
      to: { type: null, required: !1 },
      href: { type: null, required: !1 },
      external: { type: Boolean, required: !1 },
      target: { type: [String, Object, null], required: !1 },
      rel: { type: [String, Object, null], required: !1 },
      noRel: { type: Boolean, required: !1 },
      prefetchedClass: { type: String, required: !1 },
      prefetch: { type: Boolean, required: !1 },
      prefetchOn: { type: [String, Object], required: !1 },
      noPrefetch: { type: Boolean, required: !1 },
      trailingSlash: { type: String, required: !1 },
      activeClass: { type: String, required: !1 },
      exactActiveClass: { type: String, required: !1 },
      ariaCurrentValue: { type: String, required: !1 },
      viewTransition: { type: Boolean, required: !1 },
      replace: { type: Boolean, required: !1 },
    },
    setup(e) {
      let t = e,
        n = fi(),
        r = fm(`button`, t),
        i = jd(),
        { orientation: a, size: o } = __(t),
        s = X(() => !!(r.to ?? r.href)),
        c = X(() => {
          let e = {};
          for (let t of D_) {
            if (t === `type` || t === `disabled` || t === `onClick`) continue;
            let n = r[t];
            n !== void 0 && (e[t] = n);
          }
          return e;
        }),
        l = F(!1),
        u = Qn(w_, void 0);
      async function d(e) {
        l.value = !0;
        let t = Array.isArray(r.onClick) ? r.onClick : [r.onClick];
        try {
          await Promise.all(t.map((t) => t?.(e)));
        } finally {
          l.value = !1;
        }
      }
      let f = X(
          () =>
            r.loading ||
            (r.loadingAuto && (l.value || (u?.value && r.type === `submit`))),
        ),
        {
          isLeading: p,
          isTrailing: m,
          leadingIconName: h,
          trailingIconName: g,
        } = h_(
          X(() => ({
            icon: r.icon,
            leading: r.leading,
            leadingIcon: r.leadingIcon,
            trailing: r.trailing,
            trailingIcon: r.trailingIcon,
            loading: f.value,
            loadingIcon: r.loadingIcon,
          })),
        ),
        _ = X(() =>
          Lg({
            extend: M_,
            ...Fd(
              {
                variants: {
                  active: {
                    true: {
                      base: Kd(
                        i.ui?.button?.variants?.active?.true?.base,
                        r.activeClass,
                      ),
                    },
                    false: {
                      base: Kd(
                        i.ui?.button?.variants?.active?.false?.base,
                        r.inactiveClass,
                      ),
                    },
                  },
                },
              },
              i.ui?.button || {},
            ),
          })({
            color: r.color,
            variant: r.variant,
            size: o.value ?? r.size,
            loading: f.value,
            block: r.block,
            square: r.square || (!n.default && !r.label),
            leading: p.value,
            trailing: m.value,
            fieldGroup: a.value,
          }),
        );
      return (e, t) => (
        U(),
        G(
          ri(s.value ? j_ : I(O_)),
          Y(
            { type: I(r).type, disabled: I(r).disabled || f.value },
            s.value ? c.value : { as: I(r).as, active: I(r).active },
            { custom: `` },
          ),
          {
            default: R(({ active: t, ...n }) => [
              q(
                k_,
                Y({ "data-slot": `base` }, n, {
                  class: _.value.base({
                    class: [I(r).ui?.base, I(r).class],
                    active: t,
                    ...(t && I(r).activeVariant
                      ? { variant: I(r).activeVariant }
                      : {}),
                    ...(t && I(r).activeColor
                      ? { color: I(r).activeColor }
                      : {}),
                  }),
                  onClick: d,
                }),
                {
                  default: R(() => [
                    V(e.$slots, `leading`, { ui: _.value }, () => [
                      I(p) && I(h)
                        ? (U(),
                          G(
                            a_,
                            {
                              key: 0,
                              name: I(h),
                              "data-slot": `leadingIcon`,
                              class: M(
                                _.value.leadingIcon({
                                  class: I(r).ui?.leadingIcon,
                                  active: t,
                                }),
                              ),
                            },
                            null,
                            8,
                            [`name`, `class`],
                          ))
                        : I(r).avatar
                          ? (U(),
                            G(
                              l_,
                              Y(
                                {
                                  key: 1,
                                  size:
                                    I(r).ui?.leadingAvatarSize ||
                                    _.value.leadingAvatarSize(),
                                },
                                I(r).avatar,
                                {
                                  "data-slot": `leadingAvatar`,
                                  class: _.value.leadingAvatar({
                                    class: I(r).ui?.leadingAvatar,
                                    active: t,
                                  }),
                                },
                              ),
                              null,
                              16,
                              [`size`, `class`],
                            ))
                          : J(``, !0),
                    ]),
                    V(e.$slots, `default`, { ui: _.value }, () => [
                      I(r).label !== void 0 && I(r).label !== null
                        ? (U(),
                          W(
                            `span`,
                            {
                              key: 0,
                              "data-slot": `label`,
                              class: M(
                                _.value.label({
                                  class: I(r).ui?.label,
                                  active: t,
                                }),
                              ),
                            },
                            N(I(r).label),
                            3,
                          ))
                        : J(``, !0),
                    ]),
                    V(e.$slots, `trailing`, { ui: _.value }, () => [
                      I(m) && I(g)
                        ? (U(),
                          G(
                            a_,
                            {
                              key: 0,
                              name: I(g),
                              "data-slot": `trailingIcon`,
                              class: M(
                                _.value.trailingIcon({
                                  class: I(r).ui?.trailingIcon,
                                  active: t,
                                }),
                              ),
                            },
                            null,
                            8,
                            [`name`, `class`],
                          ))
                        : J(``, !0),
                    ]),
                  ]),
                  _: 2,
                },
                1040,
                [`class`],
              ),
            ]),
            _: 3,
          },
          16,
          [`type`, `disabled`],
        )
      );
    },
  },
  P_ = typeof window < `u` && typeof document < `u`;
typeof WorkerGlobalScope < `u` && globalThis instanceof WorkerGlobalScope;
var F_ = () => {};
function I_(e, t = !1, n = `Timeout`) {
  return new Promise((r, i) => {
    t ? setTimeout(i, e, n) : setTimeout(r, e);
  });
}
function L_(e, t = !1) {
  function n(
    n,
    { flush: r = `sync`, deep: i = !1, timeout: a, throwOnTimeout: o } = {},
  ) {
    let s = null,
      c = [
        new Promise((a) => {
          s = z(
            e,
            (e) => {
              n(e) !== t && (s ? s() : In(() => s?.()), a(e));
            },
            { flush: r, deep: i, immediate: !0 },
          );
        }),
      ];
    return (
      a != null &&
        c.push(
          I_(a, o)
            .then(() => L(e))
            .finally(() => s?.()),
        ),
      Promise.race(c)
    );
  }
  function r(r, i) {
    if (!nn(r)) return n((e) => e === r, i);
    let {
        flush: a = `sync`,
        deep: o = !1,
        timeout: s,
        throwOnTimeout: c,
      } = i ?? {},
      l = null,
      u = [
        new Promise((n) => {
          l = z(
            [e, r],
            ([e, r]) => {
              t !== (e === r) && (l ? l() : In(() => l?.()), n(e));
            },
            { flush: a, deep: o, immediate: !0 },
          );
        }),
      ];
    return (
      s != null &&
        u.push(
          I_(s, c)
            .then(() => L(e))
            .finally(() => (l?.(), L(e))),
        ),
      Promise.race(u)
    );
  }
  function i(e) {
    return n((e) => !!e, e);
  }
  function a(e) {
    return r(null, e);
  }
  function o(e) {
    return r(void 0, e);
  }
  function s(e) {
    return n(Number.isNaN, e);
  }
  function c(e, t) {
    return n((t) => {
      let n = Array.from(t);
      return n.includes(e) || n.includes(L(e));
    }, t);
  }
  function l(e) {
    return u(1, e);
  }
  function u(e = 1, t) {
    let r = -1;
    return n(() => ((r += 1), r >= e), t);
  }
  return Array.isArray(L(e))
    ? {
        toMatch: n,
        toContains: c,
        changed: l,
        changedTimes: u,
        get not() {
          return L_(e, !t);
        },
      }
    : {
        toMatch: n,
        toBe: r,
        toBeTruthy: i,
        toBeNull: a,
        toBeNaN: s,
        toBeUndefined: o,
        changed: l,
        changedTimes: u,
        get not() {
          return L_(e, !t);
        },
      };
}
function R_(e) {
  return L_(e);
}
var z_ =
    /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[T\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/i,
  B_ =
    /[YMDHhms]o|\[([^\]]+)\]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a{1,2}|A{1,2}|m{1,2}|s{1,2}|Z{1,2}|z{1,4}|SSS/g;
function V_(e, t, n, r) {
  let i = e < 12 ? `AM` : `PM`;
  return (
    r && (i = i.split(``).reduce((e, t) => (e += `${t}.`), ``)),
    n ? i.toLowerCase() : i
  );
}
function H_(e) {
  let t = [`th`, `st`, `nd`, `rd`],
    n = e % 100;
  return e + (t[(n - 20) % 10] || t[n] || t[0]);
}
function U_(e, t, n = {}) {
  let r = e.getFullYear(),
    i = e.getMonth(),
    a = e.getDate(),
    o = e.getHours(),
    s = e.getMinutes(),
    c = e.getSeconds(),
    l = e.getMilliseconds(),
    u = e.getDay(),
    d = n.customMeridiem ?? V_,
    f = (e) => e.split(` `)[1] ?? ``,
    p = {
      Yo: () => H_(r),
      YY: () => String(r).slice(-2),
      YYYY: () => r,
      M: () => i + 1,
      Mo: () => H_(i + 1),
      MM: () => `${i + 1}`.padStart(2, `0`),
      MMM: () => e.toLocaleDateString(L(n.locales), { month: `short` }),
      MMMM: () => e.toLocaleDateString(L(n.locales), { month: `long` }),
      D: () => String(a),
      Do: () => H_(a),
      DD: () => `${a}`.padStart(2, `0`),
      H: () => String(o),
      Ho: () => H_(o),
      HH: () => `${o}`.padStart(2, `0`),
      h: () => `${o % 12 || 12}`.padStart(1, `0`),
      ho: () => H_(o % 12 || 12),
      hh: () => `${o % 12 || 12}`.padStart(2, `0`),
      m: () => String(s),
      mo: () => H_(s),
      mm: () => `${s}`.padStart(2, `0`),
      s: () => String(c),
      so: () => H_(c),
      ss: () => `${c}`.padStart(2, `0`),
      SSS: () => `${l}`.padStart(3, `0`),
      d: () => u,
      dd: () => e.toLocaleDateString(L(n.locales), { weekday: `narrow` }),
      ddd: () => e.toLocaleDateString(L(n.locales), { weekday: `short` }),
      dddd: () => e.toLocaleDateString(L(n.locales), { weekday: `long` }),
      A: () => d(o, s),
      AA: () => d(o, s, !1, !0),
      a: () => d(o, s, !0),
      aa: () => d(o, s, !0, !0),
      z: () =>
        f(e.toLocaleDateString(L(n.locales), { timeZoneName: `shortOffset` })),
      zz: () =>
        f(e.toLocaleDateString(L(n.locales), { timeZoneName: `shortOffset` })),
      zzz: () =>
        f(e.toLocaleDateString(L(n.locales), { timeZoneName: `shortOffset` })),
      zzzz: () =>
        f(e.toLocaleDateString(L(n.locales), { timeZoneName: `longOffset` })),
    };
  return t.replace(B_, (e, t) => t ?? p[e]?.call(p) ?? e);
}
function W_(e) {
  if (e === null) return new Date(NaN);
  if (e === void 0) return new Date();
  if (e instanceof Date) return new Date(e);
  if (typeof e == `string` && !/Z$/i.test(e)) {
    let t = e.match(z_);
    if (t) {
      let e = t[2] - 1 || 0,
        n = (t[7] || `0`).substring(0, 3);
      return new Date(t[1], e, t[3] || 1, t[4] || 0, t[5] || 0, t[6] || 0, n);
    }
  }
  return new Date(e);
}
function G_(e, t = `HH:mm:ss`, n = {}) {
  return X(() => U_(W_(L(e)), L(t), n));
}
(P_ && window.document, P_ && window.navigator, P_ && window.location);
function K_(e, t, n) {
  let {
      immediate: r = !0,
      delay: i = 0,
      onError: a = globalThis.reportError ?? F_,
      onSuccess: o = F_,
      resetOnExecute: s = !0,
      shallow: c = !0,
      throwError: l,
    } = n ?? {},
    u = c ? rn(t) : F(t),
    d = rn(!1),
    f = rn(!1),
    p = rn(void 0),
    m = 0;
  async function h(n = 0, ...r) {
    let i = (m += 1);
    (s && (u.value = L(t)),
      (p.value = void 0),
      (d.value = !1),
      (f.value = !0),
      n > 0 && (await I_(n)));
    let c = typeof e == `function` ? e(...r) : e;
    try {
      let e = await c;
      return (i === m && ((u.value = e), (d.value = !0)), o(e), e);
    } catch (e) {
      if ((i === m && (p.value = e), a(e), l)) throw e;
    } finally {
      i === m && (f.value = !1);
    }
  }
  r && h(i);
  let g = {
    state: u,
    isReady: d,
    isLoading: f,
    error: p,
    execute: h,
    executeImmediate: (...e) => h(0, ...e),
  };
  function _() {
    return new Promise((e, t) => {
      R_(f)
        .toBe(!1)
        .then(() => e(g))
        .catch(t);
    });
  }
  return {
    ...g,
    then(e, t) {
      return _().then(e, t);
    },
  };
}
var q_ = ``.replace(/\/+$/, ``),
  J_ = 6e5,
  Y_ = 5e3,
  X_ = class extends Error {};
async function Z_(e) {
  let t = (await e.text().catch(() => ``)).trim();
  if (!t) return `Backend вернул ошибку ${e.status}.`;
  try {
    let n = JSON.parse(t);
    if (typeof n.detail == `string`)
      return `Backend вернул ошибку ${e.status}: ${n.detail}`;
    if (Array.isArray(n.detail)) {
      let t = n.detail
        .map((e) => {
          let t = e;
          return [
            Array.isArray(t.loc) ? t.loc.join(`.`) : ``,
            String(t.msg ?? ``),
          ]
            .filter(Boolean)
            .join(`: `);
        })
        .filter(Boolean)
        .join(`; `);
      if (t) return `Backend вернул ошибку ${e.status}: ${t}`;
    }
  } catch {}
  let n = t.length > 500 ? `${t.slice(0, 500)}…` : t;
  return `Backend вернул ошибку ${e.status}: ${n}`;
}
async function Q_(e) {
  let t = new AbortController(),
    n = window.setTimeout(() => t.abort(), J_),
    r = { candidate: e };
  try {
    let e = await fetch(`${q_}/screening/`, {
      method: `POST`,
      headers: {
        "Content-Type": `application/json`,
        Accept: `application/json`,
      },
      body: JSON.stringify(r),
      signal: t.signal,
    });
    if (!e.ok) throw new X_(await Z_(e));
    return await e.json();
  } catch (e) {
    throw e instanceof X_
      ? e
      : e instanceof DOMException && e.name === `AbortError`
        ? new X_(
            `Backend не ответил за отведённое время (10 минут). Проверьте, что Ollama и Quart работают.`,
          )
        : new X_(
            `Не удалось подключиться к backend (${q_ || `текущий адрес`}). Проверьте, запущен ли Quart.`,
          );
  } finally {
    window.clearTimeout(n);
  }
}
async function $_() {
  let e = new AbortController(),
    t = window.setTimeout(() => e.abort(), Y_);
  try {
    return (await fetch(`${q_}/health`, { signal: e.signal })).ok;
  } catch {
    return !1;
  } finally {
    window.clearTimeout(t);
  }
}
var e1 = {
    slots: {
      root: ``,
      content: `data-[state=open]:animate-[collapsible-down_200ms_var(--ease-out)] data-[state=closed]:animate-[collapsible-up_200ms_var(--ease-out)] data-[state=closed]:overflow-hidden`,
    },
  },
  t1 = {
    __name: `Collapsible`,
    props: {
      as: { type: null, required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
      defaultOpen: { type: Boolean, required: !1 },
      open: { type: Boolean, required: !1 },
      disabled: { type: Boolean, required: !1 },
      unmountOnHide: { type: Boolean, required: !1, default: !0 },
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = fi(),
        a = fm(`collapsible`, n),
        o = jd(),
        s = pm(
          a,
          [`as`, `defaultOpen`, `open`, `disabled`, `unmountOnHide`],
          r,
        ),
        c = X(() => Lg({ extend: e1, ...(o.ui?.collapsible || {}) })());
      return (e, t) => (
        U(),
        G(
          I(lp),
          Y(I(s), {
            "data-slot": `root`,
            class: c.value.root({ class: [I(a).ui?.root, I(a).class] }),
          }),
          {
            default: R(({ open: t }) => [
              i.default
                ? (U(),
                  G(
                    I(dp),
                    { key: 0, "as-child": `` },
                    {
                      default: R(() => [V(e.$slots, `default`, { open: t })]),
                      _: 2,
                    },
                    1024,
                  ))
                : J(``, !0),
              q(
                I(up),
                {
                  "data-slot": `content`,
                  class: M(c.value.content({ class: I(a).ui?.content })),
                },
                { default: R(() => [V(e.$slots, `content`)]), _: 3 },
                8,
                [`class`],
              ),
            ]),
            _: 3,
          },
          16,
          [`class`],
        )
      );
    },
  },
  n1 = {
    slots: {
      root: `relative overflow-hidden w-full rounded-lg p-4 flex gap-2.5`,
      wrapper: `min-w-0 flex-1 flex flex-col`,
      title: `text-sm font-medium`,
      description: `text-sm opacity-90`,
      icon: `shrink-0 size-5`,
      avatar: `shrink-0`,
      avatarSize: `2xl`,
      actions: `flex flex-wrap gap-1.5 shrink-0`,
      close: `p-0`,
    },
    variants: {
      color: {
        primary: ``,
        secondary: ``,
        success: ``,
        info: ``,
        warning: ``,
        error: ``,
        neutral: ``,
      },
      variant: { solid: ``, outline: ``, soft: ``, subtle: `` },
      orientation: {
        horizontal: { root: `items-center`, actions: `items-center` },
        vertical: { root: `items-start`, actions: `items-start mt-2.5` },
      },
      title: { true: { description: `mt-1` } },
    },
    compoundVariants: [
      {
        color: `primary`,
        variant: `solid`,
        class: { root: `bg-primary text-inverted` },
      },
      {
        color: `secondary`,
        variant: `solid`,
        class: { root: `bg-secondary text-inverted` },
      },
      {
        color: `success`,
        variant: `solid`,
        class: { root: `bg-success text-inverted` },
      },
      {
        color: `info`,
        variant: `solid`,
        class: { root: `bg-info text-inverted` },
      },
      {
        color: `warning`,
        variant: `solid`,
        class: { root: `bg-warning text-inverted` },
      },
      {
        color: `error`,
        variant: `solid`,
        class: { root: `bg-error text-inverted` },
      },
      {
        color: `primary`,
        variant: `outline`,
        class: { root: `text-primary ring ring-inset ring-primary/25` },
      },
      {
        color: `secondary`,
        variant: `outline`,
        class: { root: `text-secondary ring ring-inset ring-secondary/25` },
      },
      {
        color: `success`,
        variant: `outline`,
        class: { root: `text-success ring ring-inset ring-success/25` },
      },
      {
        color: `info`,
        variant: `outline`,
        class: { root: `text-info ring ring-inset ring-info/25` },
      },
      {
        color: `warning`,
        variant: `outline`,
        class: { root: `text-warning ring ring-inset ring-warning/25` },
      },
      {
        color: `error`,
        variant: `outline`,
        class: { root: `text-error ring ring-inset ring-error/25` },
      },
      {
        color: `primary`,
        variant: `soft`,
        class: { root: `bg-primary/10 text-primary` },
      },
      {
        color: `secondary`,
        variant: `soft`,
        class: { root: `bg-secondary/10 text-secondary` },
      },
      {
        color: `success`,
        variant: `soft`,
        class: { root: `bg-success/10 text-success` },
      },
      {
        color: `info`,
        variant: `soft`,
        class: { root: `bg-info/10 text-info` },
      },
      {
        color: `warning`,
        variant: `soft`,
        class: { root: `bg-warning/10 text-warning` },
      },
      {
        color: `error`,
        variant: `soft`,
        class: { root: `bg-error/10 text-error` },
      },
      {
        color: `primary`,
        variant: `subtle`,
        class: {
          root: `bg-primary/10 text-primary ring ring-inset ring-primary/25`,
        },
      },
      {
        color: `secondary`,
        variant: `subtle`,
        class: {
          root: `bg-secondary/10 text-secondary ring ring-inset ring-secondary/25`,
        },
      },
      {
        color: `success`,
        variant: `subtle`,
        class: {
          root: `bg-success/10 text-success ring ring-inset ring-success/25`,
        },
      },
      {
        color: `info`,
        variant: `subtle`,
        class: { root: `bg-info/10 text-info ring ring-inset ring-info/25` },
      },
      {
        color: `warning`,
        variant: `subtle`,
        class: {
          root: `bg-warning/10 text-warning ring ring-inset ring-warning/25`,
        },
      },
      {
        color: `error`,
        variant: `subtle`,
        class: { root: `bg-error/10 text-error ring ring-inset ring-error/25` },
      },
      {
        color: `neutral`,
        variant: `solid`,
        class: { root: `text-inverted bg-inverted` },
      },
      {
        color: `neutral`,
        variant: `outline`,
        class: {
          root: `text-highlighted bg-default ring ring-inset ring-default`,
        },
      },
      {
        color: `neutral`,
        variant: `soft`,
        class: { root: `text-highlighted bg-elevated/50` },
      },
      {
        color: `neutral`,
        variant: `subtle`,
        class: {
          root: `text-highlighted bg-elevated/50 ring ring-inset ring-accented`,
        },
      },
    ],
    defaultVariants: { color: `primary`, variant: `solid` },
  },
  r1 = {
    __name: `Alert`,
    props: {
      as: { type: null, required: !1 },
      title: { type: String, required: !1 },
      description: { type: String, required: !1 },
      icon: { type: null, required: !1 },
      avatar: { type: Object, required: !1 },
      color: { type: null, required: !1 },
      variant: { type: null, required: !1 },
      orientation: { type: null, required: !1, default: `vertical` },
      actions: { type: Array, required: !1 },
      close: { type: [Boolean, Object], required: !1 },
      closeIcon: { type: null, required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
    },
    emits: [`update:open`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = fi(),
        a = fm(`alert`, n),
        { t: o } = nf(),
        s = jd(),
        c = X(() =>
          Lg({ extend: n1, ...(s.ui?.alert || {}) })({
            color: a.color,
            variant: a.variant,
            orientation: a.orientation,
            title: !!a.title || !!i.title,
          }),
        );
      return (e, t) => (
        U(),
        G(
          I(ap),
          {
            as: I(a).as,
            "data-orientation": I(a).orientation,
            "data-slot": `root`,
            class: M(c.value.root({ class: [I(a).ui?.root, I(a).class] })),
          },
          {
            default: R(() => [
              V(e.$slots, `leading`, { ui: c.value }, () => [
                I(a).avatar
                  ? (U(),
                    G(
                      l_,
                      Y(
                        {
                          key: 0,
                          size: I(a).ui?.avatarSize || c.value.avatarSize(),
                        },
                        I(a).avatar,
                        {
                          "data-slot": `avatar`,
                          class: c.value.avatar({ class: I(a).ui?.avatar }),
                        },
                      ),
                      null,
                      16,
                      [`size`, `class`],
                    ))
                  : I(a).icon
                    ? (U(),
                      G(
                        a_,
                        {
                          key: 1,
                          name: I(a).icon,
                          "data-slot": `icon`,
                          class: M(c.value.icon({ class: I(a).ui?.icon })),
                        },
                        null,
                        8,
                        [`name`, `class`],
                      ))
                    : J(``, !0),
              ]),
              K(
                `div`,
                {
                  "data-slot": `wrapper`,
                  class: M(c.value.wrapper({ class: I(a).ui?.wrapper })),
                },
                [
                  I(a).title || i.title
                    ? (U(),
                      W(
                        `div`,
                        {
                          key: 0,
                          "data-slot": `title`,
                          class: M(c.value.title({ class: I(a).ui?.title })),
                        },
                        [
                          V(e.$slots, `title`, {}, () => [
                            Ua(N(I(a).title), 1),
                          ]),
                        ],
                        2,
                      ))
                    : J(``, !0),
                  I(a).description || i.description
                    ? (U(),
                      W(
                        `div`,
                        {
                          key: 1,
                          "data-slot": `description`,
                          class: M(
                            c.value.description({
                              class: I(a).ui?.description,
                            }),
                          ),
                        },
                        [
                          V(e.$slots, `description`, {}, () => [
                            Ua(N(I(a).description), 1),
                          ]),
                        ],
                        2,
                      ))
                    : J(``, !0),
                  I(a).orientation === `vertical` &&
                  (I(a).actions?.length || i.actions)
                    ? (U(),
                      W(
                        `div`,
                        {
                          key: 2,
                          "data-slot": `actions`,
                          class: M(
                            c.value.actions({ class: I(a).ui?.actions }),
                          ),
                        },
                        [
                          V(e.$slots, `actions`, {}, () => [
                            (U(!0),
                            W(
                              H,
                              null,
                              oi(
                                I(a).actions,
                                (e, t) => (
                                  U(),
                                  G(
                                    N_,
                                    Y(
                                      { key: t, size: `xs` },
                                      { ref_for: !0 },
                                      e,
                                    ),
                                    null,
                                    16,
                                  )
                                ),
                              ),
                              128,
                            )),
                          ]),
                        ],
                        2,
                      ))
                    : J(``, !0),
                ],
                2,
              ),
              (I(a).orientation === `horizontal` &&
                (I(a).actions?.length || i.actions)) ||
              I(a).close
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 0,
                      "data-slot": `actions`,
                      class: M(
                        c.value.actions({
                          class: I(a).ui?.actions,
                          orientation: `horizontal`,
                        }),
                      ),
                    },
                    [
                      I(a).orientation === `horizontal` &&
                      (I(a).actions?.length || i.actions)
                        ? V(
                            e.$slots,
                            `actions`,
                            {},
                            () => [
                              (U(!0),
                              W(
                                H,
                                null,
                                oi(
                                  I(a).actions,
                                  (e, t) => (
                                    U(),
                                    G(
                                      N_,
                                      Y(
                                        { key: t, size: `xs` },
                                        { ref_for: !0 },
                                        e,
                                      ),
                                      null,
                                      16,
                                    )
                                  ),
                                ),
                                128,
                              )),
                            ],
                            void 0,
                            0,
                          )
                        : J(``, !0),
                      V(e.$slots, `close`, { ui: c.value }, () => [
                        I(a).close
                          ? (U(),
                            G(
                              N_,
                              Y(
                                {
                                  key: 0,
                                  icon: I(a).closeIcon || I(s).ui.icons.close,
                                  color: `neutral`,
                                  variant: `link`,
                                  "aria-label": I(o)(`alert.close`),
                                },
                                typeof I(a).close == `object` ? I(a).close : {},
                                {
                                  "data-slot": `close`,
                                  class: c.value.close({
                                    class: I(a).ui?.close,
                                  }),
                                  onClick: (t[0] ||= (e) =>
                                    r(`update:open`, !1)),
                                },
                              ),
                              null,
                              16,
                              [`icon`, `aria-label`, `class`],
                            ))
                          : J(``, !0),
                      ]),
                    ],
                    2,
                  ))
                : J(``, !0),
            ]),
            _: 3,
          },
          8,
          [`as`, `data-orientation`, `class`],
        )
      );
    },
  };
function i1(e, t, n) {
  let r = new Blob([e], { type: n }),
    i = URL.createObjectURL(r),
    a = document.createElement(`a`);
  ((a.href = i),
    (a.download = t),
    document.body.appendChild(a),
    a.click(),
    a.remove(),
    URL.revokeObjectURL(i));
}
function a1(e, t) {
  i1(JSON.stringify(e, null, 2), t, `application/json;charset=utf-8`);
}
var o1 = {
    suitable: `Соответствует`,
    partially_suitable: `Частично соответствует`,
    not_suitable: `Не соответствует`,
    unknown: `Не оценено`,
  },
  s1 = { high: `Критично`, medium: `Средне`, low: `Незначительно` },
  c1 = { high: `высокая`, medium: `средняя`, low: `низкая` };
function l1(e) {
  return e ? (o1[e] ?? e) : `—`;
}
function u1(e) {
  switch (e) {
    case `suitable`:
      return `success`;
    case `partially_suitable`:
      return `warning`;
    case `not_suitable`:
      return `error`;
    default:
      return `secondary`;
  }
}
function d1(e) {
  return e ? (s1[e] ?? e) : `—`;
}
function f1(e) {
  switch (e) {
    case `high`:
      return `error`;
    case `medium`:
      return `warning`;
    default:
      return `secondary`;
  }
}
function p1(e) {
  return e ? (c1[e] ?? e) : `—`;
}
var m1 = new Intl.NumberFormat(`ru-RU`, { maximumFractionDigits: 1 });
function h1(e) {
  if (e == null || Number.isNaN(e)) return `—`;
  let t = Math.abs(e),
    n = `лет`;
  if (Number.isInteger(t)) {
    let e = t % 10,
      r = t % 100;
    e === 1 && r !== 11
      ? (n = `год`)
      : e >= 2 && e <= 4 && (r < 12 || r > 14) && (n = `года`);
  } else n = `года`;
  return `${m1.format(e)} ${n}`;
}
var g1 = {
    slots: {
      base: `font-medium inline-flex items-center`,
      label: `truncate`,
      leadingIcon: `shrink-0`,
      leadingAvatar: `shrink-0`,
      leadingAvatarSize: ``,
      trailingIcon: `shrink-0`,
    },
    variants: {
      fieldGroup: {
        horizontal: `not-only:first:rounded-e-none not-only:last:rounded-s-none not-last:not-first:rounded-none focus-visible:z-[1]`,
        vertical: `not-only:first:rounded-b-none not-only:last:rounded-t-none not-last:not-first:rounded-none focus-visible:z-[1]`,
      },
      color: {
        primary: ``,
        secondary: ``,
        success: ``,
        info: ``,
        warning: ``,
        error: ``,
        neutral: ``,
      },
      variant: { solid: ``, outline: ``, soft: ``, subtle: `` },
      size: {
        xs: {
          base: `text-[8px]/3 px-1 py-0.5 gap-1 rounded-sm`,
          leadingIcon: `size-3`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-3`,
        },
        sm: {
          base: `text-[10px]/3 px-1.5 py-1 gap-1 rounded-sm`,
          leadingIcon: `size-3`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-3`,
        },
        md: {
          base: `text-xs px-2 py-1 gap-1 rounded-md`,
          leadingIcon: `size-4`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-4`,
        },
        lg: {
          base: `text-sm px-2 py-1 gap-1.5 rounded-md`,
          leadingIcon: `size-5`,
          leadingAvatarSize: `2xs`,
          trailingIcon: `size-5`,
        },
        xl: {
          base: `text-base px-2.5 py-1 gap-1.5 rounded-md`,
          leadingIcon: `size-6`,
          leadingAvatarSize: `2xs`,
          trailingIcon: `size-6`,
        },
      },
      square: { true: `` },
    },
    compoundVariants: [
      { color: `primary`, variant: `solid`, class: `bg-primary text-inverted` },
      {
        color: `secondary`,
        variant: `solid`,
        class: `bg-secondary text-inverted`,
      },
      { color: `success`, variant: `solid`, class: `bg-success text-inverted` },
      { color: `info`, variant: `solid`, class: `bg-info text-inverted` },
      { color: `warning`, variant: `solid`, class: `bg-warning text-inverted` },
      { color: `error`, variant: `solid`, class: `bg-error text-inverted` },
      {
        color: `primary`,
        variant: `outline`,
        class: `text-primary ring ring-inset ring-primary/50`,
      },
      {
        color: `secondary`,
        variant: `outline`,
        class: `text-secondary ring ring-inset ring-secondary/50`,
      },
      {
        color: `success`,
        variant: `outline`,
        class: `text-success ring ring-inset ring-success/50`,
      },
      {
        color: `info`,
        variant: `outline`,
        class: `text-info ring ring-inset ring-info/50`,
      },
      {
        color: `warning`,
        variant: `outline`,
        class: `text-warning ring ring-inset ring-warning/50`,
      },
      {
        color: `error`,
        variant: `outline`,
        class: `text-error ring ring-inset ring-error/50`,
      },
      {
        color: `primary`,
        variant: `soft`,
        class: `bg-primary/10 text-primary`,
      },
      {
        color: `secondary`,
        variant: `soft`,
        class: `bg-secondary/10 text-secondary`,
      },
      {
        color: `success`,
        variant: `soft`,
        class: `bg-success/10 text-success`,
      },
      { color: `info`, variant: `soft`, class: `bg-info/10 text-info` },
      {
        color: `warning`,
        variant: `soft`,
        class: `bg-warning/10 text-warning`,
      },
      { color: `error`, variant: `soft`, class: `bg-error/10 text-error` },
      {
        color: `primary`,
        variant: `subtle`,
        class: `bg-primary/10 text-primary ring ring-inset ring-primary/25`,
      },
      {
        color: `secondary`,
        variant: `subtle`,
        class: `bg-secondary/10 text-secondary ring ring-inset ring-secondary/25`,
      },
      {
        color: `success`,
        variant: `subtle`,
        class: `bg-success/10 text-success ring ring-inset ring-success/25`,
      },
      {
        color: `info`,
        variant: `subtle`,
        class: `bg-info/10 text-info ring ring-inset ring-info/25`,
      },
      {
        color: `warning`,
        variant: `subtle`,
        class: `bg-warning/10 text-warning ring ring-inset ring-warning/25`,
      },
      {
        color: `error`,
        variant: `subtle`,
        class: `bg-error/10 text-error ring ring-inset ring-error/25`,
      },
      {
        color: `neutral`,
        variant: `solid`,
        class: `text-inverted bg-inverted`,
      },
      {
        color: `neutral`,
        variant: `outline`,
        class: `ring ring-inset ring-accented text-default bg-default`,
      },
      { color: `neutral`, variant: `soft`, class: `text-default bg-elevated` },
      {
        color: `neutral`,
        variant: `subtle`,
        class: `ring ring-inset ring-accented text-default bg-elevated`,
      },
      { size: `xs`, square: !0, class: `p-0.5` },
      { size: `sm`, square: !0, class: `p-1` },
      { size: `md`, square: !0, class: `p-1` },
      { size: `lg`, square: !0, class: `p-1` },
      { size: `xl`, square: !0, class: `p-1` },
    ],
    defaultVariants: { color: `primary`, variant: `solid`, size: `md` },
  },
  _1 = {
    __name: `Badge`,
    props: {
      as: { type: null, required: !1, default: `span` },
      label: { type: [String, Number], required: !1 },
      color: { type: null, required: !1 },
      variant: { type: null, required: !1 },
      size: { type: null, required: !1 },
      square: { type: Boolean, required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
      icon: { type: null, required: !1 },
      avatar: { type: Object, required: !1 },
      leading: { type: Boolean, required: !1 },
      leadingIcon: { type: null, required: !1 },
      trailing: { type: Boolean, required: !1 },
      trailingIcon: { type: null, required: !1 },
    },
    setup(e) {
      let t = e,
        n = fi(),
        r = fm(`badge`, t),
        i = jd(),
        { orientation: a, size: o } = __(t),
        {
          isLeading: s,
          isTrailing: c,
          leadingIconName: l,
          trailingIconName: u,
        } = h_(r),
        d = X(() =>
          Lg({ extend: g1, ...(i.ui?.badge || {}) })({
            color: r.color,
            variant: r.variant,
            size: o.value ?? r.size,
            square: r.square || (!n.default && !r.label),
            fieldGroup: a.value,
          }),
        );
      return (e, t) => (
        U(),
        G(
          I(ap),
          {
            as: I(r).as,
            "data-slot": `base`,
            class: M(d.value.base({ class: [I(r).ui?.base, I(r).class] })),
          },
          {
            default: R(() => [
              V(e.$slots, `leading`, { ui: d.value }, () => [
                I(s) && I(l)
                  ? (U(),
                    G(
                      a_,
                      {
                        key: 0,
                        name: I(l),
                        "data-slot": `leadingIcon`,
                        class: M(
                          d.value.leadingIcon({ class: I(r).ui?.leadingIcon }),
                        ),
                      },
                      null,
                      8,
                      [`name`, `class`],
                    ))
                  : I(r).avatar
                    ? (U(),
                      G(
                        l_,
                        Y(
                          {
                            key: 1,
                            size:
                              I(r).ui?.leadingAvatarSize ||
                              d.value.leadingAvatarSize(),
                          },
                          I(r).avatar,
                          {
                            "data-slot": `leadingAvatar`,
                            class: d.value.leadingAvatar({
                              class: I(r).ui?.leadingAvatar,
                            }),
                          },
                        ),
                        null,
                        16,
                        [`size`, `class`],
                      ))
                    : J(``, !0),
              ]),
              V(e.$slots, `default`, { ui: d.value }, () => [
                I(r).label !== void 0 && I(r).label !== null
                  ? (U(),
                    W(
                      `span`,
                      {
                        key: 0,
                        "data-slot": `label`,
                        class: M(d.value.label({ class: I(r).ui?.label })),
                      },
                      N(I(r).label),
                      3,
                    ))
                  : J(``, !0),
              ]),
              V(e.$slots, `trailing`, { ui: d.value }, () => [
                I(c) && I(u)
                  ? (U(),
                    G(
                      a_,
                      {
                        key: 0,
                        name: I(u),
                        "data-slot": `trailingIcon`,
                        class: M(
                          d.value.trailingIcon({
                            class: I(r).ui?.trailingIcon,
                          }),
                        ),
                      },
                      null,
                      8,
                      [`name`, `class`],
                    ))
                  : J(``, !0),
              ]),
            ]),
            _: 3,
          },
          8,
          [`as`, `class`],
        )
      );
    },
  },
  v1 = { class: `grid gap-3 pt-2` },
  y1 = { class: `grid grid-cols-1 gap-3 sm:grid-cols-3` },
  b1 = { key: 2 },
  x1 = { class: `flex justify-between` },
  S1 = { class: `justify-self-start font-semibold` },
  C1 = { key: 0 },
  w1 = { key: 1, class: `mt-2 text-xs text-secondary` },
  T1 = B({
    __name: `ContradictPanel`,
    props: { contradictions: {} },
    setup(e) {
      let t = e,
        n = X(() => t.contradictions.counts ?? { high: 0, medium: 0, low: 0 }),
        r = X(() => t.contradictions.items ?? []),
        i = X(
          () =>
            r.value.length > 0 ||
            (n.value.high ?? 0) + (n.value.medium ?? 0) + (n.value.low ?? 0) >
              0,
        ),
        a = X(() => [
          { label: `Критичные`, value: n.value.high ?? 0, color: `error` },
          { label: `Средние`, value: n.value.medium ?? 0, color: `warning` },
          {
            label: `Незначительные`,
            value: n.value.low ?? 0,
            color: `secondary`,
          },
        ]);
      function o(e) {
        return e === `llm` ? `LLM` : `правило`;
      }
      return (t, n) => {
        let s = r1,
          c = _1,
          l = m_;
        return (
          U(),
          W(`div`, v1, [
            (n[0] ||= K(
              `div`,
              { class: `inline-block font-semibold text-lg` },
              [
                K(`span`, { class: `bg-elevated px-2 rounded-lg` }, `1`),
                Ua(` Внутренние противоречия `),
              ],
              -1,
            )),
            K(`div`, y1, [
              (U(!0),
              W(
                H,
                null,
                oi(
                  a.value,
                  (e) => (
                    U(),
                    G(
                      s,
                      {
                        key: e.label,
                        color: e.color,
                        description: e.value.toString(),
                        title: e.label,
                      },
                      null,
                      8,
                      [`color`, `description`, `title`],
                    )
                  ),
                ),
                128,
              )),
            ]),
            e.contradictions.summary
              ? (U(),
                G(
                  s,
                  { key: 0, title: e.contradictions.summary, color: `primary` },
                  null,
                  8,
                  [`title`],
                ))
              : J(``, !0),
            i.value
              ? (U(),
                W(`div`, b1, [
                  (U(!0),
                  W(
                    H,
                    null,
                    oi(
                      r.value,
                      (e, t) => (
                        U(),
                        G(
                          l,
                          {
                            key: `${e.code ?? `item`}-${t}`,
                            ui: { header: `border-none` },
                          },
                          {
                            header: R(() => [
                              K(`div`, x1, [
                                q(
                                  c,
                                  {
                                    label: I(d1)(e.severity),
                                    color: I(f1)(e.severity),
                                  },
                                  null,
                                  8,
                                  [`label`, `color`],
                                ),
                                K(`div`, S1, N(e.title || `Противоречие`), 1),
                                q(
                                  c,
                                  {
                                    color: `secondary`,
                                    variant: `soft`,
                                    class: `uppercase`,
                                    label: o(e.source),
                                  },
                                  null,
                                  8,
                                  [`label`],
                                ),
                              ]),
                            ]),
                            default: R(() => [
                              e.description
                                ? (U(), W(`div`, C1, N(e.description), 1))
                                : J(``, !0),
                              e.fields?.length
                                ? (U(),
                                  W(
                                    `div`,
                                    w1,
                                    ` Поля: ` + N(e.fields.join(`, `)),
                                    1,
                                  ))
                                : J(``, !0),
                            ]),
                            _: 2,
                          },
                          1024,
                        )
                      ),
                    ),
                    128,
                  )),
                ]))
              : (U(),
                G(s, {
                  key: 1,
                  icon: `i-lucide-check-check`,
                  title: `Формальных и смысловых противоречий не найдено.`,
                  color: `success`,
                })),
          ])
        );
      };
    },
  }),
  E1 = {
    slots: {
      root: `gap-2`,
      base: `relative overflow-hidden rounded-full bg-accented`,
      indicator: `rounded-full size-full transition-transform duration-200 ease-out motion-reduce:transition-none motion-reduce:data-[state=indeterminate]:animate-pulse`,
      status: `flex text-dimmed duration-200 ease-out motion-reduce:transition-none`,
      steps: `grid items-end`,
      step: `truncate text-end row-start-1 col-start-1 transition-opacity ease-out`,
    },
    variants: {
      animation: {
        carousel: ``,
        "carousel-inverse": ``,
        swing: ``,
        elastic: ``,
      },
      color: {
        primary: { indicator: `bg-primary`, steps: `text-primary` },
        secondary: { indicator: `bg-secondary`, steps: `text-secondary` },
        success: { indicator: `bg-success`, steps: `text-success` },
        info: { indicator: `bg-info`, steps: `text-info` },
        warning: { indicator: `bg-warning`, steps: `text-warning` },
        error: { indicator: `bg-error`, steps: `text-error` },
        neutral: { indicator: `bg-inverted`, steps: `text-highlighted` },
      },
      size: {
        "2xs": { status: `text-xs`, steps: `text-xs` },
        xs: { status: `text-xs`, steps: `text-xs` },
        sm: { status: `text-sm`, steps: `text-sm` },
        md: { status: `text-sm`, steps: `text-sm` },
        lg: { status: `text-sm`, steps: `text-sm` },
        xl: { status: `text-base`, steps: `text-base` },
        "2xl": { status: `text-base`, steps: `text-base` },
      },
      step: {
        active: { step: `opacity-100` },
        first: { step: `opacity-100 text-muted` },
        other: { step: `opacity-0` },
        last: { step: `` },
      },
      orientation: {
        horizontal: {
          root: `w-full flex flex-col`,
          base: `w-full`,
          status: `flex-row items-center justify-end w-(--percent) min-w-fit transition-[width]`,
        },
        vertical: {
          root: `h-full flex flex-row-reverse`,
          base: `h-full`,
          status: `flex-col justify-end h-(--percent) min-h-fit transition-[height]`,
        },
      },
      inverted: { true: { status: `self-end` } },
    },
    compoundVariants: [
      {
        inverted: !0,
        orientation: `horizontal`,
        class: { step: `text-start`, status: `flex-row-reverse` },
      },
      {
        inverted: !0,
        orientation: `vertical`,
        class: { steps: `items-start`, status: `flex-col-reverse` },
      },
      { orientation: `horizontal`, size: `2xs`, class: `h-px` },
      { orientation: `horizontal`, size: `xs`, class: `h-0.5` },
      { orientation: `horizontal`, size: `sm`, class: `h-1` },
      { orientation: `horizontal`, size: `md`, class: `h-2` },
      { orientation: `horizontal`, size: `lg`, class: `h-3` },
      { orientation: `horizontal`, size: `xl`, class: `h-4` },
      { orientation: `horizontal`, size: `2xl`, class: `h-5` },
      { orientation: `vertical`, size: `2xs`, class: `w-px` },
      { orientation: `vertical`, size: `xs`, class: `w-0.5` },
      { orientation: `vertical`, size: `sm`, class: `w-1` },
      { orientation: `vertical`, size: `md`, class: `w-2` },
      { orientation: `vertical`, size: `lg`, class: `w-3` },
      { orientation: `vertical`, size: `xl`, class: `w-4` },
      { orientation: `vertical`, size: `2xl`, class: `w-5` },
      {
        orientation: `horizontal`,
        animation: `carousel`,
        class: {
          indicator: `motion-safe:data-[state=indeterminate]:animate-[carousel_2s_linear_infinite] motion-safe:data-[state=indeterminate]:rtl:animate-[carousel-rtl_2s_linear_infinite]`,
        },
      },
      {
        orientation: `vertical`,
        animation: `carousel`,
        class: {
          indicator: `motion-safe:data-[state=indeterminate]:animate-[carousel-vertical_2s_linear_infinite]`,
        },
      },
      {
        orientation: `horizontal`,
        animation: `carousel-inverse`,
        class: {
          indicator: `motion-safe:data-[state=indeterminate]:animate-[carousel-inverse_2s_linear_infinite] motion-safe:data-[state=indeterminate]:rtl:animate-[carousel-inverse-rtl_2s_linear_infinite]`,
        },
      },
      {
        orientation: `vertical`,
        animation: `carousel-inverse`,
        class: {
          indicator: `motion-safe:data-[state=indeterminate]:animate-[carousel-inverse-vertical_2s_linear_infinite]`,
        },
      },
      {
        orientation: `horizontal`,
        animation: `swing`,
        class: {
          indicator: `motion-safe:data-[state=indeterminate]:animate-[swing_2s_var(--ease-in-out)_infinite]`,
        },
      },
      {
        orientation: `vertical`,
        animation: `swing`,
        class: {
          indicator: `motion-safe:data-[state=indeterminate]:animate-[swing-vertical_2s_var(--ease-in-out)_infinite]`,
        },
      },
      {
        orientation: `horizontal`,
        animation: `elastic`,
        class: {
          indicator: `relative motion-safe:data-[state=indeterminate]:animate-[elastic_2s_var(--ease-in-out)_infinite]`,
        },
      },
      {
        orientation: `vertical`,
        animation: `elastic`,
        class: {
          indicator: `relative motion-safe:data-[state=indeterminate]:animate-[elastic-vertical_2s_var(--ease-in-out)_infinite]`,
        },
      },
    ],
    defaultVariants: { animation: `carousel`, color: `primary`, size: `md` },
  },
  D1 = {
    __name: `Progress`,
    props: {
      as: { type: null, required: !1 },
      max: { type: [Number, Array], required: !1 },
      status: { type: Boolean, required: !1 },
      inverted: { type: Boolean, required: !1, default: !1 },
      size: { type: null, required: !1 },
      color: { type: null, required: !1 },
      orientation: { type: null, required: !1, default: `horizontal` },
      animation: { type: null, required: !1 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
      getValueLabel: { type: Function, required: !1 },
      getValueText: { type: Function, required: !1 },
      modelValue: { type: [Number, null], required: !1, default: null },
    },
    emits: [`update:modelValue`, `update:max`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = fi(),
        a = fm(`progress`, n),
        { dir: o } = nf(),
        s = jd(),
        c = pm(a, [`getValueLabel`, `getValueText`, `modelValue`], r),
        l = X(() => c.value.modelValue === null),
        u = X(() => Array.isArray(a.max)),
        d = X(() => {
          if (!l.value && a.max)
            return Array.isArray(a.max) ? a.max.length - 1 : Number(a.max);
        }),
        f = X(() => {
          if (!l.value)
            switch (!0) {
              case c.value.modelValue < 0:
                return 0;
              case c.value.modelValue > (d.value ?? 100):
                return 100;
              default:
                return Math.round(
                  (c.value.modelValue / (d.value ?? 100)) * 100,
                );
            }
        }),
        p = X(() => {
          if (f.value !== void 0)
            return a.orientation === `vertical`
              ? {
                  transform: `translateY(${a.inverted ? `` : `-`}${100 - f.value}%)`,
                }
              : o.value === `rtl`
                ? {
                    transform: `translateX(${a.inverted ? `-` : ``}${100 - f.value}%)`,
                  }
                : {
                    transform: `translateX(${a.inverted ? `` : `-`}${100 - f.value}%)`,
                  };
        }),
        m = X(() => ({ "--percent": `${Math.max(f.value ?? 0, 0)}%` }));
      function h(e) {
        return e === Number(a.modelValue);
      }
      function g(e) {
        return e === 0;
      }
      function _(e) {
        return e === d.value;
      }
      function v(e) {
        return (
          (e = Number(e)),
          h(e) && !g(e)
            ? `active`
            : g(e) && h(e)
              ? `first`
              : _(e) && h(e)
                ? `last`
                : `other`
        );
      }
      let y = X(() =>
          Lg({ extend: E1, ...(s.ui?.progress || {}) })({
            animation: a.animation,
            size: a.size,
            color: a.color,
            orientation: a.orientation,
            inverted: a.inverted,
          }),
        ),
        b = X(() =>
          Object.keys({
            ...E1.variants?.color,
            ...s.ui?.progress?.variants?.color,
          }),
        ),
        x = X(() => (a.color && !b.value.includes(a.color) ? a.color : void 0));
      return (e, t) => (
        U(),
        G(
          I(ap),
          {
            as: I(a).as,
            "data-orientation": I(a).orientation,
            "data-slot": `root`,
            class: M(y.value.root({ class: [I(a).ui?.root, I(a).class] })),
          },
          {
            default: R(() => [
              !l.value && (I(a).status || i.status)
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 0,
                      "data-slot": `status`,
                      class: M(y.value.status({ class: I(a).ui?.status })),
                      style: le(m.value),
                    },
                    [
                      V(e.$slots, `status`, { percent: f.value }, () => [
                        Ua(N(f.value) + `% `, 1),
                      ]),
                    ],
                    6,
                  ))
                : J(``, !0),
              q(
                I(Op),
                Y(I(c), {
                  max: d.value,
                  "data-slot": `base`,
                  class: y.value.base({ class: I(a).ui?.base }),
                  style: { transform: `translateZ(0)` },
                }),
                {
                  default: R(() => [
                    q(
                      I(kp),
                      {
                        "data-slot": `indicator`,
                        class: M(
                          y.value.indicator({ class: I(a).ui?.indicator }),
                        ),
                        style: le([
                          p.value,
                          x.value ? { backgroundColor: x.value } : void 0,
                        ]),
                      },
                      null,
                      8,
                      [`class`, `style`],
                    ),
                  ]),
                  _: 1,
                },
                16,
                [`max`, `class`],
              ),
              u.value
                ? (U(),
                  W(
                    `div`,
                    {
                      key: 1,
                      "data-slot": `steps`,
                      class: M(y.value.steps({ class: I(a).ui?.steps })),
                      style: le(x.value ? { color: x.value } : void 0),
                    },
                    [
                      (U(!0),
                      W(
                        H,
                        null,
                        oi(
                          I(a).max,
                          (t, n) => (
                            U(),
                            W(
                              `div`,
                              {
                                key: n,
                                "data-slot": `step`,
                                class: M(
                                  y.value.step({
                                    class: I(a).ui?.step,
                                    step: v(n),
                                  }),
                                ),
                              },
                              [
                                V(e.$slots, `step-${n}`, { step: t }, () => [
                                  Ua(N(t), 1),
                                ]),
                              ],
                              2,
                            )
                          ),
                        ),
                        128,
                      )),
                    ],
                    6,
                  ))
                : J(``, !0),
            ]),
            _: 3,
          },
          8,
          [`as`, `data-orientation`, `class`],
        )
      );
    },
  },
  O1 = { class: `grid gap-3 pt-2` },
  k1 = { class: `grid grid-cols-1 gap-3 sm:grid-cols-4` },
  A1 = { class: `sm:col-span-2` },
  j1 = { class: `font-semibold text-secondary` },
  M1 = { key: 1, class: `grid grid-cols-1 gap-3 sm:grid-cols-2` },
  N1 = { class: `font-semibold text-secondary` },
  P1 = { class: `font-semibold text-secondary` },
  F1 = { class: `grid grid-cols-1 gap-3 md:grid-cols-2` },
  I1 = { class: `flex items-center gap-2 py-2` },
  L1 = { key: 0, class: `list-empty` },
  R1 = { class: `flex items-center gap-2 py-2` },
  z1 = { key: 0 },
  B1 = { class: `flex items-center gap-2 py-2` },
  V1 = { key: 0 },
  H1 = { class: `flex items-center gap-2 py-2` },
  U1 = { key: 0 },
  W1 = B({
    __name: `FitPanel`,
    props: { fit: {} },
    setup(e) {
      let t = e,
        n = X(() => t.fit.verdict ?? `unknown`),
        r = X(() => {
          let e = t.fit.score;
          return e == null ? 0 : Math.min(100, Math.max(0, e));
        }),
        i = X(() => t.fit.strengths ?? []),
        a = X(() => t.fit.gaps ?? []),
        o = X(() => t.fit.matched_requirements ?? []),
        s = X(() => t.fit.unmatched_requirements ?? []),
        c = X(
          () =>
            t.fit.relevant_experience_years != null ||
            t.fit.required_experience_years != null,
        );
      return (t, l) => {
        let u = _1,
          d = m_,
          f = D1,
          p = r1,
          m = a_;
        return (
          U(),
          W(`div`, O1, [
            (l[9] ||= K(
              `div`,
              { class: `inline-block font-semibold text-lg` },
              [
                K(`span`, { class: `bg-gray-100 px-2 rounded-lg` }, `2`),
                Ua(` Соответствие должности `),
              ],
              -1,
            )),
            K(`div`, k1, [
              q(
                d,
                { variant: `soft` },
                {
                  default: R(() => [
                    (l[0] ||= K(
                      `div`,
                      { class: `font-semibold text-secondary pb-1` },
                      `РЕШЕНИЕ`,
                      -1,
                    )),
                    q(
                      u,
                      {
                        color: I(u1)(n.value),
                        size: `lg`,
                        label: I(l1)(n.value),
                      },
                      null,
                      8,
                      [`color`, `label`],
                    ),
                  ]),
                  _: 1,
                },
              ),
              K(`div`, A1, [
                q(
                  d,
                  { variant: `soft` },
                  {
                    default: R(() => [
                      (l[1] ||= K(
                        `div`,
                        { class: `font-semibold text-secondary` },
                        `ШКАЛА СООТВЕТСТВИЯ`,
                        -1,
                      )),
                      q(
                        f,
                        {
                          "model-value": r.value,
                          color: I(u1)(n.value),
                          status: ``,
                        },
                        null,
                        8,
                        [`model-value`, `color`],
                      ),
                    ]),
                    _: 1,
                  },
                ),
              ]),
              q(
                d,
                { variant: `soft` },
                {
                  default: R(() => [
                    (l[2] ||= K(
                      `div`,
                      { class: `font-semibold text-secondary pb-1` },
                      `УВЕРЕННОСТЬ`,
                      -1,
                    )),
                    K(`div`, j1, N(I(p1)(e.fit.confidence)), 1),
                  ]),
                  _: 1,
                },
              ),
            ]),
            e.fit.summary
              ? (U(),
                G(p, { key: 0, color: `info`, title: e.fit.summary }, null, 8, [
                  `title`,
                ]))
              : J(``, !0),
            c.value
              ? (U(),
                W(`div`, M1, [
                  q(
                    d,
                    { variant: `subtle` },
                    {
                      default: R(() => [
                        (l[3] ||= K(
                          `div`,
                          { class: `font-semibold text-secondary` },
                          `Релевантный опыт`,
                          -1,
                        )),
                        K(
                          `div`,
                          N1,
                          N(I(h1)(e.fit.relevant_experience_years)),
                          1,
                        ),
                      ]),
                      _: 1,
                    },
                  ),
                  q(
                    d,
                    { variant: `subtle` },
                    {
                      default: R(() => [
                        (l[4] ||= K(
                          `div`,
                          { class: `font-semibold text-secondary` },
                          `Требуется`,
                          -1,
                        )),
                        K(
                          `div`,
                          P1,
                          N(I(h1)(e.fit.required_experience_years)),
                          1,
                        ),
                      ]),
                      _: 1,
                    },
                  ),
                ]))
              : J(``, !0),
            K(`div`, F1, [
              q(d, null, {
                default: R(() => [
                  K(`div`, I1, [
                    q(m, { name: `i-lucide-rocket` }),
                    (l[5] ||= K(
                      `div`,
                      { class: `font-semibold text-secondary` },
                      `Сильные стороны`,
                      -1,
                    )),
                  ]),
                  K(`ul`, null, [
                    (U(!0),
                    W(
                      H,
                      null,
                      oi(i.value, (e) => (U(), W(`li`, { key: e }, N(e), 1))),
                      128,
                    )),
                    i.value.length ? J(``, !0) : (U(), W(`li`, L1, `—`)),
                  ]),
                  K(`div`, R1, [
                    q(m, { name: `i-lucide-thumbs-up` }),
                    (l[6] ||= K(
                      `div`,
                      { class: `font-semibold text-secondary` },
                      `Совпавшие требования`,
                      -1,
                    )),
                  ]),
                  K(`ul`, null, [
                    (U(!0),
                    W(
                      H,
                      null,
                      oi(o.value, (e) => (U(), W(`li`, { key: e }, N(e), 1))),
                      128,
                    )),
                    o.value.length ? J(``, !0) : (U(), W(`li`, z1, `—`)),
                  ]),
                ]),
                _: 1,
              }),
              q(d, null, {
                default: R(() => [
                  K(`div`, B1, [
                    q(m, { name: `i-lucide-triangle-alert` }),
                    (l[7] ||= K(
                      `div`,
                      { class: `font-semibold text-secondary` },
                      `Пробелы / риски`,
                      -1,
                    )),
                  ]),
                  K(`ul`, null, [
                    (U(!0),
                    W(
                      H,
                      null,
                      oi(a.value, (e) => (U(), W(`li`, { key: e }, N(e), 1))),
                      128,
                    )),
                    a.value.length ? J(``, !0) : (U(), W(`li`, V1, `—`)),
                  ]),
                  K(`div`, H1, [
                    q(m, { name: `i-lucide-ban` }),
                    (l[8] ||= K(
                      `div`,
                      { class: `font-semibold text-secondary` },
                      `Несовпавшие требования`,
                      -1,
                    )),
                  ]),
                  K(`ul`, null, [
                    (U(!0),
                    W(
                      H,
                      null,
                      oi(s.value, (e) => (U(), W(`li`, { key: e }, N(e), 1))),
                      128,
                    )),
                    s.value.length ? J(``, !0) : (U(), W(`li`, U1, `—`)),
                  ]),
                ]),
                _: 1,
              }),
            ]),
          ])
        );
      };
    },
  }),
  G1 = { class: `flex justify-between` },
  K1 = { class: `text-xl font-semibold my-1` },
  q1 = { class: `text-secondary text-sm mt-1` },
  J1 = { key: 0 },
  Y1 = { class: `text-sm text-secondary` },
  X1 = { key: 0 },
  Z1 = { key: 1 },
  Q1 = { class: `grid gap-3` },
  $1 = { class: `grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4` },
  e0 = { class: `relative pt-3` },
  t0 = {
    class: `max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-elevated p-3 pt-10 text-xs`,
  },
  n0 = B({
    __name: `ReportView`,
    props: { report: {} },
    setup(e) {
      let t = e,
        n = X(() => t.report.candidate ?? {}),
        r = X(() => t.report.contradictions ?? {}),
        i = X(() => t.report.fit ?? {}),
        a = X(() => t.report.analysis_errors ?? []),
        o = G_(
          X(() => t.report.generated_at),
          `YYYY-MM-DD (ddd)`,
          { locales: `ru-RU` },
        ),
        s = X(() => JSON.stringify(t.report, null, 2));
      function c() {
        let e = new Date().toISOString().replace(/[:.]/g, `-`);
        a1(t.report, `candidate_report_${e}.json`);
      }
      let l = [
        { title: `Возраст`, description: (e) => String(e.age ?? `—`) },
        { title: `Стаж по датам`, description: (e) => h1(e.career_span_years) },
        {
          title: `Образование`,
          description: (e) => String(e.education_count ?? 0),
        },
        {
          title: `Мест работы`,
          description: (e) => String(e.experience_count ?? 0),
        },
      ];
      return (t, u) => {
        let d = m_,
          f = r1,
          p = N_,
          m = t1;
        return (
          U(),
          G(d, null, {
            header: R(() => [
              K(`div`, G1, [
                K(`div`, null, [
                  (u[0] ||= K(
                    `div`,
                    { class: `text-primary font-semibold mb-1` },
                    `ОТЧЕТ О ПРОВЕРКЕ`,
                    -1,
                  )),
                  K(`div`, K1, N(n.value.full_name || `Кандидат без имени`), 1),
                  K(`div`, q1, [
                    Ua(
                      N(n.value.position_name || `Должность не указана`) + ` `,
                      1,
                    ),
                    n.value.department
                      ? (U(), W(`span`, J1, ` · ` + N(n.value.department), 1))
                      : J(``, !0),
                  ]),
                ]),
                K(`div`, Y1, [
                  e.report.model
                    ? (U(), W(`div`, X1, `Модель: ` + N(e.report.model), 1))
                    : J(``, !0),
                  I(o)
                    ? (U(), W(`div`, Z1, `Сформирован: ` + N(I(o)), 1))
                    : J(``, !0),
                ]),
              ]),
            ]),
            default: R(() => [
              K(`div`, Q1, [
                K(`div`, $1, [
                  (U(),
                  W(
                    H,
                    null,
                    oi(l, (e, t) =>
                      q(
                        d,
                        {
                          key: `${t}-${e.title}`,
                          variant: `subtle`,
                          title: e.title,
                          description: e.description(n.value),
                        },
                        null,
                        8,
                        [`title`, `description`],
                      ),
                    ),
                    64,
                  )),
                ]),
                q(T1, { contradictions: r.value }, null, 8, [`contradictions`]),
                q(W1, { fit: i.value }, null, 8, [`fit`]),
                (u[1] ||= K(
                  `div`,
                  { class: `inline-block font-semibold text-lg pt-2` },
                  [
                    K(`span`, { class: `bg-elevated px-2 rounded-lg` }, `3`),
                    Ua(` Рекомендация `),
                  ],
                  -1,
                )),
                q(
                  f,
                  {
                    icon: `i-lucide-lightbulb`,
                    color: I(u1)(i.value.verdict),
                    title: e.report.recommendation || `—`,
                  },
                  null,
                  8,
                  [`color`, `title`],
                ),
                a.value.length
                  ? (U(),
                    G(
                      f,
                      {
                        key: 0,
                        title: `Часть LLM-анализа не выполнена:`,
                        color: `error`,
                      },
                      {
                        description: R(() => [
                          K(`ul`, null, [
                            (U(!0),
                            W(
                              H,
                              null,
                              oi(
                                a.value,
                                (e, t) => (
                                  U(),
                                  W(`li`, { key: t }, [
                                    K(`code`, null, N(e.stage || `unknown`), 1),
                                    Ua(`: ` + N(e.message), 1),
                                  ])
                                ),
                              ),
                              128,
                            )),
                          ]),
                        ]),
                        _: 1,
                      },
                    ))
                  : J(``, !0),
                q(
                  m,
                  { class: `w-full no-print` },
                  {
                    content: R(() => [
                      K(`div`, e0, [
                        q(p, {
                          class: `absolute right-0 top-3 z-10`,
                          icon: `i-lucide-download`,
                          size: `sm`,
                          "aria-label": `Скачать отчёт в JSON`,
                          onClick: c,
                        }),
                        K(`pre`, t0, N(s.value), 1),
                      ]),
                    ]),
                    default: R(() => [
                      q(p, {
                        label: `Полный отчёт (JSON)`,
                        color: `secondary`,
                        variant: `subtle`,
                        "trailing-icon": `i-lucide-chevron-down`,
                        block: ``,
                      }),
                    ]),
                    _: 1,
                  },
                ),
              ]),
            ]),
            _: 1,
          })
        );
      };
    },
  });
function r0(e) {
  return (
    `schema` in e &&
    typeof e.coercer == `function` &&
    typeof e.validator == `function` &&
    typeof e.refiner == `function`
  );
}
function i0(e) {
  return `~standard` in e;
}
async function a0(e, t) {
  let n = await t[`~standard`].validate(e);
  return n.issues
    ? {
        errors:
          n.issues?.map((e) => ({
            name:
              e.path
                ?.map((e) => (typeof e == `object` ? e.key : e))
                .join(`.`) || ``,
            message: e.message,
          })) || [],
        result: null,
      }
    : { errors: null, result: n.value };
}
async function o0(e, t) {
  let [n, r] = t.validate(e);
  return n
    ? {
        errors: n
          .failures()
          .map((e) => ({ message: e.message, name: e.path.join(`.`) })),
        result: null,
      }
    : { errors: null, result: r };
}
function s0(e, t) {
  let n = P(t);
  if (i0(n)) return a0(e, n);
  if (r0(n)) return o0(e, n);
  throw Error(`Form validation failed: Unsupported form schema`);
}
function c0(e, t) {
  return t ? Hd(e, t) : e;
}
function l0(e, t, n) {
  return t ? e && (Ud(e, t, n), e) : Object.assign(e, n);
}
var u0 = class e extends Error {
    formId;
    errors;
    constructor(t, n) {
      (super(`Form validation exception`),
        (this.formId = t),
        (this.errors = n),
        Object.setPrototypeOf(this, e.prototype));
    }
  },
  d0 = { base: `` },
  f0 = {
    __name: `Form`,
    props: {
      id: { type: [String, Number], required: !1 },
      schema: { type: null, required: !1 },
      state: { type: null, required: !1 },
      validate: { type: Function, required: !1 },
      validateOn: {
        type: Array,
        required: !1,
        default() {
          return [`input`, `blur`, `change`];
        },
      },
      disabled: { type: Boolean, required: !1 },
      name: { type: String, required: !1 },
      validateOnInputDelay: { type: Number, required: !1, default: 300 },
      transform: { type: null, required: !1, default: () => !0 },
      nested: { type: Boolean, required: !1 },
      loadingAuto: { type: Boolean, required: !1, default: !0 },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
      onSubmit: { type: Function, required: !1 },
    },
    emits: [`submit`, `error`],
    setup(e, { expose: t, emit: n }) {
      let r = e,
        i = n,
        a = fm(`form`, r),
        o = jd(),
        s = X(() => Lg({ extend: d0, ...(o.ui?.form || {}) })),
        c = a.id ?? Er(),
        l = Or(`formRef`),
        u = wd(`form-${c}`),
        d = a.nested === !0 && Qn(y_, void 0),
        f = a.nested === !0 ? Qn(b_, void 0) : void 0,
        p = X(() =>
          f?.value ? (a.name ? c0(f.value, a.name) : f.value) : a.state,
        );
      (Zn(y_, u), Zn(b_, p));
      let m = F(new Map());
      (Kr(async () => {
        d &&
          (await In(),
          d.emit({
            type: `attach`,
            validate: w,
            clearDirty: S,
            formId: c,
            name: a.name,
            api: ue,
          }));
      }),
        Xr(() => {
          (u.reset(), d && d.emit({ type: `detach`, formId: c }));
        }),
        Kr(async () => {
          u.on(async (e) => {
            if (e.type === `attach`) {
              m.value.set(e.formId, {
                validate: e.validate,
                clearDirty: e.clearDirty,
                name: e.name,
                api: e.api,
              });
              return;
            }
            if (e.type === `detach`) {
              m.value.delete(e.formId);
              return;
            }
            if (
              (e.track !== !1 &&
                (e.type === `blur` && y.add(e.name),
                (e.type === `change` || e.type === `input`) &&
                  (_.add(e.name), te.set(e.name, b)),
                e.type === `input` && x.set(e.name, b),
                v.add(e.name)),
              e.validate === !1 ||
                !a.validateOn?.includes(e.type) ||
                T.value ||
                (e.type === `input` &&
                  (x.get(e.name) !== b || !(e.eager || y.has(e.name)))))
            )
              return;
            let t = (ee.get(e.name) ?? 0) + 1;
            ee.set(e.name, t);
            let n = b;
            await w({
              name: e.name,
              silent: !0,
              nested: !1,
              isCurrent: () => ee.get(e.name) === t && b === n,
            });
          });
        }));
      let h = F([]);
      Zn(T_, h);
      let g = F({});
      Zn(C_, g);
      let _ = Wt(new Set()),
        v = Wt(new Set()),
        y = Wt(new Set()),
        b = 0,
        x = new Map(),
        ee = new Map(),
        te = new Map();
      function S() {
        for (let e of _) te.get(e) !== b && _.delete(e);
        for (let e of m.value.values()) e.clearDirty();
      }
      function C(e) {
        return e.map((e) => ({
          ...e,
          id: e?.name ? g.value[e.name]?.id : void 0,
        }));
      }
      let ne = F(null);
      async function re() {
        let e = a.validate ? ((await a.validate(p.value)) ?? []) : [];
        if (a.schema) {
          let { errors: t, result: n } = await s0(p.value, a.schema);
          t ? (e = e.concat(t)) : (ne.value = n);
        }
        return C(e);
      }
      async function w(e = { silent: !1, nested: !1, transform: !1 }) {
        let t = e.name && !Array.isArray(e.name) ? [e.name] : e.name;
        t || b++;
        let n = [],
          r = [];
        if (!t && e.nested) {
          let t = Array.from(m.value.values()).map((t) => D(t, e)),
            i = await Promise.all(t);
          ((r = i
            .filter((e) => e.error)
            .flatMap((e) => e.error.errors.map((t) => ae(t, e.name)))),
            (n = i.filter((e) => e.output !== void 0)));
        }
        let i = await re();
        if (e.isCurrent?.() === !1) return !1;
        let a = [...i, ...r],
          o = a;
        if (t) {
          let e = ce(t);
          ((o = a.filter(e)),
            (h.value = [...h.value.filter((t) => !e(t)), ...o]));
        } else h.value = a;
        if (o.length) {
          if (e.silent) return !1;
          throw new u0(c, o);
        }
        if (e.transform) {
          let e = ne.value;
          return (
            n.forEach((t) => {
              t.name
                ? l0(ne.value, t.name, t.output)
                : (e = Object.assign(e ?? { ...P(p.value) }, t.output));
            }),
            e ?? p.value
          );
        }
        return p.value;
      }
      let T = F(!1);
      Zn(w_, Kt(T));
      async function ie(e) {
        T.value = !!a.loadingAuto;
        let t = e;
        try {
          ((t.data = await w({ nested: !0, transform: a.transform })),
            await a.onSubmit?.(t),
            S());
        } catch (e) {
          if (!(e instanceof u0)) throw e;
          let n = { ...t, errors: e.errors };
          i(`error`, n);
        } finally {
          T.value = !1;
        }
      }
      let E = X(() => a.disabled || T.value);
      Zn(
        v_,
        X(() => ({
          disabled: E.value,
          validateOnInputDelay: a.validateOnInputDelay,
        })),
      );
      async function D(e, t) {
        try {
          let n = await e.validate({ ...t, silent: !1 });
          return { name: e.name, output: n };
        } catch (t) {
          if (!(t instanceof u0)) throw t;
          return { name: e.name, error: t };
        }
      }
      function ae(e, t) {
        return !t || !e.name ? e : { ...e, name: t + `.` + e.name };
      }
      function O(e, t) {
        let n = t + `.`,
          r = e?.name?.startsWith(n) ? e.name.substring(n.length) : e.name;
        return { ...e, name: r };
      }
      function k(e, t) {
        return t
          ? e.filter((e) => e?.name?.startsWith(t + `.`)).map((e) => O(e, t))
          : e;
      }
      function A(e) {
        return e.api
          .getErrors()
          .map((t) => (e.name ? { ...t, name: e.name + `.` + t.name } : t));
      }
      function oe(e, t) {
        return !e || !t
          ? !0
          : e instanceof RegExp
            ? e.test(t)
            : t === e || (typeof e == `string` && e.startsWith(t + `.`));
      }
      function se(e, t) {
        if (!e || e instanceof RegExp) return e;
        if (t !== e)
          return typeof e == `string` && e.startsWith(t + `.`)
            ? e.substring(t.length + 1)
            : e;
      }
      function ce(e) {
        let t = new Set(e),
          n = e.map((e) => g.value?.[e]?.pattern).filter(Boolean);
        return (e) =>
          e.name ? (t.has(e.name) ? !0 : n.some((t) => t.test(e.name))) : !1;
      }
      function le(e, t) {
        return e.filter((e) =>
          t instanceof RegExp
            ? !(e.name && t.test(e.name))
            : !e.name || e.name !== t,
        );
      }
      function j(e) {
        return !e.name || !!g.value[e.name];
      }
      let ue = {
        validate: w,
        errors: h,
        setErrors(e, t) {
          let n = C(e.filter(j)),
            r = [];
          for (let n of m.value.values())
            if (oe(t, n.name)) {
              let i = k(e, n.name);
              (n.api.setErrors(i, se(t, n.name || ``)), r.push(...A(n)));
            }
          if (t) {
            let e = le(h.value, t);
            h.value = [...e, ...n, ...r];
          } else h.value = [...n, ...r];
        },
        async submit() {
          (l.value instanceof HTMLFormElement &&
            l.value.reportValidity() === !1) ||
            (await ie(new Event(`submit`)));
        },
        getErrors(e) {
          return e
            ? h.value.filter((t) =>
                e instanceof RegExp ? t.name && e.test(t.name) : t.name === e,
              )
            : h.value;
        },
        clear(e) {
          let t = e
              ? h.value.filter(
                  (t) =>
                    j(t) &&
                    (e instanceof RegExp
                      ? !(t.name && e.test(t.name))
                      : t.name !== e),
                )
              : [],
            n = [];
          for (let t of m.value.values())
            (oe(e, t.name) &&
              t.api.clear(e instanceof RegExp ? void 0 : se(e, t.name || ``)),
              n.push(...A(t)));
          h.value = [...t, ...n];
        },
        disabled: E,
        loading: T,
        dirty: X(
          () =>
            !!_.size ||
            Array.from(m.value.values()).some((e) => I(e.api.dirty)),
        ),
        dirtyFields: Kt(_),
        blurredFields: Kt(y),
        touchedFields: Kt(v),
      };
      return (
        t(ue),
        (e, t) => (
          U(),
          G(
            ri(I(d) ? `div` : `form`),
            {
              id: I(c),
              ref_key: `formRef`,
              ref: l,
              name: I(d) ? void 0 : I(a).name,
              method: I(d) ? void 0 : `post`,
              class: M(s.value({ class: [I(a).ui?.base, I(a).class] })),
              onSubmit: os(ie, [`prevent`]),
            },
            {
              default: R(() => [
                V(e.$slots, `default`, { errors: h.value, loading: T.value }),
              ]),
              _: 3,
            },
            40,
            [`id`, `name`, `method`, `class`],
          )
        )
      );
    },
  },
  p0 = {
    base: `relative`,
    variants: {
      size: { xs: ``, sm: ``, md: ``, lg: ``, xl: `` },
      orientation: {
        horizontal: `inline-flex -space-x-px`,
        vertical: `flex flex-col -space-y-px`,
      },
    },
    defaultVariants: { size: `md` },
  },
  m0 = {
    __name: `FieldGroup`,
    props: {
      as: { type: null, required: !1 },
      size: { type: null, required: !1 },
      orientation: { type: null, required: !1, default: `horizontal` },
      class: { type: null, required: !1 },
      ui: { type: Object, required: !1 },
    },
    setup(e) {
      let t = fm(`fieldGroup`, e),
        n = jd(),
        r = X(() => Lg({ extend: p0, ...(n.ui?.fieldGroup || {}) }));
      return (
        Zn(
          g_,
          X(() => ({ orientation: t.orientation, size: t.size })),
        ),
        (e, n) => (
          U(),
          G(
            I(ap),
            {
              as: I(t).as,
              "data-orientation": I(t).orientation,
              class: M(
                r.value({
                  orientation: I(t).orientation,
                  class: [I(t).ui?.base, I(t).class],
                }),
              ),
            },
            { default: R(() => [V(e.$slots, `default`)]), _: 3 },
            8,
            [`as`, `data-orientation`, `class`],
          )
        )
      );
    },
  },
  h0 = {
    slots: {
      root: `relative inline-flex items-center`,
      base: [
        `w-full rounded-md border-0 appearance-none placeholder:text-dimmed disabled:cursor-not-allowed disabled:opacity-75`,
        `transition-colors`,
      ],
      leading: `absolute start-0 flex items-start`,
      leadingIcon: `shrink-0 text-dimmed`,
      leadingAvatar: `shrink-0`,
      leadingAvatarSize: ``,
      trailing: `absolute end-0 flex items-start`,
      trailingIcon: `shrink-0 text-dimmed`,
    },
    variants: {
      fieldGroup: {
        horizontal: {
          root: `group has-focus-visible:z-[1]`,
          base: `group-not-only:group-first:rounded-e-none group-not-only:group-last:rounded-s-none group-not-last:group-not-first:rounded-none`,
        },
        vertical: {
          root: `group has-focus-visible:z-[1]`,
          base: `group-not-only:group-first:rounded-b-none group-not-only:group-last:rounded-t-none group-not-last:group-not-first:rounded-none`,
        },
      },
      size: {
        xs: {
          base: `px-2 py-1 text-sm/4 gap-1`,
          leading: `ps-2 inset-y-1`,
          trailing: `pe-2 inset-y-1`,
          leadingIcon: `size-4`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-4`,
        },
        sm: {
          base: `px-2.5 py-1.5 text-sm/4 gap-1.5`,
          leading: `ps-2.5 inset-y-1.5`,
          trailing: `pe-2.5 inset-y-1.5`,
          leadingIcon: `size-4`,
          leadingAvatarSize: `3xs`,
          trailingIcon: `size-4`,
        },
        md: {
          base: `px-2.5 py-1.5 text-base/5 gap-1.5`,
          leading: `ps-2.5 inset-y-1.5`,
          trailing: `pe-2.5 inset-y-1.5`,
          leadingIcon: `size-5`,
          leadingAvatarSize: `2xs`,
          trailingIcon: `size-5`,
        },
        lg: {
          base: `px-3 py-2 text-base/5 gap-2`,
          leading: `ps-3 inset-y-2`,
          trailing: `pe-3 inset-y-2`,
          leadingIcon: `size-5`,
          leadingAvatarSize: `2xs`,
          trailingIcon: `size-5`,
        },
        xl: {
          base: `px-3 py-2 text-base gap-2`,
          leading: `ps-3 inset-y-2`,
          trailing: `pe-3 inset-y-2`,
          leadingIcon: `size-6`,
          leadingAvatarSize: `xs`,
          trailingIcon: `size-6`,
        },
      },
      variant: {
        outline: `text-highlighted bg-default ring ring-inset ring-accented`,
        soft: `text-highlighted bg-elevated/50 hover:bg-elevated focus:bg-elevated disabled:bg-elevated/50`,
        subtle: `text-highlighted bg-elevated ring ring-inset ring-accented`,
        ghost: `text-highlighted bg-transparent hover:bg-elevated focus:bg-elevated disabled:bg-transparent dark:disabled:bg-transparent`,
        none: `text-highlighted bg-transparent focus:outline-none`,
      },
      color: {
        primary: ``,
        secondary: ``,
        success: ``,
        info: ``,
        warning: ``,
        error: ``,
        neutral: ``,
      },
      leading: { true: `` },
      trailing: { true: `` },
      loading: { true: `` },
      highlight: { true: `` },
      fixed: { false: `` },
      type: {
        file: `file:me-1.5 file:font-medium file:text-muted file:outline-none`,
      },
      autoresize: { true: { base: `resize-none` } },
    },
    compoundVariants: [
      {
        color: `primary`,
        variant: [`outline`, `subtle`],
        class: `outline-primary/25 focus-visible:outline-3 focus-visible:ring-primary`,
      },
      {
        color: `secondary`,
        variant: [`outline`, `subtle`],
        class: `outline-secondary/25 focus-visible:outline-3 focus-visible:ring-secondary`,
      },
      {
        color: `success`,
        variant: [`outline`, `subtle`],
        class: `outline-success/25 focus-visible:outline-3 focus-visible:ring-success`,
      },
      {
        color: `info`,
        variant: [`outline`, `subtle`],
        class: `outline-info/25 focus-visible:outline-3 focus-visible:ring-info`,
      },
      {
        color: `warning`,
        variant: [`outline`, `subtle`],
        class: `outline-warning/25 focus-visible:outline-3 focus-visible:ring-warning`,
      },
      {
        color: `error`,
        variant: [`outline`, `subtle`],
        class: `outline-error/25 focus-visible:outline-3 focus-visible:ring-error`,
      },
      {
        color: `primary`,
        variant: [`soft`, `ghost`],
        class: `outline-primary/25 focus-visible:outline-3`,
      },
      {
        color: `secondary`,
        variant: [`soft`, `ghost`],
        class: `outline-secondary/25 focus-visible:outline-3`,
      },
      {
        color: `success`,
        variant: [`soft`, `ghost`],
        class: `outline-success/25 focus-visible:outline-3`,
      },
      {
        color: `info`,
        variant: [`soft`, `ghost`],
        class: `outline-info/25 focus-visible:outline-3`,
      },
      {
        color: `warning`,
        variant: [`soft`, `ghost`],
        class: `outline-warning/25 focus-visible:outline-3`,
      },
      {
        color: `error`,
        variant: [`soft`, `ghost`],
        class: `outline-error/25 focus-visible:outline-3`,
      },
      {
        color: `primary`,
        highlight: !0,
        class: `ring ring-inset ring-primary`,
      },
      {
        color: `secondary`,
        highlight: !0,
        class: `ring ring-inset ring-secondary`,
      },
      {
        color: `success`,
        highlight: !0,
        class: `ring ring-inset ring-success`,
      },
      { color: `info`, highlight: !0, class: `ring ring-inset ring-info` },
      {
        color: `warning`,
        highlight: !0,
        class: `ring ring-inset ring-warning`,
      },
      { color: `error`, highlight: !0, class: `ring ring-inset ring-error` },
      {
        color: `neutral`,
        variant: [`outline`, `subtle`],
        class: `outline-inverted/25 focus-visible:outline-3 focus-visible:ring-inverted`,
      },
      {
        color: `neutral`,
        variant: [`soft`, `ghost`],
        class: `outline-inverted/25 focus-visible:outline-3`,
      },
      {
        color: `neutral`,
        highlight: !0,
        class: `ring ring-inset ring-inverted`,
      },
      { leading: !0, size: `xs`, class: `ps-7` },
      { leading: !0, size: `sm`, class: `ps-8` },
      { leading: !0, size: `md`, class: `ps-9` },
      { leading: !0, size: `lg`, class: `ps-10` },
      { leading: !0, size: `xl`, class: `ps-11` },
      { trailing: !0, size: `xs`, class: `pe-7` },
      { trailing: !0, size: `sm`, class: `pe-8` },
      { trailing: !0, size: `md`, class: `pe-9` },
      { trailing: !0, size: `lg`, class: `pe-10` },
      { trailing: !0, size: `xl`, class: `pe-11` },
      { loading: !0, leading: !0, class: { leadingIcon: `animate-spin` } },
      {
        loading: !0,
        leading: !1,
        trailing: !0,
        class: { trailingIcon: `animate-spin` },
      },
      { fixed: !1, size: `xs`, class: `md:text-xs` },
      { fixed: !1, size: `sm`, class: `md:text-xs` },
      { fixed: !1, size: `md`, class: `md:text-sm` },
      { fixed: !1, size: `lg`, class: `md:text-sm` },
    ],
    defaultVariants: { size: `md`, color: `primary`, variant: `outline` },
  },
  g0 = [`id`, `value`, `name`, `rows`, `placeholder`, `disabled`, `required`],
  _0 = Object.assign(
    { inheritAttrs: !1 },
    {
      __name: `Textarea`,
      props: {
        as: { type: null, required: !1 },
        id: { type: String, required: !1 },
        name: { type: String, required: !1 },
        placeholder: { type: String, required: !1 },
        color: { type: null, required: !1 },
        variant: { type: null, required: !1 },
        size: { type: null, required: !1 },
        required: { type: Boolean, required: !1 },
        autofocus: { type: Boolean, required: !1 },
        autofocusDelay: { type: Number, required: !1, default: 0 },
        autoresize: { type: Boolean, required: !1 },
        autoresizeDelay: { type: Number, required: !1, default: 0 },
        disabled: { type: Boolean, required: !1 },
        rows: { type: Number, required: !1, default: 3 },
        maxrows: { type: Number, required: !1, default: 0 },
        highlight: { type: Boolean, required: !1 },
        fixed: { type: Boolean, required: !1 },
        defaultValue: { type: null, required: !1 },
        modelValue: { type: null, required: !1 },
        modelModifiers: { type: null, required: !1 },
        class: { type: null, required: !1 },
        ui: { type: Object, required: !1 },
        icon: { type: null, required: !1 },
        avatar: { type: Object, required: !1 },
        leading: { type: Boolean, required: !1 },
        leadingIcon: { type: null, required: !1 },
        trailing: { type: Boolean, required: !1 },
        trailingIcon: { type: null, required: !1 },
        loading: { type: Boolean, required: !1 },
        loadingIcon: { type: null, required: !1 },
      },
      emits: [`update:modelValue`, `blur`, `change`],
      setup(e, { expose: t, emit: n }) {
        let r = e,
          i = n,
          a = fi(),
          o = fm(`textarea`, r),
          s = Od(o, `modelValue`, i, { defaultValue: o.defaultValue }),
          c = jd(),
          {
            emitFormFocus: l,
            emitFormBlur: u,
            emitFormInput: d,
            emitFormChange: f,
            size: p,
            color: m,
            id: h,
            name: g,
            highlight: _,
            disabled: v,
            ariaAttrs: y,
          } = E_(r, { deferInputValidation: !0 }),
          b = X(() => m.value ?? o.color),
          x = X(() => _.value ?? o.highlight),
          ee = X(() => p.value ?? o.size),
          te = X(() => v.value ?? o.disabled),
          {
            isLeading: S,
            isTrailing: C,
            leadingIconName: ne,
            trailingIconName: re,
          } = h_(o),
          w = X(() =>
            Lg({ extend: h0, ...(c.ui?.textarea || {}) })({
              color: b.value,
              variant: o.variant,
              size: ee.value,
              loading: o.loading,
              highlight: x.value,
              fixed: o.fixed,
              autoresize: o.autoresize,
              leading: S.value || !!o.avatar || !!a.leading,
              trailing: C.value || !!a.trailing,
            }),
          ),
          T = Or(`textareaRef`);
        function ie(e) {
          (o.modelModifiers?.trim &&
            (typeof e == `string` || e == null) &&
            (e = e?.trim() ?? null),
            o.modelModifiers?.number && (e = Wd(e)),
            o.modelModifiers?.nullable && Gd(e) && (e = null),
            o.modelModifiers?.optional &&
              !o.modelModifiers?.nullable &&
              e !== null &&
              Gd(e) &&
              (e = void 0),
            (s.value = e),
            d());
        }
        function E(e) {
          (k(), o.modelModifiers?.lazy || ie(e.target.value));
        }
        function D(e) {
          let t = e.target.value;
          (o.modelModifiers?.lazy && ie(t),
            o.modelModifiers?.trim && (e.target.value = t.trim()),
            f(),
            i(`change`, e));
        }
        function ae(e) {
          (u(), i(`blur`, e));
        }
        function O() {
          o.autofocus && T.value?.focus();
        }
        function k() {
          if (o.autoresize && T.value) {
            T.value.rows = o.rows;
            let e = T.value.style.overflow;
            T.value.style.overflow = `hidden`;
            let t = window.getComputedStyle(T.value),
              n =
                Number.parseInt(t.paddingTop) +
                Number.parseInt(t.paddingBottom),
              r = Number.parseInt(t.lineHeight),
              { scrollHeight: i } = T.value,
              a = (i - n) / r;
            (a > o.rows &&
              (T.value.rows = o.maxrows ? Math.min(a, o.maxrows) : a),
              (T.value.style.overflow = e));
          }
        }
        z(s, () => {
          In(k);
        });
        let A, oe;
        return (
          Kr(() => {
            ((A = setTimeout(() => {
              O();
            }, o.autofocusDelay)),
              (oe = setTimeout(async () => {
                (await In(), k());
              }, o.autoresizeDelay)));
          }),
          Ae(() => {
            (clearTimeout(A), clearTimeout(oe));
          }),
          t({ textareaRef: T, autoResize: k }),
          (e, t) => (
            U(),
            G(
              I(ap),
              {
                as: I(o).as,
                "data-slot": e.$attrs[`data-slot`] ?? `root`,
                class: M(w.value.root({ class: [I(o).ui?.root, I(o).class] })),
              },
              {
                default: R(() => [
                  K(
                    `textarea`,
                    Y(
                      {
                        id: I(h),
                        ref_key: `textareaRef`,
                        ref: T,
                        value: I(s),
                        name: I(g),
                        rows: I(o).rows,
                        placeholder: I(o).placeholder,
                        class: w.value.base({ class: I(o).ui?.base }),
                        disabled: te.value,
                        required: I(o).required,
                      },
                      { ...e.$attrs, ...I(y) },
                      {
                        "data-slot": `base`,
                        onInput: E,
                        onBlur: ae,
                        onChange: D,
                        onFocus: (t[0] ||= (...e) => I(l) && I(l)(...e)),
                      },
                    ),
                    null,
                    16,
                    g0,
                  ),
                  V(e.$slots, `default`, { ui: w.value }),
                  I(S) || I(o).avatar || a.leading
                    ? (U(),
                      W(
                        `span`,
                        {
                          key: 0,
                          "data-slot": `leading`,
                          class: M(
                            w.value.leading({ class: I(o).ui?.leading }),
                          ),
                        },
                        [
                          V(e.$slots, `leading`, { ui: w.value }, () => [
                            I(S) && I(ne)
                              ? (U(),
                                G(
                                  a_,
                                  {
                                    key: 0,
                                    name: I(ne),
                                    "data-slot": `leadingIcon`,
                                    class: M(
                                      w.value.leadingIcon({
                                        class: I(o).ui?.leadingIcon,
                                      }),
                                    ),
                                  },
                                  null,
                                  8,
                                  [`name`, `class`],
                                ))
                              : I(o).avatar
                                ? (U(),
                                  G(
                                    l_,
                                    Y(
                                      {
                                        key: 1,
                                        size:
                                          I(o).ui?.leadingAvatarSize ||
                                          w.value.leadingAvatarSize(),
                                      },
                                      I(o).avatar,
                                      {
                                        "data-slot": `leadingAvatar`,
                                        class: w.value.leadingAvatar({
                                          class: I(o).ui?.leadingAvatar,
                                        }),
                                      },
                                    ),
                                    null,
                                    16,
                                    [`size`, `class`],
                                  ))
                                : J(``, !0),
                          ]),
                        ],
                        2,
                      ))
                    : J(``, !0),
                  I(C) || a.trailing
                    ? (U(),
                      W(
                        `span`,
                        {
                          key: 1,
                          "data-slot": `trailing`,
                          class: M(
                            w.value.trailing({ class: I(o).ui?.trailing }),
                          ),
                        },
                        [
                          V(e.$slots, `trailing`, { ui: w.value }, () => [
                            I(re)
                              ? (U(),
                                G(
                                  a_,
                                  {
                                    key: 0,
                                    name: I(re),
                                    "data-slot": `trailingIcon`,
                                    class: M(
                                      w.value.trailingIcon({
                                        class: I(o).ui?.trailingIcon,
                                        leading: I(S),
                                      }),
                                    ),
                                  },
                                  null,
                                  8,
                                  [`name`, `class`],
                                ))
                              : J(``, !0),
                          ]),
                        ],
                        2,
                      ))
                    : J(``, !0),
                ]),
                _: 3,
              },
              8,
              [`as`, `data-slot`, `class`],
            )
          )
        );
      },
    },
  );
function v0(e, t) {
  let n = t
    .split(`,`)
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (!n.length) return !0;
  let r = e.name.toLowerCase(),
    i = e.type.toLowerCase();
  return n.some((e) =>
    e === `*` || e === `*/*`
      ? !0
      : e.startsWith(`.`)
        ? r.endsWith(e)
        : e.endsWith(`/*`)
          ? i.startsWith(e.slice(0, -1))
          : i === e,
  );
}
function y0(e) {
  let {
      accept: t = `*`,
      reset: n = !1,
      multiple: r = !1,
      dropzone: i = !0,
      onUpdate: a,
      onReject: o,
    } = e,
    s = F(),
    c = F(),
    l = (e, n = !1) => {
      if (e && e.length !== 0) {
        if ((e instanceof FileList && (e = Array.from(e)), n)) {
          let n = [];
          if (
            ((e = e.filter((e) => (v0(e, I(t)) ? !0 : (n.push(e), !1)))),
            n.length && o?.(n),
            !e.length)
          )
            return;
        }
        if ((e.length > 1 && !I(r) && (e = [e[0]]), n && s.value?.$el))
          try {
            let t = new DataTransfer();
            (e.forEach((e) => t.items.add(e)), (s.value.$el.files = t.files));
          } catch (e) {
            console.warn(`Could not sync files to input element:`, e);
          }
        a(e);
      }
    },
    u = F(!1),
    d = Wt({ open: () => {} });
  function f() {
    d.open();
  }
  return (
    Kr(() => {
      z(
        () => I(i),
        (e, t, n) => {
          if (!e) return;
          let r = Oe();
          (r.run(() => {
            let { isOverDropZone: e } = Sd(c, {
              checkValidity: (e) =>
                Array.from(e).some((e) => e.kind === `file`),
              onDrop: (e) => l(e, !0),
            });
            z(e, (e) => {
              u.value = e;
            });
          }),
            n(() => {
              (r.stop(), (u.value = !1));
            }));
        },
        { immediate: !0 },
      );
      let { onChange: e, open: a } = Dd({
        accept: t,
        multiple: r,
        input: X(() => I(s)?.$el),
        reset: n,
      });
      ((d.open = a), e((e) => l(e, !1)));
    }),
    { isDragging: u, open: f, inputRef: s, dropzoneRef: c }
  );
}
function b0(e) {
  if (e === void 0) return;
  if (e === 0) return `0B`;
  let t = 1024,
    n = [`B`, `KB`, `MB`, `GB`, `TB`],
    r = Math.min(Math.floor(Math.log(e) / Math.log(t)), n.length - 1),
    i = e / t ** r;
  return `${r === 0 ? i.toString() : i.toFixed(0)}${n[r]}`;
}
var x0 = {
    slots: {
      root: `relative flex flex-col`,
      base: [
        `w-full flex-1 bg-default border border-default flex flex-col gap-2 items-stretch justify-center rounded-lg focus-visible:outline-3`,
        `transition-[background] ease-out`,
      ],
      wrapper: `flex flex-col items-center justify-center text-center`,
      icon: `shrink-0`,
      avatar: `shrink-0`,
      label: `font-medium text-default mt-2`,
      description: `text-muted mt-1`,
      actions: `flex flex-wrap gap-1.5 shrink-0 mt-4`,
      files: ``,
      file: `relative`,
      fileLeadingAvatar: `shrink-0`,
      fileWrapper: `flex flex-col min-w-0`,
      fileName: `text-default truncate`,
      fileSize: `text-muted truncate`,
      fileTrailingButton: ``,
    },
    variants: {
      color: {
        primary: ``,
        secondary: ``,
        success: ``,
        info: ``,
        warning: ``,
        error: ``,
        neutral: ``,
      },
      variant: { area: { wrapper: `px-4 py-3`, base: `p-4` }, button: {} },
      size: {
        xs: {
          base: `text-xs`,
          icon: `size-4`,
          file: `text-xs px-2 py-1 gap-1`,
          fileWrapper: `flex-row gap-1`,
        },
        sm: {
          base: `text-xs`,
          icon: `size-4`,
          file: `text-xs px-2.5 py-1.5 gap-1.5`,
          fileWrapper: `flex-row gap-1`,
        },
        md: {
          base: `text-sm`,
          icon: `size-5`,
          file: `text-xs px-2.5 py-1.5 gap-1.5`,
        },
        lg: {
          base: `text-sm`,
          icon: `size-5`,
          file: `text-sm px-3 py-2 gap-2`,
          fileSize: `text-xs`,
        },
        xl: {
          base: `text-base`,
          icon: `size-6`,
          file: `text-sm px-3 py-2 gap-2`,
        },
      },
      layout: {
        list: {
          root: `gap-2 items-start`,
          files: `flex flex-col w-full gap-2`,
          file: `min-w-0 flex items-center border border-default rounded-md w-full`,
          fileTrailingButton: `ms-auto`,
        },
        grid: {
          fileWrapper: `hidden`,
          fileLeadingAvatar: `size-full rounded-lg`,
          fileTrailingButton: `absolute -top-1.5 -end-1.5 p-0 rounded-full border-2 border-bg`,
        },
      },
      position: { inside: ``, outside: `` },
      dropzone: { true: `border-dashed data-[dragging=true]:bg-elevated/25` },
      interactive: { true: `` },
      highlight: { true: `` },
      multiple: { true: `` },
      disabled: { true: `cursor-not-allowed opacity-75` },
    },
    compoundVariants: [
      {
        color: `primary`,
        class: `outline-primary/25 focus-visible:outline-3 focus-visible:border-primary`,
      },
      {
        color: `secondary`,
        class: `outline-secondary/25 focus-visible:outline-3 focus-visible:border-secondary`,
      },
      {
        color: `success`,
        class: `outline-success/25 focus-visible:outline-3 focus-visible:border-success`,
      },
      {
        color: `info`,
        class: `outline-info/25 focus-visible:outline-3 focus-visible:border-info`,
      },
      {
        color: `warning`,
        class: `outline-warning/25 focus-visible:outline-3 focus-visible:border-warning`,
      },
      {
        color: `error`,
        class: `outline-error/25 focus-visible:outline-3 focus-visible:border-error`,
      },
      { color: `primary`, highlight: !0, class: `border-primary` },
      { color: `secondary`, highlight: !0, class: `border-secondary` },
      { color: `success`, highlight: !0, class: `border-success` },
      { color: `info`, highlight: !0, class: `border-info` },
      { color: `warning`, highlight: !0, class: `border-warning` },
      { color: `error`, highlight: !0, class: `border-error` },
      {
        color: `neutral`,
        class: `outline-inverted/25 focus-visible:outline-3 focus-visible:border-inverted`,
      },
      { color: `neutral`, highlight: !0, class: `border-inverted` },
      { size: `xs`, layout: `list`, class: { fileTrailingButton: `-me-1` } },
      { size: `sm`, layout: `list`, class: { fileTrailingButton: `-me-1.5` } },
      { size: `md`, layout: `list`, class: { fileTrailingButton: `-me-1.5` } },
      { size: `lg`, layout: `list`, class: { fileTrailingButton: `-me-2` } },
      { size: `xl`, layout: `list`, class: { fileTrailingButton: `-me-2` } },
      { variant: `button`, size: `xs`, class: { base: `p-1` } },
      { variant: `button`, size: `sm`, class: { base: `p-1.5` } },
      { variant: `button`, size: `md`, class: { base: `p-1.5` } },
      { variant: `button`, size: `lg`, class: { base: `p-2` } },
      { variant: `button`, size: `xl`, class: { base: `p-2` } },
      {
        layout: `grid`,
        multiple: !0,
        class: {
          files: `grid grid-cols-2 md:grid-cols-3 gap-4 w-full`,
          file: `p-0 aspect-square`,
        },
      },
      { layout: `grid`, multiple: !1, class: { file: `absolute inset-0 p-0` } },
      { interactive: !0, disabled: !1, class: `hover:bg-elevated/25` },
    ],
    defaultVariants: { color: `primary`, variant: `area`, size: `md` },
  },
  S0 = Object.assign(
    { inheritAttrs: !1 },
    {
      __name: `FileUpload`,
      props: hi(
        {
          as: { type: null, required: !1 },
          id: { type: String, required: !1 },
          name: { type: String, required: !1 },
          icon: { type: [String, Boolean], required: !1, skipCheck: !0 },
          label: { type: String, required: !1 },
          description: { type: String, required: !1 },
          color: { type: null, required: !1 },
          variant: { type: null, required: !1 },
          size: { type: null, required: !1 },
          layout: { type: null, required: !1, default: `grid` },
          position: { type: null, required: !1, default: `outside` },
          highlight: { type: Boolean, required: !1 },
          accept: { type: String, required: !1, default: `*` },
          modelValue: { type: null, required: !1 },
          multiple: { type: Boolean, required: !1, default: !1 },
          reset: { type: Boolean, required: !1, default: !1 },
          dropzone: { type: Boolean, required: !1, default: !0 },
          interactive: { type: Boolean, required: !1, default: !0 },
          required: { type: Boolean, required: !1 },
          disabled: { type: Boolean, required: !1 },
          fileIcon: { type: null, required: !1 },
          fileImage: { type: Boolean, required: !1, default: !0 },
          fileDelete: { type: [Boolean, Object], required: !1, default: !0 },
          fileDeleteIcon: { type: null, required: !1 },
          preview: { type: Boolean, required: !1, default: !0 },
          class: { type: null, required: !1 },
          ui: { type: Object, required: !1 },
        },
        { modelValue: { type: null }, modelModifiers: {} },
      ),
      emits: hi([`change`, `reject`], [`update:modelValue`]),
      setup(e, { expose: t, emit: n }) {
        let r = e,
          i = n,
          a = fi(),
          o = Fi(e, `modelValue`),
          s = fm(`fileUpload`, r),
          c = jd(),
          { t: l } = nf(),
          [u, d] = Zu(),
          { accept: f, multiple: p, reset: m } = fn(r),
          {
            isDragging: h,
            open: g,
            inputRef: _,
            dropzoneRef: v,
          } = y0({
            accept: f,
            reset: m,
            multiple: p,
            dropzone: hn(() => s.dropzone),
            onUpdate: ce,
            onReject: le,
          }),
          {
            emitFormInput: y,
            emitFormChange: b,
            id: x,
            name: ee,
            size: te,
            color: S,
            highlight: C,
            disabled: ne,
            ariaAttrs: re,
          } = E_(r),
          w = X(() => S.value ?? s.color),
          T = X(() => C.value ?? s.highlight),
          ie = X(() => te.value ?? s.size),
          E = X(() => ne.value ?? s.disabled),
          D = X(() => (s.multiple ? `area` : s.variant)),
          ae = X(() =>
            s.variant === `button` && !s.multiple ? `grid` : s.layout,
          ),
          O = X(() =>
            ae.value === `grid` && s.multiple
              ? `inside`
              : D.value === `button`
                ? `outside`
                : s.position,
          ),
          k = X(() =>
            Lg({ extend: x0, ...(c.ui?.fileUpload || {}) })({
              dropzone: s.dropzone,
              interactive: s.interactive,
              color: w.value,
              size: ie.value,
              variant: D.value,
              layout: ae.value,
              position: O.value,
              multiple: s.multiple,
              highlight: T.value,
              disabled: E.value,
            }),
          );
        function A(e) {
          return s.fileImage ? e.avatar : void 0;
        }
        function oe(e) {
          if (s.fileImage) {
            if (e.avatar?.src) return e.avatar.src;
            if (e instanceof File) return URL.createObjectURL(e);
          }
        }
        function se(e) {
          o.value = e;
        }
        function ce(e, t = !1) {
          if (E.value) return;
          s.multiple
            ? se([...(t ? [] : o.value || []), ...e])
            : se(e[0] ?? null);
          let n = new Event(`change`, { target: { value: o.value } });
          (i(`change`, n), b(), y());
        }
        function le(e) {
          E.value || i(`reject`, e);
        }
        function j(e) {
          if (!o.value) return;
          if (!s.multiple || e === void 0) {
            (ce([], !0), v.value?.focus());
            return;
          }
          let t = [...o.value];
          (t.splice(e, 1), ce(t, !0), v.value?.focus());
        }
        return (
          z(o, (e) => {
            (s.multiple ? !e?.length : !e) &&
              _.value?.$el &&
              (_.value.$el.value = ``);
          }),
          t({ inputRef: hn(() => _.value?.$el), dropzoneRef: v }),
          (e, t) => (
            U(),
            W(
              H,
              null,
              [
                q(I(u), null, {
                  default: R(() => [
                    I(s).preview &&
                    o.value &&
                    (!Array.isArray(o.value) || o.value.length)
                      ? (U(),
                        W(
                          H,
                          { key: 0 },
                          [
                            V(e.$slots, `files-top`, {
                              files: o.value,
                              open: I(g),
                              removeFile: j,
                            }),
                            K(
                              `div`,
                              {
                                "data-slot": `files`,
                                class: M(
                                  k.value.files({ class: I(s).ui?.files }),
                                ),
                              },
                              [
                                V(
                                  e.$slots,
                                  `files`,
                                  { files: o.value, removeFile: j },
                                  () => [
                                    (U(!0),
                                    W(
                                      H,
                                      null,
                                      oi(
                                        Array.isArray(o.value)
                                          ? o.value
                                          : [o.value],
                                        (t, n) => (
                                          U(),
                                          W(
                                            `div`,
                                            {
                                              key: t.name,
                                              "data-slot": `file`,
                                              class: M(
                                                k.value.file({
                                                  class: I(s).ui?.file,
                                                }),
                                              ),
                                            },
                                            [
                                              V(
                                                e.$slots,
                                                `file`,
                                                {
                                                  file: t,
                                                  index: n,
                                                  removeFile: j,
                                                },
                                                () => [
                                                  V(
                                                    e.$slots,
                                                    `file-leading`,
                                                    {
                                                      file: t,
                                                      index: n,
                                                      ui: k.value,
                                                    },
                                                    () => [
                                                      q(
                                                        l_,
                                                        Y(
                                                          {
                                                            as: { img: `img` },
                                                            alt: t.name,
                                                            icon:
                                                              I(s).fileIcon ||
                                                              I(c).ui.icons
                                                                .file,
                                                            size: ie.value,
                                                          },
                                                          { ref_for: !0 },
                                                          A(t),
                                                          {
                                                            src: oe(t),
                                                            "data-slot": `fileLeadingAvatar`,
                                                            class:
                                                              k.value.fileLeadingAvatar(
                                                                {
                                                                  class:
                                                                    I(s).ui
                                                                      ?.fileLeadingAvatar,
                                                                },
                                                              ),
                                                          },
                                                        ),
                                                        null,
                                                        16,
                                                        [
                                                          `alt`,
                                                          `icon`,
                                                          `size`,
                                                          `src`,
                                                          `class`,
                                                        ],
                                                      ),
                                                    ],
                                                  ),
                                                  K(
                                                    `div`,
                                                    {
                                                      "data-slot": `fileWrapper`,
                                                      class: M(
                                                        k.value.fileWrapper({
                                                          class:
                                                            I(s).ui
                                                              ?.fileWrapper,
                                                        }),
                                                      ),
                                                    },
                                                    [
                                                      K(
                                                        `span`,
                                                        {
                                                          "data-slot": `fileName`,
                                                          class: M(
                                                            k.value.fileName({
                                                              class:
                                                                I(s).ui
                                                                  ?.fileName,
                                                            }),
                                                          ),
                                                        },
                                                        [
                                                          V(
                                                            e.$slots,
                                                            `file-name`,
                                                            {
                                                              file: t,
                                                              index: n,
                                                            },
                                                            () => [
                                                              Ua(N(t.name), 1),
                                                            ],
                                                          ),
                                                        ],
                                                        2,
                                                      ),
                                                      K(
                                                        `span`,
                                                        {
                                                          "data-slot": `fileSize`,
                                                          class: M(
                                                            k.value.fileSize({
                                                              class:
                                                                I(s).ui
                                                                  ?.fileSize,
                                                            }),
                                                          ),
                                                        },
                                                        [
                                                          V(
                                                            e.$slots,
                                                            `file-size`,
                                                            {
                                                              file: t,
                                                              index: n,
                                                            },
                                                            () => [
                                                              Ua(
                                                                N(
                                                                  I(b0)(t.size),
                                                                ),
                                                                1,
                                                              ),
                                                            ],
                                                          ),
                                                        ],
                                                        2,
                                                      ),
                                                    ],
                                                    2,
                                                  ),
                                                  V(
                                                    e.$slots,
                                                    `file-trailing`,
                                                    {
                                                      file: t,
                                                      index: n,
                                                      ui: k.value,
                                                      removeFile: j,
                                                    },
                                                    () => [
                                                      I(s).fileDelete
                                                        ? (U(),
                                                          G(
                                                            N_,
                                                            Y(
                                                              {
                                                                key: 0,
                                                                color: `neutral`,
                                                              },
                                                              { ref_for: !0 },
                                                              {
                                                                ...(ae.value ===
                                                                `grid`
                                                                  ? {
                                                                      variant: `solid`,
                                                                      size: `xs`,
                                                                    }
                                                                  : {
                                                                      variant: `link`,
                                                                      size: ie.value,
                                                                    }),
                                                                ...(typeof I(s)
                                                                  .fileDelete ==
                                                                `object`
                                                                  ? I(s)
                                                                      .fileDelete
                                                                  : void 0),
                                                              },
                                                              {
                                                                "aria-label": I(
                                                                  l,
                                                                )(
                                                                  `fileUpload.removeFile`,
                                                                  {
                                                                    filename:
                                                                      t.name,
                                                                  },
                                                                ),
                                                                "trailing-icon":
                                                                  I(s)
                                                                    .fileDeleteIcon ||
                                                                  I(c).ui.icons
                                                                    .close,
                                                                "data-slot": `fileTrailingButton`,
                                                                class:
                                                                  k.value.fileTrailingButton(
                                                                    {
                                                                      class:
                                                                        I(s).ui
                                                                          ?.fileTrailingButton,
                                                                    },
                                                                  ),
                                                                onClick: os(
                                                                  (e) => j(n),
                                                                  [
                                                                    `stop`,
                                                                    `prevent`,
                                                                  ],
                                                                ),
                                                              },
                                                            ),
                                                            null,
                                                            16,
                                                            [
                                                              `aria-label`,
                                                              `trailing-icon`,
                                                              `class`,
                                                              `onClick`,
                                                            ],
                                                          ))
                                                        : J(``, !0),
                                                    ],
                                                  ),
                                                ],
                                              ),
                                            ],
                                            2,
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ],
                                ),
                              ],
                              2,
                            ),
                            V(e.$slots, `files-bottom`, {
                              files: o.value,
                              open: I(g),
                              removeFile: j,
                            }),
                          ],
                          64,
                        ))
                      : J(``, !0),
                  ]),
                  _: 3,
                }),
                q(
                  I(ap),
                  {
                    as: I(s).as,
                    "data-slot": e.$attrs[`data-slot`] ?? `root`,
                    class: M(
                      k.value.root({ class: [I(s).ui?.root, I(s).class] }),
                    ),
                  },
                  {
                    default: R(() => [
                      V(
                        e.$slots,
                        `default`,
                        { open: I(g), removeFile: j, ui: k.value },
                        () => [
                          (U(),
                          G(
                            ri(D.value === `button` ? `button` : `div`),
                            {
                              ref_key: `dropzoneRef`,
                              ref: v,
                              type: D.value === `button` ? `button` : void 0,
                              role: D.value === `button` ? void 0 : `button`,
                              disabled: D.value === `button` ? E.value : void 0,
                              "aria-disabled":
                                D.value === `button`
                                  ? void 0
                                  : E.value || void 0,
                              "data-dragging": I(h),
                              "data-slot": `base`,
                              class: M(k.value.base({ class: I(s).ui?.base })),
                              tabindex: I(s).interactive && !E.value ? 0 : -1,
                              onClick: (t[0] ||= (e) =>
                                I(s).interactive && !E.value && I(g)()),
                              onKeydown: (t[1] ||= cs(
                                os(() => {}, [`prevent`]),
                                [`space`],
                              )),
                              onKeyup: (t[2] ||= cs(
                                (e) => I(s).interactive && !E.value && I(g)(),
                                [`enter`, `space`],
                              )),
                            },
                            {
                              default: R(() => [
                                O.value === `inside`
                                  ? (U(), G(I(d), { key: 0 }))
                                  : J(``, !0),
                                O.value !== `inside` ||
                                !I(s).preview ||
                                (I(p) ? !o.value?.length : !o.value)
                                  ? (U(),
                                    W(
                                      `div`,
                                      {
                                        key: 1,
                                        "data-slot": `wrapper`,
                                        class: M(
                                          k.value.wrapper({
                                            class: I(s).ui?.wrapper,
                                          }),
                                        ),
                                      },
                                      [
                                        V(
                                          e.$slots,
                                          `leading`,
                                          { ui: k.value },
                                          () => [
                                            I(s).icon === !1
                                              ? J(``, !0)
                                              : (U(),
                                                W(
                                                  H,
                                                  { key: 0 },
                                                  [
                                                    D.value === `button`
                                                      ? (U(),
                                                        G(
                                                          a_,
                                                          {
                                                            key: 0,
                                                            name:
                                                              I(s).icon ??
                                                              I(c).ui.icons
                                                                .upload,
                                                            "data-slot": `icon`,
                                                            class: M(
                                                              k.value.icon({
                                                                class:
                                                                  I(s).ui?.icon,
                                                              }),
                                                            ),
                                                          },
                                                          null,
                                                          8,
                                                          [`name`, `class`],
                                                        ))
                                                      : (U(),
                                                        G(
                                                          l_,
                                                          {
                                                            key: 1,
                                                            icon:
                                                              I(s).icon ??
                                                              I(c).ui.icons
                                                                .upload,
                                                            size: ie.value,
                                                            "data-slot": `avatar`,
                                                            class: M(
                                                              k.value.avatar({
                                                                class:
                                                                  I(s).ui
                                                                    ?.avatar,
                                                              }),
                                                            ),
                                                          },
                                                          null,
                                                          8,
                                                          [
                                                            `icon`,
                                                            `size`,
                                                            `class`,
                                                          ],
                                                        )),
                                                  ],
                                                  64,
                                                )),
                                          ],
                                        ),
                                        D.value === `button`
                                          ? J(``, !0)
                                          : (U(),
                                            W(
                                              H,
                                              { key: 0 },
                                              [
                                                I(s).label || a.label
                                                  ? (U(),
                                                    W(
                                                      `div`,
                                                      {
                                                        key: 0,
                                                        "data-slot": `label`,
                                                        class: M(
                                                          k.value.label({
                                                            class:
                                                              I(s).ui?.label,
                                                          }),
                                                        ),
                                                      },
                                                      [
                                                        V(
                                                          e.$slots,
                                                          `label`,
                                                          {},
                                                          () => [
                                                            Ua(
                                                              N(I(s).label),
                                                              1,
                                                            ),
                                                          ],
                                                        ),
                                                      ],
                                                      2,
                                                    ))
                                                  : J(``, !0),
                                                I(s).description ||
                                                a.description
                                                  ? (U(),
                                                    W(
                                                      `div`,
                                                      {
                                                        key: 1,
                                                        "data-slot": `description`,
                                                        class: M(
                                                          k.value.description({
                                                            class:
                                                              I(s).ui
                                                                ?.description,
                                                          }),
                                                        ),
                                                      },
                                                      [
                                                        V(
                                                          e.$slots,
                                                          `description`,
                                                          {},
                                                          () => [
                                                            Ua(
                                                              N(
                                                                I(s)
                                                                  .description,
                                                              ),
                                                              1,
                                                            ),
                                                          ],
                                                        ),
                                                      ],
                                                      2,
                                                    ))
                                                  : J(``, !0),
                                                a.actions
                                                  ? (U(),
                                                    W(
                                                      `div`,
                                                      {
                                                        key: 2,
                                                        "data-slot": `actions`,
                                                        class: M(
                                                          k.value.actions({
                                                            class:
                                                              I(s).ui?.actions,
                                                          }),
                                                        ),
                                                      },
                                                      [
                                                        V(e.$slots, `actions`, {
                                                          files: o.value,
                                                          open: I(g),
                                                          removeFile: j,
                                                        }),
                                                      ],
                                                      2,
                                                    ))
                                                  : J(``, !0),
                                              ],
                                              64,
                                            )),
                                      ],
                                      2,
                                    ))
                                  : J(``, !0),
                              ]),
                              _: 3,
                            },
                            40,
                            [
                              `type`,
                              `role`,
                              `disabled`,
                              `aria-disabled`,
                              `data-dragging`,
                              `class`,
                              `tabindex`,
                            ],
                          )),
                          O.value === `outside`
                            ? (U(), G(I(d), { key: 0 }))
                            : J(``, !0),
                        ],
                      ),
                      q(
                        I(xp),
                        Y(
                          {
                            id: I(x),
                            ref_key: `inputRef`,
                            ref: _,
                            as: `input`,
                            type: `file`,
                            feature: `fully-hidden`,
                            name: I(ee),
                            accept: I(f),
                            multiple: I(p),
                            required: I(s).required,
                            disabled: E.value,
                          },
                          { ...e.$attrs, ...I(re), "data-slot": void 0 },
                        ),
                        null,
                        16,
                        [
                          `id`,
                          `name`,
                          `accept`,
                          `multiple`,
                          `required`,
                          `disabled`,
                        ],
                      ),
                    ]),
                    _: 3,
                  },
                  8,
                  [`as`, `data-slot`, `class`],
                ),
              ],
              64,
            )
          )
        );
      },
    },
  ),
  C0 = 5242880;
function w0(e) {
  let t = e.trim().replace(/^\uFEFF/, ``);
  if (!t) throw Error(`Загрузите/перенесите JSON-файл в область загрузки.`);
  let n;
  try {
    n = JSON.parse(t);
  } catch (e) {
    throw Error(`Некорректный JSON: ${e.message}`, { cause: e });
  }
  if (typeof n != `object` || !n || Array.isArray(n))
    throw Error(`Ожидался JSON-объект с данными анкеты.`);
  let r = n,
    i = r.candidate;
  return i && typeof i == `object` && !Array.isArray(i) ? i : r;
}
async function T0(e) {
  if (e.size > C0) throw Error(`Файл слишком большой: максимум 5 МБ.`);
  let t = await e.arrayBuffer(),
    n = new Uint8Array(t),
    r =
      n[0] === 255 && n[1] === 254
        ? `utf-16le`
        : n[0] === 254 && n[1] === 255
          ? `utf-16be`
          : null,
    i = r ? [r, `utf-8`, `windows-1251`] : [`utf-8`, `windows-1251`];
  for (let e of i)
    try {
      return new TextDecoder(e, { fatal: !0 }).decode(t).replace(/^\uFEFF/, ``);
    } catch {}
  throw Error(`Не удалось определить кодировку файла.`);
}
var E0 = { class: `grid gap-3` },
  D0 = { class: `flex flex-wrap justify-between` },
  O0 = B({
    __name: `ScreenForm`,
    props: { candidate: {}, loading: { type: Boolean } },
    emits: [`update`, `submit`, `reset`],
    setup(e, { emit: t }) {
      let n = e,
        r = t,
        i = gm(),
        a = F(null);
      z(a, async (e) => {
        if (e)
          try {
            let t = await T0(e);
            r(`update`, t);
          } catch (e) {
            s(e.message);
          }
      });
      function o() {
        try {
          let e = w0(n.candidate);
          r(`submit`, e);
        } catch (e) {
          s(e.message);
        }
      }
      function s(e) {
        i.add({ title: `Ошибка`, description: e, color: `error` });
      }
      return (t, n) => {
        let i = S0,
          s = _0,
          c = _1,
          l = N_,
          u = m0,
          d = f0;
        return (
          U(),
          G(
            d,
            { state: { candidate: e.candidate }, onSubmit: o },
            {
              default: R(() => [
                K(`div`, E0, [
                  e.candidate
                    ? J(``, !0)
                    : (U(),
                      G(
                        i,
                        {
                          key: 0,
                          modelValue: a.value,
                          "onUpdate:modelValue": (n[0] ||= (e) =>
                            (a.value = e)),
                          accept: `.json,application/json`,
                          label: `Выберите/перенесите JSON-файл`,
                          description: `Поддерживаются UTF-8, UTF-16 и Windows-1251`,
                          reset: ``,
                          required: ``,
                        },
                        null,
                        8,
                        [`modelValue`],
                      )),
                  e.candidate
                    ? (U(),
                      G(
                        s,
                        {
                          key: 1,
                          value: e.candidate,
                          rows: 8,
                          leading: e.loading,
                          variant: `outline`,
                          class: `relative flex flex-col font-mono text-xs pb-2`,
                          placeholder: `{"positionName": "...", "experience": []}`,
                          disabled: ``,
                        },
                        null,
                        8,
                        [`value`, `leading`],
                      ))
                    : J(``, !0),
                  K(`div`, D0, [
                    a.value
                      ? (U(),
                        G(
                          c,
                          { key: 0, label: a.value.name, color: `secondary` },
                          null,
                          8,
                          [`label`],
                        ))
                      : J(``, !0),
                    e.candidate
                      ? (U(),
                        G(
                          u,
                          { key: 1, size: `sm` },
                          {
                            default: R(() => [
                              q(
                                l,
                                {
                                  label: `Очистить`,
                                  loading: e.loading,
                                  type: `reset`,
                                  onClick: (n[1] ||= (e) => {
                                    (r(`reset`), (a.value = null));
                                  }),
                                },
                                null,
                                8,
                                [`loading`],
                              ),
                              q(
                                l,
                                {
                                  label: e.loading
                                    ? `Анализируем…`
                                    : `Проверить`,
                                  loading: e.loading,
                                  type: `submit`,
                                },
                                null,
                                8,
                                [`label`, `loading`],
                              ),
                            ]),
                            _: 1,
                          },
                        ))
                      : J(``, !0),
                  ]),
                ]),
              ]),
              _: 1,
            },
            8,
            [`state`],
          )
        );
      };
    },
  }),
  k0 = { class: `flex items-center justify-between my-5 no-print` },
  A0 = { class: `flex items-center gap-2 text-primary` },
  j0 = { class: `grid gap-3` };
fs(
  B({
    __name: `App`,
    setup(e) {
      let t = gm(),
        n = F(``),
        r = F(``),
        i = F(!1),
        a = F(null),
        o = F(null),
        { state: s, executeImmediate: c } = K_($_(), !1);
      async function l(e) {
        ((i.value = !0), (n.value = `analyze`));
        try {
          ((a.value = await Q_(e)),
            (n.value = `report`),
            t.add({
              title: `Успех`,
              description: `Анкета обработана`,
              color: `success`,
            }),
            await In(),
            o.value?.scrollIntoView({ behavior: `smooth`, block: `start` }));
        } catch (e) {
          (t.add({
            title: `Ошибка`,
            description: e instanceof Error ? e.message : String(e),
            color: `error`,
          }),
            (n.value = ``));
        } finally {
          i.value = !1;
        }
      }
      let u = [
        {
          title: `Загрузка файла`,
          description: `Загрузите или перетащить файл с расширением .json.`,
          icon: `i-lucide-download`,
          value: `upload`,
        },
        {
          title: `Анализ анкеты...`,
          description: `Обработка данных на сервере...`,
          icon: `i-lucide-brain-circuit`,
          value: `analyze`,
        },
        {
          title: `Отчет о проверке`,
          description: `Результат проверки в виде отчета.`,
          icon: `i-lucide-chart-gantt`,
          value: `report`,
        },
      ];
      return (e, t) => {
        let d = a_,
          f = N_,
          p = m_,
          m = f_,
          h = n_,
          g = e_,
          _ = Qg,
          v = Xg;
        return (
          U(),
          G(v, null, {
            default: R(() => [
              q(_, null, {
                default: R(() => [
                  K(`header`, k0, [
                    K(`div`, A0, [
                      q(d, { name: `i-lucide-cpu-ai`, size: `32` }),
                      (t[3] ||= K(
                        `div`,
                        { class: `text-xl font-bold text-error` },
                        `Resume Screening`,
                        -1,
                      )),
                    ]),
                    q(
                      f,
                      {
                        icon: I(s) ? `i-lucide-bot` : `i-lucide-bot-off`,
                        label: I(s) ? `online` : `offline`,
                        color: I(s) ? `info` : `error`,
                        variant: `outline`,
                        class: `rounded-xl`,
                        onClick: I(c),
                      },
                      null,
                      8,
                      [`icon`, `label`, `color`, `onClick`],
                    ),
                  ]),
                  q(h, null, {
                    default: R(() => [
                      K(`div`, j0, [
                        q(
                          p,
                          {
                            title: `Проверка анкеты`,
                            description: `Загрузите JSON-файл анкеты или вставьте JSON текстом`,
                            class: `no-print`,
                            ui: { header: `border-none pb-1` },
                          },
                          {
                            default: R(() => [
                              q(
                                O0,
                                {
                                  candidate: r.value,
                                  loading: i.value,
                                  onUpdate: (t[0] ||= (e) => {
                                    ((r.value = e), (n.value = `upload`));
                                  }),
                                  onReset: (t[1] ||= (e) => {
                                    ((r.value = ``),
                                      (n.value = ``),
                                      (a.value = null));
                                  }),
                                  onSubmit: l,
                                },
                                null,
                                8,
                                [`candidate`, `loading`],
                              ),
                            ]),
                            _: 1,
                          },
                        ),
                        q(p, null, {
                          default: R(() => [
                            q(
                              m,
                              {
                                modelValue: n.value,
                                "onUpdate:modelValue": (t[2] ||= (e) =>
                                  (n.value = e)),
                                items: u,
                                orientation: `horizontal`,
                                ui: {
                                  item: `items-center text-center`,
                                  container: `relative w-full justify-center`,
                                  separator: `absolute start-1/2 top-1/2 w-full flex-none`,
                                  indicator: `relative z-10`,
                                  wrapper: `pe-0`,
                                },
                              },
                              null,
                              8,
                              [`modelValue`],
                            ),
                          ]),
                          _: 1,
                        }),
                        K(
                          `div`,
                          { ref_key: `reportAnchor`, ref: o },
                          [
                            a.value
                              ? (U(),
                                G(n0, { key: 0, report: a.value }, null, 8, [
                                  `report`,
                                ]))
                              : J(``, !0),
                          ],
                          512,
                        ),
                      ]),
                    ]),
                    _: 1,
                  }),
                  q(
                    g,
                    { class: `text-sm text-secondary my-4 no-print` },
                    {
                      left: R(() => [
                        ...(t[4] ||= [
                          K(`span`, null, `AI Resume Screening`, -1),
                        ]),
                      ]),
                      right: R(() => [
                        ...(t[5] ||= [
                          K(`span`, null, `Quart · Ollama · Qwen · Vue`, -1),
                        ]),
                      ]),
                      _: 1,
                    },
                  ),
                ]),
                _: 1,
              }),
            ]),
            _: 1,
          })
        );
      };
    },
  }),
)
  .use(yf)
  .mount(`#app`);
export {
  z as $,
  bf as A,
  W as B,
  Bf as C,
  Tf as D,
  Wf as E,
  vr as F,
  Kr as G,
  q as H,
  X as I,
  oi as J,
  Xr as K,
  K as L,
  jd as M,
  os as N,
  Mf as O,
  H as P,
  Or as Q,
  G as R,
  Xf as S,
  Uf as T,
  B as U,
  Ua as V,
  Y as W,
  ri as X,
  V as Y,
  fi as Z,
  Rp as _,
  Lg as a,
  rn as at,
  ap as b,
  Up as c,
  M as ct,
  Vp as d,
  nr as et,
  Gp as f,
  Jp as g,
  qp as h,
  a_ as i,
  F as it,
  nf as j,
  xf as k,
  Wp as l,
  pe as lt,
  Yp as m,
  N_ as n,
  Ae as nt,
  pm as o,
  hn as ot,
  Kp as p,
  U as q,
  l_ as r,
  Wt as rt,
  fm as s,
  I as st,
  D1 as t,
  R as tt,
  Hp as u,
  N as ut,
  xp as v,
  Vf as w,
  np as x,
  bp as y,
  J as z,
};
