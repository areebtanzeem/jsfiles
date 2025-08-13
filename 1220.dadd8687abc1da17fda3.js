(window.webpackJsonp = window.webpackJsonp || []).push([
    [1220], {
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a),
                i = n(1696),
                l = n(175);

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? u(Object(n), !0).forEach((function(t) {
                        m(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function m(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != c(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != c(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == c(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function d(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    c = Object(i.c)(a),
                    u = Object(r.useState)(null),
                    m = p(u, 2),
                    f = m[0],
                    d = m[1],
                    b = Object(r.useState)(null),
                    v = p(b, 2),
                    g = v[0],
                    h = v[1],
                    y = Object(r.useRef)(f),
                    E = Object(r.useRef)(f),
                    O = Object(r.useRef)(e),
                    j = Object(r.useRef)(n),
                    I = Object(r.useRef)(t);
                Object(r.useLayoutEffect)((function() {
                    a.disableInitialLoad || U()
                }), []), Object(r.useEffect)((function() {
                    E.current = f
                }), [f]);
                var k = function(e) {
                        if (o.a.isString(e)) return c.get(e);
                        if (o.a.isPlainObject(e)) return c(e);
                        if (o.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (o.a.isString(e)) return c.get(e);
                                if (o.a.isPlainObject(e)) return c(e);
                                if (o.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    U = function(e, t, n) {
                        return e && (O.current = e), t && (I.current = t), n && (j.current = n), a.useLoading && l.a.show(), k(O.current).then((function(e) {
                            var t = I.current(e);
                            return y.current = t, E.current = t, d(t), h(null), t
                        })).catch((function(e) {
                            var t = j.current(e);
                            h(t)
                        })).finally((function() {
                            a.useLoading && l.a.hide()
                        }))
                    },
                    w = function(e, t) {
                        d((function(n) {
                            var r = function e(t, n) {
                                if (!o.a.isPlainObject(t) || !o.a.isPlainObject(n)) return t;
                                var r = s({}, t);
                                for (var a in n) r[a] = Object.prototype.hasOwnProperty.call(t, a) ? e(t[a], n[a]) : n[a];
                                return r
                            }(o.a.isFunction(e) ? e(n) : e, n);
                            return E.current = r, t && N(), r
                        }))
                    },
                    S = function() {
                        d(y.current)
                    },
                    N = function() {
                        y.current = E.current
                    },
                    _ = !o.a.isEqual(y.current, E.current),
                    C = function() {
                        return !o.a.isEqual(y.current, E.current)
                    },
                    x = function() {
                        return y.current
                    };
                return {
                    data: f,
                    errorData: g,
                    setData: function(e, t) {
                        var n;
                        return d((function(r) {
                            return n = o.a.isFunction(e) ? e(r) : e, E.current = n, t && N(), n
                        })), n
                    },
                    mergeData: w,
                    reloadData: U,
                    resetData: S,
                    commitData: N,
                    dataChanged: _,
                    isDataChanged: C,
                    getOriginalData: x
                }
            }
        },
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            })), n.d(t, "c", (function() {
                return h
            })), n.d(t, "d", (function() {
                return j
            })), n.d(t, "b", (function() {
                return u
            })), n.d(t, "e", (function() {
                return s
            }));
            var r = n(0),
                a = n.n(r),
                o = n(7);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var c = Object(r.createContext)([null, o.noop, !0, o.noop]),
                u = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        o = i(Object(r.useState)(null), 2),
                        l = o[0],
                        u = o[1],
                        s = i(Object(r.useState)(!0), 2),
                        m = s[0],
                        p = s[1],
                        f = Object(r.useRef)(!1);
                    return Object(r.useEffect)((function() {
                        var e = function(e) {
                                f.current && e.cancelable && e.preventDefault()
                            },
                            t = document.body;
                        return t.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                t.removeEventListener("touchmove", e)
                            }
                    }), []), Object(r.useEffect)((function() {
                        f.current = !!l
                    }), [!!l]), Object(r.useEffect)((function() {
                        if (l) {
                            var e = function(e) {
                                    var t, n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                        r = n.clientX,
                                        a = n.clientY;
                                    u((function(e) {
                                        return e ? Object.assign(Object.assign({}, e), {
                                            currX: r,
                                            currY: a
                                        }) : null
                                    }))
                                },
                                t = function() {
                                    setTimeout((function() {
                                        return u(null)
                                    }), 0)
                                },
                                n = document.body;
                            return n.classList.add("unselectable"), n.addEventListener("mousemove", e), n.addEventListener("touchmove", e), n.addEventListener("mouseup", t), n.addEventListener("touchend", t),
                                function() {
                                    n.classList.remove("unselectable"), n.removeEventListener("mousemove", e), n.removeEventListener("touchmove", e), n.removeEventListener("mouseup", t), n.removeEventListener("touchend", t)
                                }
                        }
                    }), [!!l]), a.a.createElement(c.Provider, {
                        value: [l, u, m, p]
                    }, t ? t(l) : n)
                };

            function s() {
                return Object(r.useContext)(c)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                d = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        o = e.onDragEnter,
                        i = e.onDragLeave,
                        l = e.onDragDrop,
                        c = e.id,
                        u = void 0 === c ? "" : c,
                        p = f(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        d = m(s(), 2),
                        b = d[0],
                        v = d[1],
                        g = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = r.clientX,
                                o = r.clientY;
                            v({
                                id: u,
                                initX: a,
                                initY: o,
                                currX: a,
                                currY: o
                            })
                        },
                        h = m(Object(r.useState)(!1), 2),
                        y = h[0],
                        E = h[1],
                        O = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (O.current) {
                            if (!b) {
                                if (!y) return;
                                return E(!1), void(l && l())
                            }
                            if (b.id === u) {
                                var e = O.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    a = e.width;
                                if (b.currX >= n && b.currX <= n + a && b.currY >= t && b.currY <= t + r) {
                                    if (y) return;
                                    return E(!0), void(o && o())
                                }
                                y && (E(!1), i && i())
                            }
                        }
                    }), [b, u]), a.a.createElement(t, Object.assign(Object.assign({}, p), {
                        onMouseDown: g,
                        onTouchStart: g,
                        draggable: !1,
                        ref: O
                    }))
                };

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var g = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                h = function(e) {
                    var t = e.tag,
                        n = e.id,
                        r = void 0 === n ? "" : n,
                        o = e.onDragStart,
                        i = g(e, ["tag", "id", "onDragStart"]),
                        l = b(s(), 2)[1],
                        c = function(e) {
                            var t;
                            null == o || o(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = n.clientX,
                                i = n.clientY;
                            l({
                                id: r,
                                initX: a,
                                initY: i,
                                currX: a,
                                currY: i
                            })
                        };
                    return a.a.createElement(t, Object.assign(Object.assign({}, i), {
                        onMouseDown: c,
                        onTouchStart: c,
                        draggable: !1
                    }))
                };

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return E(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var O = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                j = function(e) {
                    var t = e.tag,
                        n = e.onDragEnter,
                        o = e.onDragLeave,
                        i = e.onDragDrop,
                        l = e.id,
                        c = void 0 === l ? "" : l,
                        u = O(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        m = y(s(), 4),
                        p = m[0],
                        f = m[3],
                        d = y(Object(r.useState)(!1), 2),
                        b = d[0],
                        v = d[1],
                        g = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (g.current) {
                            if (!p) {
                                if (!b) return;
                                return v(!1), void(i && i())
                            }
                            var e = g.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                a = e.height,
                                l = e.width;
                            if (p.currX >= r && p.currX <= r + l && p.currY >= t && p.currY <= t + a) {
                                if (f(p.id === c), p.id !== c) return;
                                if (b) return;
                                return v(!0), void(n && n())
                            }
                            p.id === c && b && (v(!1), o && o())
                        }
                    }), [p, c]), a.a.createElement(t, Object.assign(Object.assign({}, u), {
                        ref: g
                    }))
                }
        },
        1732: function(e, t, n) {
            "use strict";

            function r(e) {
                return new Promise((function(t, n) {
                    var r = new FileReader;
                    r.onload = function(r) {
                        var a = r.target;
                        if (!a) return n();
                        var o = a.result,
                            i = new Image;
                        i.onload = function(r) {
                            var a = r.currentTarget;
                            if (!a) return n();
                            var i = a.width,
                                l = a.height;
                            t({
                                localUrl: o,
                                width: i,
                                height: l,
                                name: e.name,
                                byte: e.size,
                                type: e.type
                            })
                        }, i.src = o
                    }, r.readAsDataURL(e)
                }))
            }

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "file",
                    n = new FormData;
                return n.append(t, e), n
            }
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }))
        },
        1951: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return a
            })), n.d(t, "d", (function() {
                return o
            })), n.d(t, "c", (function() {
                return i
            }));
            var r = /^[\w()\-_&%’.,]+$/,
                a = "ICON_MENU_DRAG_ID",
                o = "TAB_MENU_DRAG_ID",
                i = 35
        },
        2040: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "e", (function() {
                return a
            })), n.d(t, "c", (function() {
                return i
            })), n.d(t, "a", (function() {
                return l
            })), n.d(t, "f", (function() {
                return c
            })), n.d(t, "d", (function() {
                return u
            }));
            var r = function(e) {
                e.currentTarget.value = ""
            };

            function a(e) {
                return /^(http|https):\/\/./.test(e)
            }
            var o = /[_`~!@#$%^&*()=+\\|[\]{};:'",.<>/?]/gi;

            function i(e) {
                return !o.test(e)
            }

            function l(e) {
                return e.replace(o, "")
            }

            function c(e) {
                return /^.+:\/\//.test(e)
            }

            function u(e) {
                return /\w(\.\w)+/.test(e)
            }
        },
        2581: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return ze
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(139),
                c = n(46),
                u = n(1699),
                s = n(1752),
                m = n(44),
                p = n(1702),
                f = n(1714),
                d = n(6),
                b = n(144),
                v = n(175),
                g = n(1693),
                h = n(216),
                y = n(1698),
                E = n(1732),
                O = n(1964),
                j = n(1976),
                I = n(1936),
                k = n(2035),
                U = n(1931),
                w = n(214),
                S = n(45),
                N = n(31),
                _ = n(15),
                C = n(1700),
                x = n(215);

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return D(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? D(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function D(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = function(e) {
                    var t = e.name,
                        n = A(Object(f.e)(), 1)[0];
                    if (!n) return null;
                    var r = n.initX,
                        o = n.initY,
                        i = n.currX,
                        l = n.currY,
                        c = {
                            display: "block",
                            position: "fixed",
                            pointerEvents: "none",
                            top: o,
                            left: r,
                            transform: "translate(".concat(i - r, "px, ").concat(l - o, "px)")
                        };
                    return a.a.createElement(x.a, {
                        className: "ly_drag_move",
                        style: c
                    }, a.a.createElement("span", {
                        className: "drag_item"
                    }, t))
                },
                z = n(1951);

            function P(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return M(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R, T = {
                    upperDrop: {
                        position: "absolute",
                        top: 0,
                        width: "100%",
                        height: "50%",
                        zIndex: -1
                    },
                    underDrop: {
                        position: "absolute",
                        bottom: 0,
                        width: "100%",
                        height: "50%",
                        zIndex: -1
                    }
                },
                F = function(e) {
                    var t = e.id,
                        n = e.iosIconUrl,
                        o = e.andIconUrl,
                        u = e.name,
                        s = e.format,
                        m = e.orderNo,
                        p = e.onClickEdit,
                        d = e.onClickDelete,
                        b = e.onDragStart,
                        v = e.onDragDropUpper,
                        g = e.onDragDropUnder,
                        y = Object(l.a)().t,
                        E = P(Object(f.e)(), 1)[0],
                        O = P(Object(h.d)({
                            dragging: !1,
                            drop: !1,
                            drop_top: !1
                        }), 2),
                        j = O[0],
                        I = O[1];
                    return Object(r.useEffect)((function() {
                        E || I({
                            dragging: !1,
                            drop: !1,
                            drop_top: !1
                        })
                    }), [!!E]), a.a.createElement(f.d, {
                        tag: "li",
                        className: i()("item", j),
                        onDragLeave: function() {
                            return I({
                                drop: !1,
                                drop_top: !1
                            })
                        },
                        onDragDrop: function() {
                            var e = j.drop,
                                n = j.drop_top;
                            e ? g(t) : n && v(t)
                        },
                        id: z.b
                    }, a.a.createElement(f.d, {
                        tag: "div",
                        style: T.upperDrop,
                        onDragEnter: function() {
                            return I({
                                drop: !1,
                                drop_top: !0
                            })
                        },
                        id: z.b
                    }), a.a.createElement(f.d, {
                        tag: "div",
                        style: T.underDrop,
                        onDragEnter: function() {
                            return I({
                                drop: !0,
                                drop_top: !1
                            })
                        },
                        id: z.b
                    }), a.a.createElement("div", {
                        className: "order"
                    }, a.a.createElement("em", null, m), a.a.createElement(f.c, {
                        tag: "button",
                        type: "button",
                        className: "btn_drag",
                        onDragStart: function() {
                            I({
                                dragging: !0
                            }), b(t)
                        },
                        id: z.b
                    }, !S.isMobile && a.a.createElement("span", {
                        className: "cst_tooltip"
                    }, y("common.grabber.tooltip")))), a.a.createElement("div", {
                        className: "icon"
                    }, a.a.createElement("img", {
                        src: n || o,
                        alt: ""
                    })), a.a.createElement("div", {
                        className: "info"
                    }, a.a.createElement("p", {
                        className: "name"
                    }, u), a.a.createElement("span", {
                        className: "type"
                    }, "(", s === c.f.MOBILE_WEB && y("customize.mobileapp.mobileweb.lbl"), (s === c.f.MOBILE_APP || s === c.f.EXTRA) && a.a.createElement(a.a.Fragment, null, n && "iOS", n && o && ", ", o && "Android"), ")")), a.a.createElement("div", {
                        className: "btn"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_edit",
                        onClick: function() {
                            p(t)
                        }
                    }, y("common.modify")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            d(t)
                        }
                    }, y("common.delete"))))
                },
                B = n(7),
                X = n.n(B),
                Y = n(1694),
                $ = n(28),
                W = n(1712),
                K = n(84),
                q = n(2040),
                G = function(e) {
                    var t = e.appType,
                        n = e.inputId,
                        r = e.value,
                        o = e.onChangeIcon,
                        c = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: "upload_box"
                    }, t && a.a.createElement("em", null, t), a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        title: c("customize.mobileapp.iconimage.lbl"),
                        value: r,
                        readOnly: !0
                    }), a.a.createElement("input", {
                        type: "file",
                        className: "blind",
                        id: n,
                        disabled: S.isMobile,
                        onChange: o,
                        onClick: q.b
                    }), a.a.createElement("label", {
                        htmlFor: n,
                        className: i()("file_upload", {
                            disabled: S.isMobile
                        }),
                        onClick: function() {
                            S.isMobile && Object(m.c)({
                                title: c("customize.mobileapp.alert.nofileupload"),
                                onConfirm: m.c.close
                            })
                        }
                    }, c("customize.mobileapp.upload.lbl")))
                },
                H = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                J = function(e) {
                    var t = e.value,
                        n = void 0 === t ? "" : t,
                        o = H(e, ["value"]),
                        c = Object(l.a)().t,
                        u = Object(r.useMemo)((function() {
                            return Object(O.a)(n)
                        }), [n]);
                    return a.a.createElement("div", {
                        className: "tf_cover"
                    }, a.a.createElement("input", Object.assign({
                        type: "text",
                        className: i()("lw_input", {
                            invalid: u > 15
                        }),
                        placeholder: c("customize.mobileapp.iconupload.name.plhd"),
                        value: n
                    }, o)), a.a.createElement("span", {
                        className: i()("valid_option", {
                            typed: u > 0 && u <= 15,
                            exceed: u > 15
                        })
                    }, a.a.createElement("em", {
                        className: "cnt"
                    }, u), "/15 byte"))
                },
                V = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                Q = ["ko_KR", "en_US", "ja_JP", "zh_CN", "zh_TW"],
                Z = function(e) {
                    var t = e.name,
                        n = e.i18nNames,
                        r = e.onChangeName,
                        o = e.onChangeI18nName,
                        i = Object(l.a)().t,
                        c = function() {
                            return Object(m.c)((function(e) {
                                return {
                                    type: "alert",
                                    title: i("customize.mobileapp.alert.nospecialchar.tit"),
                                    onConfirm: e
                                }
                            }))
                        },
                        u = function(e) {
                            return function(t) {
                                var n = t.currentTarget;
                                return V(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var r, a;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (r = n.value, !Object(q.c)(r)) {
                                                    t.next = 3;
                                                    break
                                                }
                                                return t.abrupt("return");
                                            case 3:
                                                return t.next = 5, c();
                                            case 5:
                                                a = Object(q.a)(r), o(e, a);
                                            case 7:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        };
                    return a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, i("customize.mobileapp.iconupload.name.tit"), " ", a.a.createElement(C.b, null, i("customize.mobileapp.iconmenu.tooltip.multilang"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(J, {
                        value: t,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            r(t.value)
                        },
                        onBlur: function(e) {
                            var t = e.currentTarget;
                            return V(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (n = t.value, !Object(q.c)(n)) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 3:
                                            return e.next = 5, c();
                                        case 5:
                                            a = Object(q.a)(n), r(a);
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), a.a.createElement("p", {
                        className: "txt"
                    }, a.a.createElement("span", null, i("customize.mobileapp.iconupload.lbl.multilanguage"))), Q.map((function(e) {
                        var t, r;
                        return a.a.createElement(J, {
                            key: e,
                            value: (null === (t = n.find((function(t) {
                                return t.language === e
                            }))) || void 0 === t ? void 0 : t.name) || "",
                            placeholder: $.g.fromLocale(e),
                            onChange: (r = e, function(e) {
                                var t = e.currentTarget;
                                o(r, t.value)
                            }),
                            onBlur: u(e)
                        })
                    }))))
                },
                ee = n(1705),
                te = function(e) {
                    var t = e.children,
                        n = e.label,
                        r = e.tooltip,
                        o = void 0 === r ? "" : r,
                        l = e.tooltipDirection,
                        c = void 0 === l ? "bottom" : l;
                    return a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: i()("lw_th", {
                            no_text_title: "string" != typeof n
                        })
                    }, n, o && a.a.createElement(ee.a, {
                        direction: c
                    }, o)), a.a.createElement("div", {
                        className: "lw_td"
                    }, t))
                },
                ne = function(e) {
                    var t = e.children,
                        n = e.label,
                        r = e.active,
                        o = e.onChangeActive,
                        i = Object(b.b)();
                    return a.a.createElement("div", {
                        className: "sub_box"
                    }, a.a.createElement("h4", null, n), a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: i,
                        checked: r,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            o(t.checked)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: i,
                        className: "toggle"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, n)), t)
                },
                re = function(e) {
                    var t = e.label,
                        n = e.checked,
                        r = e.onChange,
                        o = Object(b.b)();
                    return a.a.createElement("span", {
                        className: "radio_box"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: o,
                        name: "connectObject",
                        checked: n,
                        onChange: r
                    }), a.a.createElement("label", {
                        htmlFor: o
                    }, t))
                },
                ae = function(e) {
                    var t = e.value,
                        n = e.options,
                        r = e.onSelect,
                        o = Object(b.b)(),
                        i = n.find((function(e) {
                            return e.value === t
                        }));
                    return a.a.createElement("div", {
                        className: "lw_selectbox"
                    }, a.a.createElement("label", {
                        htmlFor: o,
                        className: "lw_selectbox_label"
                    }, null == i ? void 0 : i.label), a.a.createElement("select", {
                        id: o,
                        className: "lw_selectbox_source",
                        value: t,
                        onChange: function(e) {
                            var t = e.currentTarget,
                                a = n.find((function(e) {
                                    return e.value === t.value
                                }));
                            a && r(a)
                        }
                    }, n.map((function(e, t) {
                        var n;
                        return a.a.createElement("option", {
                            key: t,
                            value: e.value
                        }, null !== (n = e.label) && void 0 !== n ? n : e.value)
                    }))))
                };

            function oe(e) {
                return (oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ie(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return le(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ce(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != oe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != oe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == oe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ue = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                se = d.a.GUIDE_DOCS_URL,
                me = "universal_link",
                pe = "url_scheme",
                fe = "app_link",
                de = (ce(R = {}, me, "Universal Link"), ce(R, pe, "URL Scheme"), ce(R, fe, "App Link"), R),
                be = function(e) {
                    var t = e.id,
                        n = void 0 === t ? "" : t,
                        o = e.name,
                        i = void 0 === o ? "" : o,
                        u = e.i18nNames,
                        s = void 0 === u ? [] : u,
                        p = e.format,
                        f = void 0 === p ? c.f.MOBILE_APP : p,
                        v = e.iosIconFile,
                        g = void 0 === v ? null : v,
                        h = e.iosIconUrl,
                        y = void 0 === h ? "" : h,
                        j = e.iosDarkIconFile,
                        I = void 0 === j ? null : j,
                        k = e.iosDarkIconUrl,
                        U = void 0 === k ? "" : k,
                        w = e.iosUniversalLink,
                        S = void 0 === w ? "" : w,
                        N = e.iosUrlScheme,
                        _ = void 0 === N ? "" : N,
                        C = e.iosInstallUrl,
                        A = void 0 === C ? "" : C,
                        D = e.andIconFile,
                        L = void 0 === D ? null : D,
                        P = e.andIconUrl,
                        M = void 0 === P ? "" : P,
                        R = e.andDarkIconFile,
                        T = void 0 === R ? null : R,
                        F = e.andDarkIconUrl,
                        B = void 0 === F ? "" : F,
                        H = e.andAppLink,
                        J = void 0 === H ? "" : H,
                        V = e.andUrlScheme,
                        Q = void 0 === V ? "" : V,
                        ee = e.andPackageName,
                        oe = void 0 === ee ? "" : ee,
                        le = e.andInstallUrl,
                        ce = void 0 === le ? "" : le,
                        be = e.serviceId,
                        ve = void 0 === be ? null : be,
                        ge = e.serviceUrl,
                        he = void 0 === ge ? "" : ge,
                        ye = e.badgeCountUrl,
                        Ee = void 0 === ye ? "" : ye,
                        Oe = e.appUrlScheme,
                        je = void 0 === Oe ? "" : Oe,
                        Ie = e.onSave,
                        ke = e.onClose,
                        Ue = Object(l.a)().t,
                        we = Object(W.a)((function() {
                            return {
                                id: n || Object(b.a)(),
                                name: i,
                                i18nNames: s,
                                format: f,
                                iosIconFile: g,
                                iosIconUrl: y || "",
                                iosDarkIconFile: I,
                                iosDarkIconUrl: U || "",
                                iosUniversalLink: S || "",
                                iosUrlScheme: _ || "",
                                iosInstallUrl: A || "",
                                andIconFile: L,
                                andIconUrl: M || "",
                                andDarkIconFile: T,
                                andDarkIconUrl: B || "",
                                andAppLink: J || "",
                                andUrlScheme: Q || "",
                                andPackageName: oe || "",
                                andInstallUrl: ce || "",
                                serviceId: ve,
                                serviceUrl: he || "",
                                badgeCountUrl: Ee || "",
                                appUrlScheme: je || ""
                            }
                        })),
                        Se = we.data,
                        Ne = we.mergeData,
                        _e = ie(Object(r.useState)(_ ? pe : me), 2),
                        Ce = _e[0],
                        xe = _e[1],
                        Ae = ie(Object(r.useState)(Q ? pe : fe), 2),
                        De = Ae[0],
                        Le = Ae[1],
                        ze = ie(Object(r.useState)(!!(y || S || _ || A)), 2),
                        Pe = ze[0],
                        Me = ze[1],
                        Re = ie(Object(r.useState)(!!(M || J || je || oe || ce)), 2),
                        Te = Re[0],
                        Fe = Re[1],
                        Be = Object(r.useMemo)((function() {
                            return Object.values($.h)
                        }), []),
                        Xe = function(e) {
                            return "".concat(Ue("customize.mobileapp.example.plhd"), " ").concat(e)
                        },
                        Ye = function(e) {
                            return Object(m.a)(Ue("customize.mobileapp.alert.inputlabel.tit", {
                                label: e
                            }))
                        },
                        $e = function(e) {
                            return Object(m.a)(Ue("customize.mobileapp.alert.invalidlink", {
                                linkType: e
                            }))
                        },
                        We = function(e) {
                            return function() {
                                Se.format !== e && (Me(!1), Fe(!1), Ne({
                                    format: e,
                                    iosIconFile: null,
                                    iosIconUrl: "",
                                    iosDarkIconFile: null,
                                    iosDarkIconUrl: "",
                                    iosUniversalLink: "",
                                    iosUrlScheme: "",
                                    iosInstallUrl: "",
                                    andIconFile: null,
                                    andIconUrl: "",
                                    andDarkIconFile: null,
                                    andDarkIconUrl: "",
                                    andAppLink: "",
                                    andUrlScheme: "",
                                    andPackageName: "",
                                    andInstallUrl: "",
                                    serviceUrl: "",
                                    badgeCountUrl: "",
                                    appUrlScheme: ""
                                }))
                            }
                        },
                        Ke = function(e) {
                            return function(t) {
                                var n = t.currentTarget;
                                return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var r, a, o, i, l, c, u, s;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return r = n.files[0], t.next = 3, Object(E.b)(r);
                                            case 3:
                                                a = t.sent, o = a.type, i = a.name, l = a.width, c = a.height, u = a.byte, s = a.localUrl, o.match(/png$/) && i.match(z.a) ? l > 68 || c > 68 ? Object(m.a)(Ue("customize.mobileapp.max68px.tit")) : u > 1048576 ? Object(m.a)(Ue("customize.alert.max1mb.tit")) : "light" === e ? Ne({
                                                    iosIconFile: r,
                                                    iosIconUrl: s
                                                }) : "dark" === e && Ne({
                                                    iosDarkIconFile: r,
                                                    iosDarkIconUrl: s
                                                }) : Object(m.a)(Ue("customize.alert.falseextension.tit"));
                                            case 6:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        qe = function(e) {
                            return function(t) {
                                var n = t.currentTarget;
                                return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var r, a, o, i, l, c, u, s;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return r = n.files[0], t.next = 3, Object(E.b)(r);
                                            case 3:
                                                a = t.sent, o = a.type, i = a.name, l = a.width, c = a.height, u = a.byte, s = a.localUrl, o.match(/png$/) && i.match(z.a) ? l > 128 || c > 128 ? Object(m.a)(Ue("customize.alert.max128px.tit")) : u > 1048576 ? Object(m.a)(Ue("customize.alert.max1mb.tit")) : "light" === e ? Ne({
                                                    andIconFile: r,
                                                    andIconUrl: s
                                                }) : "dark" === e && Ne({
                                                    andDarkIconFile: r,
                                                    andDarkIconUrl: s
                                                }) : Object(m.a)(Ue("customize.alert.falseextension.tit"));
                                            case 6:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        };
                    return X.a.isEmpty(Se) ? null : a.a.createElement(Y.a, null, a.a.createElement(x.a, {
                        className: "ly_common ly_custom_menu ly_page ly_fadein"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, Ue("customize.mobileapp.iconupload.lyrtit")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            if (!Se.name.trim()) return Object(m.a)(Ue("customize.mobileapp.alert.inputmenu.tit"));
                            if (Object(O.a)(Se.name) > 15 || Se.i18nNames.some((function(e) {
                                    var t = e.name;
                                    return Object(O.a)(t) > 15
                                }))) return Object(m.a)(Ue("customize.mobileapp.alert.max15byte.tit"));
                            if (Se.format === c.f.MOBILE_APP) {
                                if (Pe) {
                                    if (!Se.iosIconUrl) return Object(m.a)(Ue("customize.mobileapp.alert.iosicon.tit"));
                                    if (!Se.iosUniversalLink && !Se.iosUrlScheme) return Object(m.a)(Ue("customize.mobileapp.alert.noinputios"));
                                    if (Se.iosUniversalLink && !Object(q.e)(Se.iosUniversalLink)) return $e("iOS Universal Link");
                                    if (!Se.iosInstallUrl || !Object(q.e)(Se.iosInstallUrl)) return $e("iOS Install URL");
                                    if (Se.iosUrlScheme && !Object(q.f)(Se.iosUrlScheme)) return $e("iOS URL Scheme")
                                }
                                if (Te) {
                                    if (!Se.andIconUrl) return Object(m.a)(Ue("customize.mobileapp.alert.androidicon.tit"));
                                    if (!Se.andAppLink && !Se.andUrlScheme) return Object(m.a)(Ue("customize.mobileapp.alert.noinputand"));
                                    if (Se.andAppLink && !Object(q.e)(Se.andAppLink)) return $e("Android App Link");
                                    if (!Se.andInstallUrl || !Object(q.e)(Se.andInstallUrl)) return $e("Android Install URL");
                                    if (Se.andPackageName && !Object(q.d)(Se.andPackageName)) return $e("Android Package Name");
                                    if (Se.andUrlScheme && !Object(q.f)(Se.andUrlScheme)) return $e("Android URL Scheme")
                                }
                            }
                            if (Se.format === c.f.MOBILE_WEB) {
                                if (!Se.iosIconUrl) return Object(m.a)(Ue("customize.mobileapp.alert.iosicon.tit"));
                                if (!Se.andIconUrl) return Object(m.a)(Ue("customize.mobileapp.alert.androidicon.tit"));
                                if (!Se.serviceUrl) return Ye("Link URL");
                                if (!Object(q.e)(Se.serviceUrl)) return Object(m.a)(Ue("customize.pcweb.alert.falseurl.tit"));
                                if (Se.badgeCountUrl && !Object(q.e)(Se.badgeCountUrl)) return Object(m.a)(Ue("customize.pcweb.alert.falseurl.tit"));
                                if (Se.serviceUrl === Se.badgeCountUrl) return Object(m.a)(Ue("customize.pcweb.alert.duplicateurl.tit"))
                            }
                            if (Se.format === c.f.EXTRA) {
                                if (!Se.iosIconUrl) return Object(m.a)(Ue("customize.mobileapp.alert.iosicon.tit"));
                                if (!Se.andIconUrl) return Object(m.a)(Ue("customize.mobileapp.alert.androidicon.tit"));
                                if (!Se.appUrlScheme) return Ye("URL Scheme")
                            }
                            Ie(Object.assign(Object.assign({}, Se), {
                                name: Se.name.trim()
                            }))
                        },
                        disabled: Se.format === c.f.MOBILE_APP && !Pe && !Te
                    }, Ue("common.confirm"))), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_menu_info"
                    }, a.a.createElement(Z, {
                        name: Se.name,
                        i18nNames: Se.i18nNames,
                        onChangeName: function(e) {
                            Ne({
                                name: e
                            })
                        },
                        onChangeI18nName: function(e, t) {
                            ! function(e, t) {
                                var n = Be.map((function(n) {
                                    return n !== e ? Se.i18nNames.find((function(e) {
                                        return e.language === n
                                    })) || {
                                        language: n,
                                        name: ""
                                    } : {
                                        language: e,
                                        name: t
                                    }
                                }));
                                Ne({
                                    i18nNames: n
                                })
                            }(e, t)
                        }
                    }), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, Ue("customize.mobileapp.iconupload.destination.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(re, {
                        label: Ue("customize.mobileapp.iconupload.destination.opn.app"),
                        checked: Se.format === c.f.MOBILE_APP,
                        onChange: We(c.f.MOBILE_APP)
                    }), a.a.createElement(re, {
                        label: Ue("customize.mobileapp.iconupload.destination.opn.web"),
                        checked: Se.format === c.f.MOBILE_WEB,
                        onChange: We(c.f.MOBILE_WEB)
                    }), d.g && a.a.createElement(re, {
                        label: Ue("customize.mobileapp.iconupload.destination.opn.extra"),
                        checked: Se.format === c.f.EXTRA,
                        onChange: We(c.f.EXTRA)
                    })))), Se.format === c.f.MOBILE_APP && a.a.createElement(a.a.Fragment, null, a.a.createElement(ne, {
                        label: "iOS",
                        active: Pe,
                        onChangeActive: function(e) {
                            e || Ne({
                                iosIconFile: null,
                                iosIconUrl: "",
                                iosDarkIconFile: null,
                                iosDarkIconUrl: "",
                                iosUniversalLink: "",
                                iosUrlScheme: "",
                                iosInstallUrl: ""
                            }), Me(e)
                        }
                    }, a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_light.lbl"),
                        tooltip: Ue("customize.mobileapp.iconmenu.tooltip.ios_appiconimage")
                    }, a.a.createElement(G, {
                        inputId: "imgUpload_light",
                        value: Se.iosIconUrl,
                        onChangeIcon: Ke("light")
                    })), a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_dark.lbl"),
                        tooltip: Ue("customize.mobileapp.iconmenu.tooltip.ios_appiconimage")
                    }, a.a.createElement(G, {
                        inputId: "imgUpload_dark",
                        value: Se.iosDarkIconUrl,
                        onChangeIcon: Ke("dark")
                    })), a.a.createElement(te, {
                        label: a.a.createElement(ae, {
                            value: Ce,
                            options: [{
                                label: de[me],
                                value: me
                            }, {
                                label: de[pe],
                                value: pe
                            }],
                            onSelect: function(e) {
                                var t = e.value;
                                xe(t), Ne(t !== pe ? {
                                    iosUrlScheme: ""
                                } : {
                                    iosUniversalLink: ""
                                })
                            }
                        })
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe(Ce === me ? "https://ul-example.com" : "mycompany://"),
                        value: Ce === me ? Se.iosUniversalLink : Se.iosUrlScheme,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne(Ce === me ? {
                                iosUniversalLink: t.value
                            } : {
                                iosUrlScheme: t.value
                            })
                        }
                    })), a.a.createElement(te, {
                        label: "install URL"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe("http://itunes.apple.com/app/works-mobile-one/id#"),
                        value: Se.iosInstallUrl,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne({
                                iosInstallUrl: t.value
                            })
                        }
                    }))), Pe && a.a.createElement("p", {
                        className: "lw_note"
                    }, Ue("customize.mobileapp.linkinfo.ios"), " ", a.a.createElement(K.a, {
                        href: "".concat(se, "/adm-setcustom-mobile-detail"),
                        className: "link"
                    }, Ue("customize.mobileapp.linkinfo.detail")))), a.a.createElement(ne, {
                        label: "Android",
                        active: Te,
                        onChangeActive: function(e) {
                            e || Ne({
                                andIconFile: null,
                                andIconUrl: "",
                                andDarkIconFile: null,
                                andDarkIconUrl: "",
                                andAppLink: "",
                                andUrlScheme: "",
                                andPackageName: "",
                                andInstallUrl: ""
                            }), Fe(e)
                        }
                    }, a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_light.lbl"),
                        tooltip: Ue("customize.mobileapp.iconmenu.tooltip.android_appiconimage")
                    }, a.a.createElement(G, {
                        inputId: "imgUpload2_light",
                        value: Se.andIconUrl,
                        onChangeIcon: qe("light")
                    })), a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_dark.lbl"),
                        tooltip: Ue("customize.mobileapp.iconmenu.tooltip.android_appiconimage")
                    }, a.a.createElement(G, {
                        inputId: "imgUpload2_dark",
                        value: Se.andDarkIconUrl,
                        onChangeIcon: qe("dark")
                    })), a.a.createElement(te, {
                        label: a.a.createElement(ae, {
                            value: De,
                            options: [{
                                label: de[fe],
                                value: fe
                            }, {
                                label: de[pe],
                                value: pe
                            }],
                            onSelect: function(e) {
                                var t = e.value;
                                Le(t), Ne(t !== pe ? {
                                    andUrlScheme: ""
                                } : {
                                    andAppLink: ""
                                })
                            }
                        })
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe(De === fe ? "https://al-example.com" : "mycompany://"),
                        value: De === fe ? Se.andAppLink : Se.andUrlScheme,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne(De === fe ? {
                                andAppLink: t.value
                            } : {
                                andUrlScheme: t.value
                            })
                        }
                    })), a.a.createElement(te, {
                        label: "Package Name"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe("com.mycompany.xxxx"),
                        value: Se.andPackageName,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne({
                                andPackageName: t.value
                            })
                        }
                    })), a.a.createElement(te, {
                        label: "install URL"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe("http://play.google.com/store/apps/gworks.oneapp"),
                        value: Se.andInstallUrl,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne({
                                andInstallUrl: t.value
                            })
                        }
                    }))), Te && a.a.createElement("p", {
                        className: "lw_note"
                    }, Ue("customize.mobileapp.linkinfo.and"), " ", a.a.createElement(K.a, {
                        href: "".concat(se, "/adm-setcustom-mobile-detail"),
                        className: "link"
                    }, Ue("customize.mobileapp.linkinfo.detail"))))), Se.format === c.f.MOBILE_WEB && a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_light.lbl"),
                        tooltip: Ue("customize.mobileapp.tooltip.webiconimage")
                    }, a.a.createElement(G, {
                        appType: "iOS",
                        inputId: "imgUpload3",
                        value: Se.iosIconUrl,
                        onChangeIcon: Ke("light")
                    }), a.a.createElement(G, {
                        appType: "Android",
                        inputId: "imgUpload4",
                        value: Se.andIconUrl,
                        onChangeIcon: qe("light")
                    })), a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_dark.lbl"),
                        tooltip: Ue("customize.mobileapp.tooltip.webiconimage")
                    }, a.a.createElement(G, {
                        appType: "iOS",
                        inputId: "imgUpload5",
                        value: Se.iosDarkIconUrl,
                        onChangeIcon: Ke("dark")
                    }), a.a.createElement(G, {
                        appType: "Android",
                        inputId: "imgUpload6",
                        value: Se.andDarkIconUrl,
                        onChangeIcon: qe("dark")
                    })), a.a.createElement(te, {
                        label: "Link URL"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe("https://www.lineworks.com"),
                        value: Se.serviceUrl,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne({
                                serviceUrl: t.value
                            })
                        }
                    })), a.a.createElement(te, {
                        label: "Badge URL",
                        tooltip: Ue("customize.mobileapp.menusetnoti.lytit"),
                        tooltipDirection: "top"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe("com.mycompany.test"),
                        value: Se.badgeCountUrl,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne({
                                badgeCountUrl: t.value
                            })
                        }
                    }))), Se.format === c.f.EXTRA && a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_light.lbl"),
                        tooltip: Ue("customize.mobileapp.tooltip.webiconimage")
                    }, a.a.createElement(G, {
                        appType: "iOS",
                        inputId: "imgUpload7",
                        value: Se.iosIconUrl,
                        onChangeIcon: Ke("light")
                    }), a.a.createElement(G, {
                        appType: "Android",
                        inputId: "imgUpload8",
                        value: Se.andIconUrl,
                        onChangeIcon: qe("light")
                    })), a.a.createElement(te, {
                        label: Ue("customize.mobileapp.iconimage_dark.lbl"),
                        tooltip: Ue("customize.mobileapp.tooltip.webiconimage")
                    }, a.a.createElement(G, {
                        appType: "iOS",
                        inputId: "imgUpload9",
                        value: Se.iosDarkIconUrl,
                        onChangeIcon: Ke("dark")
                    }), a.a.createElement(G, {
                        appType: "Android",
                        inputId: "imgUpload10",
                        value: Se.andDarkIconUrl,
                        onChangeIcon: qe("dark")
                    })), a.a.createElement(te, {
                        label: "URL Scheme"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: Xe("mycompany://"),
                        value: Se.appUrlScheme,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            Ne({
                                appUrlScheme: t.value.trim()
                            })
                        }
                    })))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: ke
                    }, Ue("common.close"))))
                },
                ve = function(e) {
                    var t = e.theme,
                        n = e.label,
                        r = e.onChangeFile,
                        o = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: "upload_btn_box"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, n), a.a.createElement("label", {
                        htmlFor: "logoUpload_".concat(t),
                        className: i()("file_upload", {
                            disabled: S.isMobile
                        }),
                        onClick: function() {
                            S.isMobile && Object(m.c)({
                                title: o("customize.mobileapp.alert.nofileupload"),
                                onConfirm: m.c.close
                            })
                        }
                    }, o("customize.mobileapp.btn.fileupload")), a.a.createElement("input", {
                        type: "file",
                        className: "blind",
                        id: "logoUpload_".concat(t),
                        disabled: S.isMobile,
                        onChange: function(e) {
                            var n = e.currentTarget;
                            n.files && r(n.files[0], t)
                        },
                        onClick: function(e) {
                            e.currentTarget.value = ""
                        }
                    }))
                };

            function ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return he(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? he(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ye = {
                    container: {
                        position: "relative"
                    },
                    left: {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        bottom: 0,
                        width: "50%",
                        zIndex: -1
                    },
                    right: {
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        width: "50%",
                        zIndex: -1
                    }
                },
                Ee = function(e) {
                    var t = e.serviceCode,
                        n = e.preview,
                        o = void 0 !== n && n,
                        l = e.onDragStart,
                        c = e.onDragDropLeft,
                        u = e.onDragDropRight,
                        s = ge(Object(f.e)(), 1)[0],
                        m = ge(Object(h.d)({
                            selected: !1,
                            target: !1,
                            target_last: !1
                        }), 2),
                        p = m[0],
                        d = m[1];
                    return Object(r.useEffect)((function() {
                        s || d({
                            selected: !1,
                            target: !1,
                            target_last: !1
                        })
                    }), [!!s]), o ? a.a.createElement("li", {
                        className: I.a[t]
                    }, a.a.createElement("span", {
                        className: "blind"
                    }, I.c[t])) : a.a.createElement(f.a, {
                        tag: "li",
                        className: i()("item", p),
                        style: ye.container,
                        onDragStart: function() {
                            null == l || l(t), d({
                                selected: !0
                            })
                        },
                        onDragLeave: function() {
                            return d({
                                target: !1,
                                target_last: !1
                            })
                        },
                        onDragDrop: function() {
                            p.target ? null == c || c(t) : p.target || null == u || u(t)
                        },
                        id: z.d
                    }, a.a.createElement(f.d, {
                        tag: "div",
                        style: ye.left,
                        onDragEnter: function() {
                            return d({
                                target: !0,
                                target_last: !1
                            })
                        },
                        id: z.d
                    }), a.a.createElement(f.d, {
                        tag: "div",
                        style: ye.right,
                        onDragEnter: function() {
                            return d({
                                target: !1,
                                target_last: !0
                            })
                        },
                        id: z.d
                    }), a.a.createElement("button", {
                        type: "button",
                        className: I.a[t]
                    }, I.c[t]))
                },
                Oe = function(e) {
                    var t = e.data,
                        n = e.theme,
                        r = e.availableTabMenus,
                        o = e.onChangeTheme,
                        u = Object(l.a)().t,
                        s = Object(_.e)().data,
                        m = s.companyName,
                        p = s.services,
                        f = t.colors,
                        b = f.mainColor,
                        v = f.fontColor,
                        g = f.isSimpleWhite,
                        h = t.loading,
                        y = h.companyName,
                        E = h.isCompanyNameActive,
                        O = h.imgUrl,
                        j = h.darkImgUrl,
                        k = t.iconMenus,
                        U = function(e, t) {
                            if (e || t) return e && !t ? e : !e && t ? t : "light" === n ? e : t
                        },
                        w = U(O, j);
                    return a.a.createElement("div", {
                        className: i()("preview_area", {
                            font_black: !g && v === c.e.BLACK,
                            font_white: !g && v === c.e.WHITE,
                            dark_mode: "dark" === n
                        })
                    }, a.a.createElement("div", {
                        className: "select_mode_area"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "blind",
                        id: "light",
                        name: "mode",
                        value: "light",
                        checked: "light" === n,
                        onChange: function(e) {
                            return o(e.currentTarget.value)
                        }
                    }), a.a.createElement("label", {
                        className: "label_mode",
                        htmlFor: "light"
                    }, u("customize.mobileapp.header.splash.light")), a.a.createElement("input", {
                        type: "radio",
                        className: "blind",
                        id: "dark",
                        name: "mode",
                        value: "dark",
                        checked: "dark" === n,
                        onChange: function(e) {
                            return o(e.currentTarget.value)
                        }
                    }), a.a.createElement("label", {
                        className: "label_mode",
                        htmlFor: "dark"
                    }, u("customize.mobileapp.header.splash.dark"))), a.a.createElement("div", {
                        className: "preview oneapp"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "logo_box"
                    }, w ? a.a.createElement("span", {
                        className: "logo"
                    }, a.a.createElement("img", {
                        src: w,
                        alt: m
                    })) : a.a.createElement("span", {
                        className: i()("default", {
                            gov: d.e
                        })
                    }, "LINE WORKS")), E && a.a.createElement("span", {
                        className: "company"
                    }, y || m))), a.a.createElement("div", {
                        className: "preview oneapp_menu"
                    }, a.a.createElement("div", {
                        className: "main_color",
                        style: g ? {} : {
                            backgroundColor: b
                        }
                    }), a.a.createElement("ul", {
                        className: "menu_list"
                    }, r.slice(4).map((function(e) {
                        return a.a.createElement("li", {
                            key: e,
                            className: I.a[e]
                        }, a.a.createElement("p", {
                            className: "tit"
                        }, I.c[e]))
                    })), p.has("cstalk") && a.a.createElement("li", {
                        className: "cxtalk"
                    }, a.a.createElement("p", {
                        className: "tit"
                    }, u("common.service.cxtalk"))), d.f && !d.e && a.a.createElement("li", {
                        className: "apps"
                    }, a.a.createElement("p", {
                        className: "tit"
                    }, "Apps")), k.map((function(e) {
                        var t = e.id,
                            n = e.name,
                            r = e.iosIconUrl,
                            o = e.iosDarkIconUrl,
                            i = e.andIconUrl,
                            l = e.andDarkIconUrl;
                        return a.a.createElement("li", {
                            key: t
                        }, a.a.createElement("span", {
                            className: "thumb"
                        }, a.a.createElement("img", {
                            src: U(r, o) || U(i, l),
                            alt: n
                        })), a.a.createElement("p", {
                            className: "tit"
                        }, n))
                    }))), a.a.createElement("ul", {
                        className: "tab_menu_list"
                    }, a.a.createElement("li", {
                        className: "home"
                    }, a.a.createElement("span", {
                        className: "blind"
                    }, "Home")), r.slice(0, 4).map((function(e) {
                        return a.a.createElement(Ee, {
                            key: e,
                            serviceCode: e,
                            preview: !0
                        })
                    })))))
                };

            function je(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ie(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ie(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ie(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ke = function(e) {
                var t = e.serviceCode,
                    n = je(Object(f.e)(), 1)[0];
                if (!n) return null;
                var r = n.initX,
                    o = n.initY,
                    i = n.currX,
                    l = n.currY,
                    c = {
                        display: "block",
                        position: "fixed",
                        pointerEvents: "none",
                        top: o,
                        left: r,
                        transform: "translate(".concat(i - r - 27, "px, ").concat(l - o - 24, "px)")
                    };
                return a.a.createElement("div", {
                    className: "ly_move",
                    style: c
                }, a.a.createElement("div", {
                    className: "item"
                }, a.a.createElement("button", {
                    type: "button",
                    className: I.a[t]
                }, I.c[t])))
            };

            function Ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return we(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? we(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function we(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Se = function(e) {
                    var t, n = e.data,
                        o = e.onChangeLoadingImgFile,
                        c = e.onChangeLoadingCompanyNameActive,
                        u = e.onChangeIconMenus,
                        s = e.onChangeTabMenus,
                        p = Object(l.a)().t,
                        d = Object(U.b)().mobileAppBlocked,
                        b = Object(N.h)(),
                        v = Ue(Object(f.e)(), 1)[0],
                        g = Object(_.e)().data,
                        h = Ue(Object(r.useState)("light"), 2),
                        y = h[0],
                        E = h[1],
                        O = Ue(Object(r.useState)(null), 2),
                        j = O[0],
                        k = O[1],
                        x = Ue(Object(r.useState)(null), 2),
                        A = x[0],
                        D = x[1],
                        P = Ue(Object(r.useState)(null), 2),
                        M = P[0],
                        R = P[1],
                        T = Object(r.useRef)(null),
                        B = n.loading,
                        X = B.companyName,
                        Y = B.isCompanyNameActive,
                        $ = B.imgUrl,
                        W = B.darkImgUrl,
                        K = n.iconMenus,
                        q = n.tabMenus,
                        G = q.filter((function(e) {
                            return Object(I.b)(e, g)
                        })),
                        H = function(e) {
                            var t = K.find((function(t) {
                                return t.id === e
                            }));
                            k(Object.assign(Object.assign({}, t), {
                                onClose: function() {
                                    return k(null)
                                },
                                onSave: function(e) {
                                    var t = K.map((function(t) {
                                        return t.id !== e.id ? t : e
                                    }));
                                    u(t), k(null)
                                }
                            }))
                        },
                        J = function(e) {
                            Object(m.c)({
                                type: "alert",
                                title: p("customize.mobileapp.alert.deleteiconmenu.tit"),
                                onCancel: m.c.close,
                                onDelete: function() {
                                    var t = K.filter((function(t) {
                                        return t.id !== e
                                    }));
                                    u(t), m.c.close()
                                }
                            })
                        },
                        V = function(e) {
                            D(e)
                        },
                        Q = function(e) {
                            return function(t) {
                                if (t !== A) {
                                    var n = K.find((function(e) {
                                            return e.id === A
                                        })),
                                        r = K.filter((function(e) {
                                            return e !== n
                                        })),
                                        a = r.findIndex((function(e) {
                                            return e.id === t
                                        }));
                                    r.splice(a + ("UNDER" === e ? 1 : 0), 0, n), u(r), D(null)
                                }
                            }
                        },
                        Z = function(e) {
                            R(e)
                        },
                        ee = function(e) {
                            if (M !== e) {
                                var t = q.filter((function(e) {
                                        return M !== e
                                    })),
                                    n = t.findIndex((function(t) {
                                        return t === e
                                    }));
                                t.splice(n, 0, M), s(t), R(null)
                            }
                        },
                        te = function(e) {
                            if (M !== e) {
                                var t = q.filter((function(e) {
                                        return M !== e
                                    })),
                                    n = t.findIndex((function(t) {
                                        return t === e
                                    }));
                                t.splice(n + 1, 0, M), s(t), R(null)
                            }
                        };
                    return Object(r.useEffect)((function() {
                        v || (D(null), R(null))
                    }), [v]), Object(r.useEffect)((function() {
                        var e = T.current;
                        e && (e.style.height = "34px", e.style.height = e.scrollHeight > 34 ? "57px" : "34px")
                    }), [X]), a.a.createElement(a.a.Fragment, null, A && a.a.createElement(L, {
                        name: null === (t = K.find((function(e) {
                            return e.id === A
                        }))) || void 0 === t ? void 0 : t.name
                    }), j && a.a.createElement(be, Object.assign({}, j)), a.a.createElement("div", {
                        className: i()("custom_cover", {
                            ui_freeplus: d
                        })
                    }, a.a.createElement(Oe, {
                        data: n,
                        theme: y,
                        availableTabMenus: G,
                        onChangeTheme: E
                    }), a.a.createElement("div", {
                        className: "custom_area"
                    }, a.a.createElement("div", {
                        className: "upload_logo"
                    }, a.a.createElement("h5", null, p("customize.mobileapp.header.splash"), " ", a.a.createElement(C.b, null, p("customize.mobileapp.tooltip.splash"))), a.a.createElement(ve, {
                        theme: "light",
                        label: p("customize.mobileapp.prview.light"),
                        onChangeFile: o
                    }), a.a.createElement(ve, {
                        theme: "dark",
                        label: p("customize.mobileapp.prview.dark"),
                        onChangeFile: o
                    })), a.a.createElement("div", {
                        className: "chk_box"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "chkCorpName",
                        disabled: !$ && !W,
                        checked: Y,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            if (!$ && !W && t.checked) return Object(m.c)({
                                title: p("customize.mobileapp.alert.loadingimg.tit"),
                                onConfirm: m.c.close
                            });
                            c(t.checked)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "chkCorpName"
                    }, p("customize.mobileapp.opn.displaycompanyname")), a.a.createElement(C.d, {
                        useCloseButton: !0
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, p("customize.mobileapp.tooltip.displaycompanyname_1"), a.a.createElement(w.b, {
                        onClick: function() {
                            return b.push("/general/company")
                        }
                    }, p("customize.mobileapp.tooltip.displaycompanyname_2")), p("customize.mobileapp.tooltip.displaycompanyname_3")))), a.a.createElement("label", {
                        htmlFor: "corpName",
                        className: "blind"
                    }, p("companyinfo.lbl.companyname")), a.a.createElement("textarea", {
                        cols: 30,
                        rows: 10,
                        id: "corpName",
                        className: "input_text",
                        disabled: !0,
                        style: {
                            overflowY: "hidden"
                        },
                        defaultValue: X,
                        ref: T,
                        readOnly: !0
                    }), a.a.createElement("div", {
                        className: "set_tit"
                    }, a.a.createElement("h5", null, p("customize.mobileapp.header.iconmenu")), K.length < z.c && a.a.createElement("button", {
                        type: "button",
                        className: i()("btn_add", {
                            disabled: S.isMobile
                        }),
                        onClick: function() {
                            if (S.isMobile) return Object(m.c)({
                                title: p("customize.mobileapp.alert.cannotaddicon"),
                                onConfirm: m.c.close
                            });
                            k({
                                onClose: function() {
                                    return k(null)
                                },
                                onSave: function(e) {
                                    u(K.concat(e)), k(null)
                                }
                            })
                        }
                    }, p("common.add"))), a.a.createElement("div", {
                        className: "set_list draggable"
                    }, 0 === K.length ? a.a.createElement("p", {
                        className: "empty"
                    }, p("customize.mobileapp.noexistmenu.lbl")) : a.a.createElement("ol", null, K.map((function(e, t) {
                        return a.a.createElement(F, Object.assign({}, e, {
                            key: e.id,
                            orderNo: t + 1,
                            onClickEdit: H,
                            onClickDelete: J,
                            onDragStart: V,
                            onDragDropUpper: Q("UPPER"),
                            onDragDropUnder: Q("UNDER")
                        }))
                    })))), a.a.createElement("div", {
                        className: "set_tit"
                    }, a.a.createElement("h5", null, p("customize.common.header.serviceorder"), " ", a.a.createElement(C.b, null, p("customize.mobileapp.tooltip.moremenu")))), a.a.createElement("div", {
                        className: "tab_set_list"
                    }, M && a.a.createElement(ke, {
                        serviceCode: M
                    }), a.a.createElement("strong", {
                        className: "tab_tit"
                    }, p("customize.mobileapp.header.home")), a.a.createElement("ol", null, G.slice(4).map((function(e) {
                        return a.a.createElement(Ee, {
                            key: e,
                            serviceCode: e,
                            onDragStart: Z,
                            onDragDropLeft: ee,
                            onDragDropRight: te
                        })
                    }))), a.a.createElement("strong", {
                        className: "tab_tit"
                    }, p("customize.mobileapp.header.tab")), a.a.createElement("ol", null, a.a.createElement("li", {
                        className: "item"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "home"
                    }, p("customize.mobileapp.header.home"))), G.slice(0, 4).map((function(e) {
                        return a.a.createElement(Ee, {
                            key: e,
                            serviceCode: e,
                            onDragStart: Z,
                            onDragDropLeft: ee,
                            onDragDropRight: te
                        })
                    })))))))
                },
                Ne = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                _e = function(e, t, n) {
                    return Ne(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                        var a, o, i;
                        return regeneratorRuntime.wrap((function(r) {
                            for (;;) switch (r.prev = r.next) {
                                case 0:
                                    if (t) {
                                        r.next = 2;
                                        break
                                    }
                                    return r.abrupt("return", {
                                        photoPath: n,
                                        photoUrl: n
                                    });
                                case 2:
                                    return a = Object(E.a)(t, "logoFile"), r.next = 5, c.h.uploadImage(e, a);
                                case 5:
                                    return o = r.sent, i = o.data, r.abrupt("return", i);
                                case 8:
                                case "end":
                                    return r.stop()
                            }
                        }), r)
                    })))
                };

            function Ce(e) {
                return function(e) {
                    if (Array.isArray(e)) return De(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ae(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || Ae(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ae(e, t) {
                if (e) {
                    if ("string" == typeof e) return De(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? De(e, t) : void 0
                }
            }

            function De(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Le = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function i(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(i, l)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };

            function ze() {
                var e = this,
                    t = Object(l.a)().t,
                    n = Object(U.b)().mobileAppBlocked,
                    o = Object(k.a)(),
                    w = xe(Object(h.d)(null), 2),
                    S = w[0],
                    N = w[1],
                    _ = xe(Object(p.a)(S), 2),
                    C = _[0],
                    x = _[1],
                    A = Object(r.useMemo)((function() {
                        return !(!C.added && !C.removed)
                    }), [C]);
                return Object(r.useEffect)((function() {
                    Le(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n, r, a, o, i;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.t0 = Promise, e.next = 3, c.h.getCustomColors();
                                case 3:
                                    return e.t1 = e.sent.data, e.next = 6, c.h.getCustomMobileAppSplash();
                                case 6:
                                    return e.t2 = e.sent.data, e.next = 9, c.h.getCustomMobileAppIconMenus();
                                case 9:
                                    return e.t3 = e.sent.data, e.next = 12, c.h.getCustomMobileAppTabMenus();
                                case 12:
                                    return e.t4 = e.sent.data, e.t5 = [e.t1, e.t2, e.t3, e.t4], e.next = 16, e.t0.all.call(e.t0, e.t5);
                                case 16:
                                    t = e.sent, n = xe(t, 4), r = n[0], a = n[1], o = n[2], i = n[3], N({
                                        colors: {
                                            mainColor: r.mobileAppMainColor,
                                            fontColor: r.mobileAppFontColor,
                                            isSimpleWhite: Object(j.c)(r)
                                        },
                                        loading: {
                                            companyName: a.companyName,
                                            isCompanyNameActive: a.useCompanyName,
                                            imgFile: null,
                                            imgUrl: a.splashImgUrl || "",
                                            photoPath: a.photoPath,
                                            darkImgFile: null,
                                            darkImgUrl: a.splashDarkImgUrl || "",
                                            darkPhotoPath: a.darkPhotoPath
                                        },
                                        iconMenus: o.moreMenuDTOS.map((function(e) {
                                            return Object.assign(Object.assign({}, e), {
                                                id: Object(b.a)()
                                            })
                                        })),
                                        tabMenus: i.tabMenus.map((function(e) {
                                            return e.serviceCode
                                        })).filter((function(e) {
                                            return "one_drive" !== e || d.c
                                        }))
                                    }), x();
                                case 24:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }), []), a.a.createElement(g.c, {
                    breadcrumbs: [{
                        label: t("gnb.settings")
                    }],
                    banners: Ce(n ? [u.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(g.b, {
                    className: "general",
                    taskClassName: i()({
                        ui_freeplus: n
                    }),
                    title: t("customize.pgtit"),
                    guide: "/adm-setcustom-mobile-qm",
                    tabs: o,
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return Le(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return v.a.show(), e.next = 3, c.h.getCustomMobileAppTabMenus(!0).then((function(e) {
                                                return e.data
                                            }));
                                        case 3:
                                            t = e.sent, n = t.tabMenus, N({
                                                loading: {
                                                    isCompanyNameActive: !1,
                                                    imgFile: null,
                                                    imgUrl: "",
                                                    photoPath: "",
                                                    darkImgFile: null,
                                                    darkImgUrl: "",
                                                    darkPhotoPath: ""
                                                },
                                                iconMenus: [],
                                                tabMenus: n.map((function(e) {
                                                    return e.serviceCode
                                                }))
                                            }), v.a.hide();
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, t("common.init")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: !A,
                        onClick: function() {
                            return Le(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, r, a, o, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return i = function() {
                                                var e, t;
                                                return Le(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                    var r;
                                                    return regeneratorRuntime.wrap((function(n) {
                                                        for (;;) switch (n.prev = n.next) {
                                                            case 0:
                                                                if (S) {
                                                                    n.next = 2;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 2:
                                                                if ((null === (e = C.added) || void 0 === e ? void 0 : e.tabMenus) || (null === (t = C.removed) || void 0 === t ? void 0 : t.tabMenus)) {
                                                                    n.next = 4;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 4:
                                                                return r = Object(I.d)(S.tabMenus), n.next = 7, c.h.postCustomMobileAppTabMenus({
                                                                    serviceCodes: r
                                                                });
                                                            case 7:
                                                            case "end":
                                                                return n.stop()
                                                        }
                                                    }), n)
                                                })))
                                            }, o = function() {
                                                var e, t;
                                                return Le(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                    var r, a = this;
                                                    return regeneratorRuntime.wrap((function(n) {
                                                        for (;;) switch (n.prev = n.next) {
                                                            case 0:
                                                                if (S) {
                                                                    n.next = 2;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 2:
                                                                if ((null === (e = C.added) || void 0 === e ? void 0 : e.iconMenus) || (null === (t = C.removed) || void 0 === t ? void 0 : t.iconMenus)) {
                                                                    n.next = 4;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 4:
                                                                return n.next = 6, s.a.serial(S.iconMenus.map((function(e, t) {
                                                                    return function() {
                                                                        return Le(a, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                                            var r, a, o, i, l, c, u, m, p, f, d, b, v, g;
                                                                            return regeneratorRuntime.wrap((function(n) {
                                                                                for (;;) switch (n.prev = n.next) {
                                                                                    case 0:
                                                                                        return r = e.iosIconFile, a = e.iosIconUrl, o = e.iosDarkIconFile, i = e.iosDarkIconUrl, l = e.andIconFile, c = e.andIconUrl, u = e.andDarkIconFile, m = e.andDarkIconUrl, n.next = 3, s.a.serial([function() {
                                                                                            return _e("moremenu_ios", r, a)
                                                                                        }, function() {
                                                                                            return _e("moremenu_ios", o, i)
                                                                                        }, function() {
                                                                                            return _e("moremenu_and", l, c)
                                                                                        }, function() {
                                                                                            return _e("moremenu_and", u, m)
                                                                                        }]);
                                                                                    case 3:
                                                                                        return p = n.sent, f = xe(p, 4), d = f[0].photoUrl, b = f[1].photoUrl, v = f[2].photoUrl, g = f[3].photoUrl, n.abrupt("return", {
                                                                                            andIconUrl: v,
                                                                                            andDarkIconUrl: g,
                                                                                            andInstallUrl: e.andInstallUrl,
                                                                                            andAppLink: e.andAppLink,
                                                                                            andUrlScheme: e.andUrlScheme,
                                                                                            andPackageName: e.andPackageName,
                                                                                            badgeCountUrl: e.badgeCountUrl,
                                                                                            format: e.format,
                                                                                            i18nNames: e.i18nNames,
                                                                                            iosIconUrl: d,
                                                                                            iosDarkIconUrl: b,
                                                                                            iosInstallUrl: e.iosInstallUrl,
                                                                                            iosUniversalLink: e.iosUniversalLink,
                                                                                            iosUrlScheme: e.iosUrlScheme,
                                                                                            name: e.name,
                                                                                            serviceId: e.serviceId,
                                                                                            serviceUrl: e.serviceUrl,
                                                                                            appUrlScheme: e.appUrlScheme,
                                                                                            sortOrder: t + 1
                                                                                        });
                                                                                    case 10:
                                                                                    case "end":
                                                                                        return n.stop()
                                                                                }
                                                                            }), n)
                                                                        })))
                                                                    }
                                                                })));
                                                            case 6:
                                                                return r = n.sent, n.next = 9, c.h.postCustomMobileAppIconMenus({
                                                                    moreMenuDTOS: r
                                                                });
                                                            case 9:
                                                            case "end":
                                                                return n.stop()
                                                        }
                                                    }), n)
                                                })))
                                            }, a = function() {
                                                var e, t;
                                                return Le(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                    var r, a, o, i, l, u, s, m, p, f, d, b;
                                                    return regeneratorRuntime.wrap((function(n) {
                                                        for (;;) switch (n.prev = n.next) {
                                                            case 0:
                                                                if (S) {
                                                                    n.next = 2;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 2:
                                                                if ((null === (e = C.added) || void 0 === e ? void 0 : e.loading) || (null === (t = C.removed) || void 0 === t ? void 0 : t.loading)) {
                                                                    n.next = 4;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 4:
                                                                return r = S.loading, a = r.isCompanyNameActive, o = r.imgFile, i = r.imgUrl, l = r.photoPath, u = r.darkImgFile, s = r.darkPhotoPath, m = r.darkImgUrl, n.next = 7, _e("splash", o, l);
                                                            case 7:
                                                                return p = n.sent, f = p.photoPath, n.next = 11, _e("splash", u, s);
                                                            case 11:
                                                                return d = n.sent, b = d.photoPath, n.next = 15, c.h.postCustomMobileAppSplash({
                                                                    photoPath: f,
                                                                    darkPhotoPath: b,
                                                                    useCompanyName: a,
                                                                    useSplash: !!i || !!m
                                                                });
                                                            case 15:
                                                            case "end":
                                                                return n.stop()
                                                        }
                                                    }), n)
                                                })))
                                            }, r = function() {
                                                return Le(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                if (S) {
                                                                    e.next = 2;
                                                                    break
                                                                }
                                                                return e.abrupt("return", Promise.reject());
                                                            case 2:
                                                                if (!S.iconMenus.some((function(e) {
                                                                        var t = e.name;
                                                                        return Object(O.a)(t) > 15
                                                                    }))) {
                                                                    e.next = 4;
                                                                    break
                                                                }
                                                                return e.abrupt("return", Object(m.c)((function(e, n) {
                                                                    return {
                                                                        title: t("customize.alert.max15byte.tit"),
                                                                        onConfirm: n
                                                                    }
                                                                })));
                                                            case 4:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            }, v.a.show(), e.prev = 5, e.next = 8, r();
                                        case 8:
                                            return e.next = 10, Object(m.c)((function(e, n) {
                                                return {
                                                    title: t("common.alert.confirmsave.tit"),
                                                    description: t("common.alert.confirmsave.desc.later"),
                                                    onCancel: n,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 10:
                                            return e.next = 12, s.a.serial([a, o, i]);
                                        case 12:
                                            c.h.pushMobileApp(), x(), Object(m.c)({
                                                type: "confirm",
                                                title: t("customize.mobileapp.alert.savecomplete.tit"),
                                                onConfirm: m.c.close
                                            }), e.next = 21;
                                            break;
                                        case 17:
                                            e.prev = 17, e.t0 = e.catch(5), (n = e.t0.message) && Object(m.c)({
                                                title: t("default.error.msg2"),
                                                description: n,
                                                onConfirm: m.c.close
                                            });
                                        case 21:
                                            return e.prev = 21, v.a.hide(), e.finish(21);
                                        case 24:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [5, 17, 21, 24]
                                ])
                            })))
                        }
                    }, t("common.save"))),
                    onLeave: function(t) {
                        return Le(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!A) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(y.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, S && a.a.createElement(f.b, null, a.a.createElement(Se, {
                    data: S,
                    onChangeLoadingImgFile: function(n, r) {
                        return Le(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var a, o, i, l, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(E.b)(n);
                                    case 2:
                                        if (a = e.sent, o = a.type, i = a.name, l = a.byte, c = a.localUrl, o.match(/png$/) && i.match(z.a)) {
                                            e.next = 7;
                                            break
                                        }
                                        return Object(m.c)({
                                            title: t("customize.alert.falseextension.tit"),
                                            onConfirm: m.c.close
                                        }), e.abrupt("return");
                                    case 7:
                                        if (!(l > 3145728)) {
                                            e.next = 10;
                                            break
                                        }
                                        return Object(m.c)({
                                            title: t("customize.alert.maxsize3mb.tit"),
                                            onConfirm: m.c.close
                                        }), e.abrupt("return");
                                    case 10:
                                        N("light" === r ? {
                                            loading: {
                                                imgFile: n,
                                                imgUrl: c
                                            }
                                        } : {
                                            loading: {
                                                darkImgFile: n,
                                                darkImgUrl: c
                                            }
                                        });
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    onChangeLoadingCompanyNameActive: function(e) {
                        N({
                            loading: {
                                isCompanyNameActive: e
                            }
                        })
                    },
                    onChangeIconMenus: function(e) {
                        N({
                            iconMenus: e
                        })
                    },
                    onChangeTabMenus: function(e) {
                        N({
                            tabMenus: e
                        })
                    }
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1220.dadd8687abc1da17fda3.js.map