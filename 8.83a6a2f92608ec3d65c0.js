(window.webpackJsonp = window.webpackJsonp || []).push([
    [8], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                o = n(7),
                a = n.n(o);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t, n) {
                var r = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(o) {
                    var a = i(o, 2),
                        u = a[0],
                        f = a[1];
                    n(e[u], f) || (r = null != r ? r : {}, "object" === l(e[u]) && "object" === l(f) ? r[u] = c(e[u], t[u], n) : r[u] = f)
                })), r
            }

            function f(e) {
                return (f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var m = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.a.isEqual,
                    n = Object(r.useState)(e),
                    o = s(n, 2),
                    i = o[0],
                    u = o[1],
                    l = Object(r.useState)(m),
                    d = s(l, 2),
                    b = d[0],
                    y = d[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== f(e) || "object" !== f(i) ? e === i ? void y(m) : void y({
                            added: e,
                            removed: i
                        }) : void y({
                            added: c(i, e, t),
                            removed: c(e, i, t)
                        });
                        u(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    u(t), y(m)
                };
                return [b, v, i]
            }
        },
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "d", (function() {
                return E
            })), n.d(t, "b", (function() {
                return c
            })), n.d(t, "e", (function() {
                return f
            }));
            var r = n(0),
                o = n.n(r),
                a = n(7);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var l = Object(r.createContext)([null, a.noop, !0, a.noop]),
                c = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        a = i(Object(r.useState)(null), 2),
                        u = a[0],
                        c = a[1],
                        f = i(Object(r.useState)(!0), 2),
                        s = f[0],
                        d = f[1],
                        m = Object(r.useRef)(!1);
                    return Object(r.useEffect)((function() {
                        var e = function(e) {
                                m.current && e.cancelable && e.preventDefault()
                            },
                            t = document.body;
                        return t.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                t.removeEventListener("touchmove", e)
                            }
                    }), []), Object(r.useEffect)((function() {
                        m.current = !!u
                    }), [!!u]), Object(r.useEffect)((function() {
                        if (u) {
                            var e = function(e) {
                                    var t, n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                        r = n.clientX,
                                        o = n.clientY;
                                    c((function(e) {
                                        return e ? Object.assign(Object.assign({}, e), {
                                            currX: r,
                                            currY: o
                                        }) : null
                                    }))
                                },
                                t = function() {
                                    setTimeout((function() {
                                        return c(null)
                                    }), 0)
                                },
                                n = document.body;
                            return n.classList.add("unselectable"), n.addEventListener("mousemove", e), n.addEventListener("touchmove", e), n.addEventListener("mouseup", t), n.addEventListener("touchend", t),
                                function() {
                                    n.classList.remove("unselectable"), n.removeEventListener("mousemove", e), n.removeEventListener("touchmove", e), n.removeEventListener("mouseup", t), n.removeEventListener("touchend", t)
                                }
                        }
                    }), [!!u]), o.a.createElement(l.Provider, {
                        value: [u, c, s, d]
                    }, t ? t(u) : n)
                };

            function f() {
                return Object(r.useContext)(l)
            }

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var m = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                b = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        a = e.onDragEnter,
                        i = e.onDragLeave,
                        u = e.onDragDrop,
                        l = e.id,
                        c = void 0 === l ? "" : l,
                        d = m(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        b = s(f(), 2),
                        y = b[0],
                        v = b[1],
                        p = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                o = r.clientX,
                                a = r.clientY;
                            v({
                                id: c,
                                initX: o,
                                initY: a,
                                currX: o,
                                currY: a
                            })
                        },
                        g = s(Object(r.useState)(!1), 2),
                        h = g[0],
                        O = g[1],
                        j = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (j.current) {
                            if (!y) {
                                if (!h) return;
                                return O(!1), void(u && u())
                            }
                            if (y.id === c) {
                                var e = j.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    o = e.width;
                                if (y.currX >= n && y.currX <= n + o && y.currY >= t && y.currY <= t + r) {
                                    if (h) return;
                                    return O(!0), void(a && a())
                                }
                                h && (O(!1), i && i())
                            }
                        }
                    }), [y, c]), o.a.createElement(t, Object.assign(Object.assign({}, d), {
                        onMouseDown: p,
                        onTouchStart: p,
                        draggable: !1,
                        ref: j
                    }))
                };

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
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
            var p = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                g = function(e) {
                    var t = e.tag,
                        n = e.id,
                        r = void 0 === n ? "" : n,
                        a = e.onDragStart,
                        i = p(e, ["tag", "id", "onDragStart"]),
                        u = y(f(), 2)[1],
                        l = function(e) {
                            var t;
                            null == a || a(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                o = n.clientX,
                                i = n.clientY;
                            u({
                                id: r,
                                initX: o,
                                initY: i,
                                currX: o,
                                currY: i
                            })
                        };
                    return o.a.createElement(t, Object.assign(Object.assign({}, i), {
                        onMouseDown: l,
                        onTouchStart: l,
                        draggable: !1
                    }))
                };

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return O(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? O(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var j = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                E = function(e) {
                    var t = e.tag,
                        n = e.onDragEnter,
                        a = e.onDragLeave,
                        i = e.onDragDrop,
                        u = e.id,
                        l = void 0 === u ? "" : u,
                        c = j(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        s = h(f(), 4),
                        d = s[0],
                        m = s[3],
                        b = h(Object(r.useState)(!1), 2),
                        y = b[0],
                        v = b[1],
                        p = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (p.current) {
                            if (!d) {
                                if (!y) return;
                                return v(!1), void(i && i())
                            }
                            var e = p.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                o = e.height,
                                u = e.width;
                            if (d.currX >= r && d.currX <= r + u && d.currY >= t && d.currY <= t + o) {
                                if (m(d.id === l), d.id !== l) return;
                                if (y) return;
                                return v(!0), void(n && n())
                            }
                            d.id === l && y && (v(!1), a && a())
                        }
                    }), [d, l]), o.a.createElement(t, Object.assign(Object.assign({}, c), {
                        ref: p
                    }))
                }
        },
        1947: function(e, t, n) {
            "use strict";
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                u = n(215),
                l = n(1714);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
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
            var s = function(e) {
                var t = e.name,
                    n = e.imgSrc,
                    r = c(Object(l.e)(), 3),
                    a = r[0],
                    f = r[2];
                if (!a) return null;
                var s = a.initX,
                    d = a.initY,
                    m = a.currX,
                    b = a.currY,
                    y = {
                        display: "block",
                        position: "fixed",
                        pointerEvents: "none",
                        top: d,
                        left: s,
                        transform: "translate(".concat(m - s, "px, ").concat(b - d, "px)")
                    };
                return o.a.createElement(u.a, {
                    className: i()("ly_drag_move", {
                        error: !f
                    }),
                    style: y
                }, t ? o.a.createElement("span", {
                    className: "drag_item"
                }, t) : o.a.createElement("img", {
                    src: n,
                    alt: ""
                }))
            };
            t.a = s
        },
        1959: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return I
            })), n.d(t, "a", (function() {
                return A
            }));
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                u = n(1692),
                l = n(1947),
                c = n(2259),
                f = n(45),
                s = n(139),
                d = n(1714),
                m = n(146),
                b = n(15);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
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
            var p = {
                upper: {
                    position: "absolute",
                    height: "50%",
                    left: 0,
                    right: 0,
                    top: 0
                },
                lower: {
                    position: "absolute",
                    height: "50%",
                    left: 0,
                    right: 0,
                    bottom: 0
                }
            };
            var g = function(e) {
                    var t = e.ItemRowCore,
                        n = e.isEditable,
                        a = e.index,
                        u = e.data,
                        l = e.languages,
                        c = e.placeholders,
                        v = e.isLast,
                        g = e.onDragStart,
                        h = e.onDrop,
                        O = e.onChange,
                        j = e.onDelete,
                        E = Object(s.a)().t,
                        w = y(Object(d.e)(), 1)[0],
                        S = y(Object(r.useState)(null), 2),
                        A = S[0],
                        x = S[1],
                        I = Object(b.e)().ui.view;
                    return Object(m.d)({
                        scrollContainer: document.documentElement,
                        disabled: !w || I !== b.d.SMALL
                    }), o.a.createElement(d.d, {
                        tag: "div",
                        className: i()("lw_tr", {
                            disabled: u.disabled || u.disableEditMode && n,
                            drop: "LOWER" === A,
                            drop_top: "UPPER" === A
                        }),
                        onDragDrop: function() {
                            A && (h({
                                type: A,
                                index: a
                            }), x(null))
                        },
                        onDragLeave: function() {
                            return x(null)
                        }
                    }, w && o.a.createElement(o.a.Fragment, null, o.a.createElement(d.d, {
                        tag: "div",
                        style: p.upper,
                        onDragEnter: function() {
                            return x("UPPER")
                        }
                    }), o.a.createElement(d.d, {
                        tag: "div",
                        style: p.lower,
                        onDragEnter: function() {
                            return x("LOWER")
                        }
                    })), o.a.createElement(d.c, {
                        tag: "div",
                        className: "lw_td move",
                        onDragStart: function() {
                            g({
                                name: u.name,
                                index: a
                            })
                        }
                    }, n && o.a.createElement("span", {
                        className: "drag_handle"
                    }, !f.isMobile && o.a.createElement("span", {
                        className: "cst_tooltip"
                    }, E("common.grabber.tooltip")))), o.a.createElement(t, {
                        data: u,
                        isEditable: n,
                        index: a,
                        languages: l,
                        placeholders: c,
                        isLast: v,
                        onChange: O,
                        onDelete: j
                    }))
                },
                h = n(2043);

            function O(e) {
                return function(e) {
                    if (Array.isArray(e)) return w(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || E(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || E(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                if (e) {
                    if ("string" == typeof e) return w(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? w(e, t) : void 0
                }
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var S = function(e, t, n, r) {
                return new(n || (n = Promise))((function(o, a) {
                    function i(e) {
                        try {
                            l(r.next(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function u(e) {
                        try {
                            l(r.throw(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(i, u)
                    }
                    l((r = r.apply(e, t || [])).next())
                }))
            };
            var A = function(e) {
                    var t = this,
                        n = e.data,
                        a = e.onChange,
                        f = e.onCheckDeletable,
                        s = e.isUsed,
                        d = void 0 === s ? !!n : s,
                        m = e.isUsable,
                        b = void 0 === m || m,
                        y = e.onChangeUsageStatus,
                        v = e.languages,
                        p = void 0 === v ? [] : v,
                        E = e.isEditable,
                        w = e.EmptyView,
                        A = e.ListHeader,
                        x = void 0 === A ? c.a : A,
                        I = e.ItemRow,
                        N = e.headers,
                        D = e.placeholders,
                        L = e.newItem,
                        _ = e.canAddItem,
                        C = void 0 === _ || _,
                        k = e.toggleLabel,
                        P = e.isToggleDisabled,
                        R = e.addLabel,
                        T = e.footer,
                        U = j(Object(r.useState)(null), 2),
                        M = U[0],
                        Y = U[1],
                        X = Object(r.useRef)(null),
                        $ = Object(r.useRef)(0),
                        B = j(Object(r.useState)([]), 2),
                        F = B[0],
                        K = B[1],
                        W = Object(r.useMemo)((function() {
                            return d && n ? n : F
                        }), [d, n]),
                        J = function(e) {
                            var t = Object(h.d)(e);
                            a(W.map((function(n) {
                                return Object(h.d)(n) === t ? e : n
                            })))
                        },
                        q = function(e) {
                            return S(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, null == f ? void 0 : f(e);
                                        case 2:
                                            if (t.sent) {
                                                t.next = 5;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 5:
                                            n = Object(h.d)(e), a(W.filter((function(e) {
                                                return Object(h.d)(e) !== n
                                            })));
                                        case 7:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        H = function(e) {
                            var t = e.name,
                                n = e.index;
                            X.current = n, Y({
                                name: t
                            })
                        },
                        V = function(e) {
                            var t = e.type,
                                n = e.index,
                                r = X.current,
                                o = n;
                            if (null !== r) {
                                "LOWER" === t && o++;
                                var i = O(W);
                                i.splice(o, 0, W[r]), o <= r && r++, i.splice(r, 1), a(i)
                            }
                        };
                    return o.a.createElement("section", {
                        className: "member_title_cover"
                    }, M && o.a.createElement(l.a, Object.assign({}, M)), E && o.a.createElement("div", {
                        className: "set_title"
                    }, o.a.createElement("h4", {
                        className: "caption"
                    }, k), o.a.createElement("span", {
                        className: "use_option"
                    }, o.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "toggleCustomData",
                        checked: d,
                        onChange: function() {
                            K(W), y(!d)
                        },
                        disabled: P
                    }), o.a.createElement("label", {
                        htmlFor: "toggleCustomData"
                    }, o.a.createElement(u.a, {
                        i18nKey: "mmbr.position.toggle.use.label"
                    })))), o.a.createElement("div", {
                        className: i()("lw_table tb_cols_multihead", E ? "modify" : "wrapped"),
                        style: {
                            display: d ? "block" : "none"
                        }
                    }, o.a.createElement(x, {
                        data: N,
                        isEditable: E
                    }), W.map((function(e, t) {
                        return o.a.createElement(g, {
                            ItemRowCore: I,
                            key: Object(h.d)(e),
                            isEditable: E,
                            index: t,
                            data: e,
                            languages: p,
                            placeholders: D,
                            onChange: J,
                            onDelete: q,
                            onDragStart: H,
                            onDrop: V,
                            isLast: W.length - 1 === t
                        })
                    })), E && C && o.a.createElement("div", {
                        className: "lw_tfoot"
                    }, o.a.createElement("button", {
                        type: "button",
                        className: "btn_add_row",
                        onClick: function() {
                            a(W.concat(Object.assign(Object.assign({}, L), {
                                key: "new-".concat(++$.current)
                            })))
                        }
                    }, R))), d && T && o.a.createElement("p", {
                        className: "lw_note"
                    }, T), !d && !E && w && o.a.createElement(w, {
                        onUse: function() {
                            return y(!0)
                        },
                        isUsable: b
                    }))
                },
                x = n(214),
                I = function(e) {
                    var t = e.title,
                        n = e.description,
                        r = e.linkMessage,
                        a = e.onUse,
                        i = e.isUsable,
                        u = void 0 === i || i;
                    return o.a.createElement(x.i, {
                        title: t,
                        desc: n,
                        linkLabel: u && r,
                        onClickLink: a
                    })
                };
            t.c = A
        },
        2043: function(e, t, n) {
            "use strict";
            n.d(t, "d", (function() {
                return f
            })), n.d(t, "b", (function() {
                return d
            })), n.d(t, "c", (function() {
                return m
            })), n.d(t, "f", (function() {
                return b
            })), n.d(t, "a", (function() {
                return y
            })), n.d(t, "e", (function() {
                return v
            }));
            var r = n(2044);

            function o(e) {
                return function(e) {
                    if (Array.isArray(e)) return l(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || u(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function a(e) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function i(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = u(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var r = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return r >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[r++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: o
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var a, i = !0,
                    l = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return i = e.done, e
                    },
                    e: function(e) {
                        l = !0, a = e
                    },
                    f: function() {
                        try {
                            i || null == n.return || n.return()
                        } finally {
                            if (l) throw a
                        }
                    }
                }
            }

            function u(e, t) {
                if (e) {
                    if ("string" == typeof e) return l(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                }
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var c = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(o, a) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function u(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, u)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                f = function(e) {
                    var t = e.id,
                        n = e.key;
                    return null != t ? t : n
                };

            function s(e, t) {
                return e.map((function(e) {
                    if (!e[t] && !e.i18nNames.some((function(e) {
                            return e[t]
                        }))) return e;
                    var n = Object.assign(Object.assign({}, e), {
                        i18nNames: e.i18nNames.map((function(e) {
                            var n = Object.assign({}, e);
                            return delete n[t], n
                        }))
                    });
                    return delete n[t], n
                }))
            }

            function d(e) {
                return s(e, "error")
            }

            function m(e) {
                return s(e, "modified")
            }

            function b(e) {
                return new Promise((function(t, n) {
                    var o = e.map((function(e) {
                            return e.name
                        })),
                        a = e.map((function(e) {
                            return e.i18nNames.map((function(e) {
                                return e.name
                            }))
                        }));
                    e.forEach((function(e, t) {
                        var i = e.id,
                            u = e.name,
                            l = e.i18nNames;
                        !e.modified && i || (u || n(new r.a({
                            type: "BLANK",
                            index: t
                        })), function(e, t) {
                            return o.some((function(n, r) {
                                return t !== r && e === n
                            }))
                        }(u, t) && n(new r.a({
                            type: "DUPLICATED",
                            index: t
                        }))), l.forEach((function(e) {
                            var o = e.name,
                                i = e.language,
                                u = e.modified;
                            o && u && (o.length > 100 && n(new r.a({
                                type: "SIZE",
                                index: t,
                                language: i
                            })), function(e, t) {
                                return a.some((function(n, r) {
                                    return t !== r && n.includes(e)
                                }))
                            }(o, t) && n(new r.a({
                                type: "DUPLICATED",
                                index: t,
                                language: i
                            })))
                        }))
                    })), t()
                }))
            }

            function y(e, t, n, r, u) {
                return c(this, void 0, void 0, regeneratorRuntime.mark((function l() {
                    var c, f, s, d, m, b;
                    return regeneratorRuntime.wrap((function(l) {
                        for (;;) switch (l.prev = l.next) {
                            case 0:
                                return c = e.reduce((function(e, t) {
                                    var n = t.id,
                                        r = t.modified,
                                        o = t.i18nNames;
                                    return n && (r || o.some((function(e) {
                                        return e.modified
                                    })) || (null == u ? void 0 : u(t))) && e.push(n), e
                                }), []), l.next = 3, Promise.all(c.map((function(e) {
                                    return n(e).then((function(t) {
                                        return {
                                            data: t,
                                            id: e
                                        }
                                    }))
                                })));
                            case 3:
                                f = l.sent, s = i(f), l.prev = 5, m = regeneratorRuntime.mark((function e() {
                                    var n, a, i, u, l, c, f;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (n = d.value, a = n.id, !((i = n.data) > 0)) {
                                                    e.next = 9;
                                                    break
                                                }
                                                if (u = t.find((function(e) {
                                                        return e.id === a
                                                    }))) {
                                                    e.next = 5;
                                                    break
                                                }
                                                return e.abrupt("return", {
                                                    v: void 0
                                                });
                                            case 5:
                                                return l = u.name, c = u.i18nNames, f = [l].concat(o(c.map((function(e) {
                                                    return e.name
                                                })).filter((function(e) {
                                                    return e
                                                })))).join("/"), e.next = 9, r(f, i);
                                            case 9:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })), s.s();
                            case 8:
                                if ((d = s.n()).done) {
                                    l.next = 15;
                                    break
                                }
                                return l.delegateYield(m(), "t0", 10);
                            case 10:
                                if ("object" !== a(b = l.t0)) {
                                    l.next = 13;
                                    break
                                }
                                return l.abrupt("return", b.v);
                            case 13:
                                l.next = 8;
                                break;
                            case 15:
                                l.next = 20;
                                break;
                            case 17:
                                l.prev = 17, l.t1 = l.catch(5), s.e(l.t1);
                            case 20:
                                return l.prev = 20, s.f(), l.finish(20);
                            case 23:
                            case "end":
                                return l.stop()
                        }
                    }), l, null, [
                        [5, 17, 20, 23]
                    ])
                })))
            }

            function v(e, t) {
                var n = e.index,
                    r = e.language,
                    a = e.message,
                    i = o(t);
                if (r) {
                    var u = i[n].i18nNames.findIndex((function(e) {
                        return e.language === r
                    }));
                    i[n].i18nNames[u].error = {
                        description: a
                    }
                } else i[n].error = {
                    description: a
                };
                return i
            }
        },
        2044: function(e, t, n) {
            "use strict";

            function r(e) {
                return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function o(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, a(r.key), r)
                }
            }

            function a(e) {
                var t = function(e, t) {
                    if ("object" != r(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var o = n.call(e, t || "default");
                        if ("object" != r(o)) return o;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == r(t) ? t : t + ""
            }

            function i(e, t) {
                if (t && ("object" == r(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function u(e) {
                var t = "function" == typeof Map ? new Map : void 0;
                return (u = function(e) {
                    if (null === e || ! function(e) {
                            try {
                                return -1 !== Function.toString.call(e).indexOf("[native code]")
                            } catch (t) {
                                return "function" == typeof e
                            }
                        }(e)) return e;
                    if ("function" != typeof e) throw new TypeError("Super expression must either be null or a function");
                    if (void 0 !== t) {
                        if (t.has(e)) return t.get(e);
                        t.set(e, n)
                    }

                    function n() {
                        return l(e, arguments, s(this).constructor)
                    }
                    return n.prototype = Object.create(e.prototype, {
                        constructor: {
                            value: n,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), f(n, e)
                })(e)
            }

            function l(e, t, n) {
                if (c()) return Reflect.construct.apply(null, arguments);
                var r = [null];
                r.push.apply(r, t);
                var o = new(e.bind.apply(e, r));
                return n && f(o, n.prototype), o
            }

            function c() {
                try {
                    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                } catch (e) {}
                return (c = function() {
                    return !!e
                })()
            }

            function f(e, t) {
                return (f = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function s(e) {
                return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            n.d(t, "a", (function() {
                return d
            }));
            var d = function(e) {
                ! function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), t && f(e, t)
                }(a, e);
                var t, n, r = (t = a, n = c(), function() {
                    var e, r = s(t);
                    if (n) {
                        var o = s(this).constructor;
                        e = Reflect.construct(r, arguments, o)
                    } else e = r.apply(this, arguments);
                    return i(this, e)
                });

                function a(e) {
                    var t;
                    return function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, a), (t = r.call(this)).type = e.type, t.index = e.index, t.language = e.language, t
                }
                return function(e, t, n) {
                    t && o(e.prototype, t), n && o(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    })
                }(a, [{
                    key: "setMessage",
                    value: function(e) {
                        this.message = e
                    }
                }]), a
            }(u(Error))
        },
        2096: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return m
            }));
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                u = n(1692);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (u.push(r.value), u.length !== t); l = !0);
                        } catch (e) {
                            c = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw o
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = function(e) {
                    var t = e.data,
                        n = t.value,
                        a = t.modified,
                        c = t.error,
                        f = e.onChange,
                        s = e.placeholder,
                        d = void 0 === s ? "" : s,
                        m = e.maxLength,
                        b = e.disabled,
                        y = void 0 !== b && b,
                        v = Object(r.useRef)(),
                        p = Object(r.useRef)(null),
                        g = l(Object(r.useState)(!1), 2),
                        h = g[0],
                        O = g[1],
                        j = l(Object(r.useState)(n), 2),
                        E = j[0],
                        w = j[1];
                    Object(r.useEffect)((function() {
                        a || (v.current = n)
                    }), [a]), Object(r.useEffect)((function() {
                        var e;
                        c && (null === (e = p.current) || void 0 === e || e.focus())
                    }), [c]);
                    return o.a.createElement("span", {
                        className: "value"
                    }, o.a.createElement("input", {
                        type: "text",
                        className: i()("lw_input", {
                            invalid: c,
                            valid: h
                        }),
                        placeholder: d,
                        value: E,
                        onChange: function(e) {
                            return w(e.currentTarget.value)
                        },
                        onBlur: function() {
                            var e = E.trim();
                            w(e);
                            var t = e !== v.current;
                            O(t), f({
                                value: e,
                                modified: t
                            })
                        },
                        disabled: y,
                        maxLength: m,
                        ref: p
                    }), E && !y && o.a.createElement("button", {
                        type: "button",
                        className: "btn_reset",
                        onClick: function() {
                            var e = "" !== v.current;
                            f({
                                value: "",
                                modified: e
                            }), O(e), w("")
                        }
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, o.a.createElement(u.a, {
                        i18nKey: "mmbr.position.clear.btn"
                    }))), o.a.createElement("span", {
                        className: "msg"
                    }, null == c ? void 0 : c.description))
                },
                s = function(e) {
                    var t = e.data,
                        n = e.title,
                        r = void 0 === n ? "" : n,
                        a = e.className,
                        u = void 0 === a ? "title" : a,
                        l = e.placeholder,
                        c = void 0 === l ? "" : l,
                        s = e.isEditable,
                        d = e.onChange,
                        m = e.maxLength,
                        b = e.disabled,
                        y = void 0 !== b && b,
                        v = e.render;
                    return o.a.createElement("div", {
                        className: i()("lw_td", u),
                        title: r
                    }, s ? o.a.createElement(f, {
                        data: t,
                        onChange: d,
                        placeholder: c,
                        maxLength: m,
                        disabled: y
                    }) : v ? v(t.value) : t.value)
                },
                d = n(28),
                m = function(e) {
                    var t = e.data,
                        n = e.isEditable,
                        r = e.languages,
                        a = e.onChange,
                        i = e.maxLength,
                        u = e.disabled,
                        l = void 0 !== u && u;
                    return o.a.createElement("div", {
                        className: "lw_td title_lang"
                    }, r.map((function(e) {
                        var r, u = t.find((function(t) {
                            return t.language === e
                        }));
                        return u ? n ? o.a.createElement("div", {
                            key: e,
                            className: "lang_field"
                        }, o.a.createElement("span", {
                            className: "lang"
                        }, d.g.fromLocale(e)), o.a.createElement(f, {
                            data: {
                                value: null !== (r = null == u ? void 0 : u.name) && void 0 !== r ? r : "",
                                modified: null == u ? void 0 : u.modified,
                                error: null == u ? void 0 : u.error
                            },
                            onChange: function(n) {
                                a(t.map((function(t) {
                                    if (t.language === e) {
                                        var r = Object.assign(Object.assign({}, n), {
                                            name: n.value
                                        });
                                        return Object.assign(Object.assign({}, t), r)
                                    }
                                    return t
                                })))
                            },
                            maxLength: i,
                            disabled: l
                        })) : (null == u ? void 0 : u.name) && o.a.createElement("div", {
                            key: e,
                            className: "lang_field"
                        }, o.a.createElement("span", {
                            className: "lang"
                        }, d.g.fromLocale(e)), o.a.createElement("span", {
                            className: "value"
                        }, u.name)) : null
                    })))
                }
        },
        2259: function(e, t, n) {
            "use strict";
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                u = n(139);
            t.a = function(e) {
                var t = e.data,
                    n = e.isEditable,
                    r = Object(u.a)().t;
                return o.a.createElement("div", {
                    className: "lw_tr thead"
                }, o.a.createElement("div", {
                    className: "lw_th move"
                }, o.a.createElement("i", {
                    className: "blind"
                }, "순서변경")), o.a.createElement("div", {
                    className: "lw_th idx"
                }, r("ple.lbl.order")), t.map((function(e) {
                    var t = e.key,
                        n = e.className,
                        r = e.name,
                        a = e.isBlind;
                    return o.a.createElement("div", {
                        key: null != t ? t : n,
                        className: i()("lw_th", n)
                    }, a ? o.a.createElement("i", {
                        className: "blind"
                    }, r) : r)
                })), n && o.a.createElement("div", {
                    className: "lw_th manage"
                }, r("ple.lbl.manage")))
            }
        }
    }
]);
//# sourceMappingURL=8.83a6a2f92608ec3d65c0.js.map