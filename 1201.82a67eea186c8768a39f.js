(window.webpackJsonp = window.webpackJsonp || []).push([
    [1201], {
        1702: function(e, n, t) {
            "use strict";
            t.d(n, "a", (function() {
                return p
            }));
            var a = t(0),
                r = t(7),
                o = t.n(r);

            function c(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return i(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? i(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, n, t) {
                var a = null;
                return "object" !== l(n) || null === n || Object.entries(n).forEach((function(r) {
                    var o = c(r, 2),
                        i = o[0],
                        m = o[1];
                    t(e[i], m) || (a = null != a ? a : {}, "object" === l(e[i]) && "object" === l(m) ? a[i] = u(e[i], n[i], t) : a[i] = m)
                })), a
            }

            function m(e) {
                return (m = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return f(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? f(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var d = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    t = Object(a.useState)(e),
                    r = s(t, 2),
                    c = r[0],
                    i = r[1],
                    l = Object(a.useState)(d),
                    f = s(l, 2),
                    p = f[0],
                    g = f[1];
                Object(a.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== m(e) || "object" !== m(c) ? e === c ? void g(d) : void g({
                            added: e,
                            removed: c
                        }) : void g({
                            added: u(c, e, n),
                            removed: u(e, c, n)
                        });
                        i(e)
                    }
                }), [e]);
                var b = function() {
                    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(n), g(d)
                };
                return [p, b, c]
            }
        },
        1714: function(e, n, t) {
            "use strict";
            t.d(n, "a", (function() {
                return p
            })), t.d(n, "c", (function() {
                return v
            })), t.d(n, "d", (function() {
                return _
            })), t.d(n, "b", (function() {
                return u
            })), t.d(n, "e", (function() {
                return m
            }));
            var a = t(0),
                r = t.n(a),
                o = t(7);

            function c(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return i(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? i(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var l = Object(a.createContext)([null, o.noop, !0, o.noop]),
                u = function(e) {
                    var n = e.renderer,
                        t = e.children,
                        o = c(Object(a.useState)(null), 2),
                        i = o[0],
                        u = o[1],
                        m = c(Object(a.useState)(!0), 2),
                        s = m[0],
                        f = m[1],
                        d = Object(a.useRef)(!1);
                    return Object(a.useEffect)((function() {
                        var e = function(e) {
                                d.current && e.cancelable && e.preventDefault()
                            },
                            n = document.body;
                        return n.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                n.removeEventListener("touchmove", e)
                            }
                    }), []), Object(a.useEffect)((function() {
                        d.current = !!i
                    }), [!!i]), Object(a.useEffect)((function() {
                        if (i) {
                            var e = function(e) {
                                    var n, t = (null === (n = e.touches) || void 0 === n ? void 0 : n[0]) || e,
                                        a = t.clientX,
                                        r = t.clientY;
                                    u((function(e) {
                                        return e ? Object.assign(Object.assign({}, e), {
                                            currX: a,
                                            currY: r
                                        }) : null
                                    }))
                                },
                                n = function() {
                                    setTimeout((function() {
                                        return u(null)
                                    }), 0)
                                },
                                t = document.body;
                            return t.classList.add("unselectable"), t.addEventListener("mousemove", e), t.addEventListener("touchmove", e), t.addEventListener("mouseup", n), t.addEventListener("touchend", n),
                                function() {
                                    t.classList.remove("unselectable"), t.removeEventListener("mousemove", e), t.removeEventListener("touchmove", e), t.removeEventListener("mouseup", n), t.removeEventListener("touchend", n)
                                }
                        }
                    }), [!!i]), r.a.createElement(l.Provider, {
                        value: [i, u, s, f]
                    }, n ? n(i) : t)
                };

            function m() {
                return Object(a.useContext)(l)
            }

            function s(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return f(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? f(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var d = function(e, n) {
                    var t = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && n.indexOf(a) < 0 && (t[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) n.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (t[a[r]] = e[a[r]])
                    }
                    return t
                },
                p = function(e) {
                    var n = e.tag,
                        t = e.onDragStart,
                        o = e.onDragEnter,
                        c = e.onDragLeave,
                        i = e.onDragDrop,
                        l = e.id,
                        u = void 0 === l ? "" : l,
                        f = d(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        p = s(m(), 2),
                        g = p[0],
                        b = p[1],
                        y = function(e) {
                            var n;
                            null == t || t(e);
                            var a = (null === (n = e.touches) || void 0 === n ? void 0 : n[0]) || e,
                                r = a.clientX,
                                o = a.clientY;
                            b({
                                id: u,
                                initX: r,
                                initY: o,
                                currX: r,
                                currY: o
                            })
                        },
                        v = s(Object(a.useState)(!1), 2),
                        h = v[0],
                        E = v[1],
                        N = Object(a.useRef)(null);
                    return Object(a.useEffect)((function() {
                        if (N.current) {
                            if (!g) {
                                if (!h) return;
                                return E(!1), void(i && i())
                            }
                            if (g.id === u) {
                                var e = N.current.getBoundingClientRect(),
                                    n = e.top,
                                    t = e.left,
                                    a = e.height,
                                    r = e.width;
                                if (g.currX >= t && g.currX <= t + r && g.currY >= n && g.currY <= n + a) {
                                    if (h) return;
                                    return E(!0), void(o && o())
                                }
                                h && (E(!1), c && c())
                            }
                        }
                    }), [g, u]), r.a.createElement(n, Object.assign(Object.assign({}, f), {
                        onMouseDown: y,
                        onTouchStart: y,
                        draggable: !1,
                        ref: N
                    }))
                };

            function g(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return b(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? b(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var y = function(e, n) {
                    var t = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && n.indexOf(a) < 0 && (t[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) n.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (t[a[r]] = e[a[r]])
                    }
                    return t
                },
                v = function(e) {
                    var n = e.tag,
                        t = e.id,
                        a = void 0 === t ? "" : t,
                        o = e.onDragStart,
                        c = y(e, ["tag", "id", "onDragStart"]),
                        i = g(m(), 2)[1],
                        l = function(e) {
                            var n;
                            null == o || o(e);
                            var t = (null === (n = e.touches) || void 0 === n ? void 0 : n[0]) || e,
                                r = t.clientX,
                                c = t.clientY;
                            i({
                                id: a,
                                initX: r,
                                initY: c,
                                currX: r,
                                currY: c
                            })
                        };
                    return r.a.createElement(n, Object.assign(Object.assign({}, c), {
                        onMouseDown: l,
                        onTouchStart: l,
                        draggable: !1
                    }))
                };

            function h(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return E(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? E(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var N = function(e, n) {
                    var t = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && n.indexOf(a) < 0 && (t[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) n.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (t[a[r]] = e[a[r]])
                    }
                    return t
                },
                _ = function(e) {
                    var n = e.tag,
                        t = e.onDragEnter,
                        o = e.onDragLeave,
                        c = e.onDragDrop,
                        i = e.id,
                        l = void 0 === i ? "" : i,
                        u = N(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        s = h(m(), 4),
                        f = s[0],
                        d = s[3],
                        p = h(Object(a.useState)(!1), 2),
                        g = p[0],
                        b = p[1],
                        y = Object(a.useRef)(null);
                    return Object(a.useEffect)((function() {
                        if (y.current) {
                            if (!f) {
                                if (!g) return;
                                return b(!1), void(c && c())
                            }
                            var e = y.current.getBoundingClientRect(),
                                n = e.top,
                                a = e.left,
                                r = e.height,
                                i = e.width;
                            if (f.currX >= a && f.currX <= a + i && f.currY >= n && f.currY <= n + r) {
                                if (d(f.id === l), f.id !== l) return;
                                if (g) return;
                                return b(!0), void(t && t())
                            }
                            f.id === l && g && (b(!1), o && o())
                        }
                    }), [f, l]), r.a.createElement(n, Object.assign(Object.assign({}, u), {
                        ref: y
                    }))
                }
        },
        1774: function(e, n, t) {
            "use strict";
            t.d(n, "a", (function() {
                return u
            }));
            var a = t(0),
                r = t.n(a),
                o = t(12),
                c = t.n(o),
                i = ["options", "value", "onChange", "getLabel"];

            function l() {
                return (l = Object.assign ? Object.assign.bind() : function(e) {
                    for (var n = 1; n < arguments.length; n++) {
                        var t = arguments[n];
                        for (var a in t)({}).hasOwnProperty.call(t, a) && (e[a] = t[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function u(e) {
                var n = e.options,
                    t = e.value,
                    a = e.onChange,
                    o = e.getLabel,
                    c = function(e, n) {
                        if (null == e) return {};
                        var t, a, r = function(e, n) {
                            if (null == e) return {};
                            var t = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== n.indexOf(a)) continue;
                                    t[a] = e[a]
                                } return t
                        }(e, n);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < o.length; a++) t = o[a], -1 === n.indexOf(t) && {}.propertyIsEnumerable.call(e, t) && (r[t] = e[t])
                        }
                        return r
                    }(e, i);
                return r.a.createElement("select", l({}, c, {
                    value: o ? o(t) : t,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        a(n[t.selectedIndex])
                    }
                }), n.map((function(e) {
                    return r.a.createElement("option", {
                        key: e
                    }, o ? o(e) : e)
                })))
            }
            u.propTypes = {
                options: c.a.arrayOf(c.a.string).isRequired,
                value: c.a.string.isRequired,
                onChange: c.a.func,
                getLabel: c.a.func
            };
            t(1932)
        },
        1975: function(e, n, t) {
            "use strict";
            t.d(n, "c", (function() {
                return o
            })), t.d(n, "d", (function() {
                return c
            })), t.d(n, "a", (function() {
                return i
            })), t.d(n, "b", (function() {
                return l
            }));
            var a = t(28),
                r = t(6);

            function o(e, n) {
                var t = [];
                switch (e) {
                    case "kr":
                        t = ["ko_KR", "en_US", "ja_JP", "zh_CN", "zh_TW"];
                        break;
                    default:
                        t = ["ja_JP", "en_US", "ko_KR", "zh_CN", "zh_TW"]
                }
                return n.isEdu && (t = t.concat("mn_MN")), t
            }

            function c(e) {
                if (r.g) return !1;
                var n = e.replace(/\s/g, "").toLowerCase();
                return a.b.includes(n)
            }

            function i(e) {
                var n = e.basicInfoDTO,
                    t = e.languageTimeZoneDTO,
                    a = e.notificationDTO,
                    r = e.multiLanguageDTO,
                    o = {};
                return n.i18nCompanyNames.forEach((function(e) {
                    var n = e.language,
                        t = e.name;
                    o[n] = t
                })), {
                    isDomainChangable: n.enableDomainChange,
                    isDomainUsed: n.domain,
                    domainName: n.domainName,
                    companyName: n.companyName,
                    companyNamesI18n: o,
                    phoneNumber: n.phoneNumber,
                    primaryLanguage: t.language,
                    primaryTimezone: t.timeZone,
                    notificationIsAllowed: a.enabledToNotify,
                    notificationRange: a.availableOnlyManager ? "ADMIN" : "ALL",
                    multiLanguageLanguages: r.languages,
                    useI18nLanguages: r.useI18nLanguages
                }
            }

            function l(e) {
                var n = Object.keys(e.companyNamesI18n).map((function(n) {
                    return {
                        language: n,
                        name: e.companyNamesI18n[n]
                    }
                }));
                return {
                    basicInfoDTO: {
                        companyName: e.companyName,
                        domain: e.isDomainUsed,
                        domainName: e.domainName,
                        enableDomainChange: e.isDomainChangable,
                        i18nCompanyNames: n,
                        phoneNumber: e.phoneNumber
                    },
                    languageTimeZoneDTO: {
                        language: e.primaryLanguage,
                        timeZone: e.primaryTimezone
                    },
                    multiLanguageDTO: {
                        useI18nLanguages: e.useI18nLanguages,
                        languages: e.multiLanguageLanguages
                    },
                    notificationDTO: {
                        availableOnlyManager: "ADMIN" === e.notificationRange,
                        enabledToNotify: e.notificationIsAllowed
                    }
                }
            }
        },
        2117: function(e, n, t) {
            var a = t(1968),
                r = t(1763);
            e.exports = function(e, n, t) {
                var o = !0,
                    c = !0;
                if ("function" != typeof e) throw new TypeError("Expected a function");
                return r(t) && (o = "leading" in t ? !!t.leading : o, c = "trailing" in t ? !!t.trailing : c), a(e, n, {
                    leading: o,
                    maxWait: n,
                    trailing: c
                })
            }
        },
        2355: function(e, n, t) {},
        2591: function(e, n, t) {
            "use strict";
            t.r(n);
            var a = t(0),
                r = t.n(a),
                o = t(214),
                c = t(139),
                i = t(46),
                l = t(28),
                u = t(44),
                m = t(1702),
                s = t(1714),
                f = t(15),
                d = t(1693),
                p = t(216),
                g = t(1697),
                b = t(1698),
                y = t(21),
                v = t.n(y),
                h = t(37);

            function E(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return N(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? N(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var _ = function(e) {
                    var n = e.initialOpened,
                        t = e.children,
                        o = Object(c.a)().t,
                        i = E(Object(a.useState)(n), 2),
                        l = i[0],
                        u = i[1];
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "toggle_advanced_setting"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: v()("ico_more", {
                            on: !l
                        }),
                        onClick: Object(h.a)((function() {
                            return u(!l)
                        }))
                    }, o("companyinfo.btn.advanced"))), l && r.a.createElement("div", {
                        className: "advanced_setting"
                    }, t))
                },
                O = t(31),
                w = t(120),
                j = t(1735),
                C = t(1975),
                S = function(e) {
                    var n = e.value,
                        t = e.placeholder,
                        a = e.onChange,
                        o = e.invalid,
                        i = Object(c.a)().t;
                    return r.a.createElement("span", {
                        className: "tf_cover"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: v()("lw_input", {
                            invalid: o
                        }),
                        placeholder: t,
                        value: n,
                        onChange: a
                    }), o && r.a.createElement("span", {
                        className: "msg"
                    }, "- ", i("companyinfo.companyname.ertxt")))
                },
                A = t(1692),
                I = t(34),
                x = t(215),
                D = t(1694),
                L = t(6),
                k = t(10);

            function T(e) {
                var n = e.response.data,
                    t = n.code,
                    a = n.message;
                return "INVALID_DOMAIN" === t ? k.a.t("companyinfo.changegroupname.ertxt.rule") : "ALREADY_EXIST_DOMAIN" === t ? k.a.t("companyinfo.changegroupname.ertxt.overlap") : "PROHIBIT_WORD" === t ? k.a.t("companyinfo.changegroupname.ertxt.ngword", {
                    word: a
                }) : "BLACK_DOMAIN" === t ? k.a.t("companyinfo.changegroupname.ertxt.overlap") : k.a.t("org.alert.error.unknown.tit")
            }

            function R(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return M(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? M(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var P, U = function(e, n, t, a) {
                    return new(t || (t = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var n;
                            e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
                                e(n)
                            }))).then(c, i)
                        }
                        l((a = a.apply(e, n || [])).next())
                    }))
                },
                G = L.a.STORAGE_URL;
            ! function(e) {
                e[e.CHANGE_GROUP_NAME = 0] = "CHANGE_GROUP_NAME", e[e.CHECK_ID_DUPLICATION = 1] = "CHECK_ID_DUPLICATION"
            }(P || (P = {}));
            var F = "UNIQUE_GROUP_NAME",
                H = "NEED_CHECK",
                z = "IN_CHECK",
                K = "DUPLICATED",
                X = function(e) {
                    var n = e.onClose,
                        t = e.onStartCheckIdDuplication,
                        o = e.onChangeGroupName,
                        l = e.prevGroupName,
                        m = e.nextGroupName,
                        s = Object(c.a)().t,
                        d = Object(f.e)().data.isMultiDomain,
                        p = Object(a.useRef)(),
                        g = Object(a.useRef)(0);
                    Object(a.useEffect)((function() {
                        return b(),
                            function() {
                                return clearInterval(p.current)
                            }
                    }), []);
                    var b = function() {
                            return U(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, t, a, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, i.h.getIdDuplciationInfo();
                                        case 2:
                                            if (n = e.sent, t = n.data, a = t.excelFileKey, r = t.isDuplicate, !t.isInProgress) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.abrupt("return", !1);
                                        case 6:
                                            if (clearInterval(p.current), !r) {
                                                e.next = 11;
                                                break
                                            }
                                            return $(K), q(a), e.abrupt("return", !1);
                                        case 11:
                                            return e.abrupt("return", !0);
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        y = R(Object(a.useState)(m || ""), 2),
                        h = y[0],
                        E = y[1],
                        N = R(Object(a.useState)(""), 2),
                        _ = N[0],
                        O = N[1],
                        w = R(Object(a.useState)(m ? P.CHECK_ID_DUPLICATION : P.CHANGE_GROUP_NAME), 2),
                        j = w[0],
                        C = w[1],
                        S = R(Object(a.useState)(j), 2),
                        k = S[0],
                        M = S[1],
                        X = R(Object(a.useState)(m ? z : F), 2),
                        Y = X[0],
                        $ = X[1],
                        B = R(Object(a.useState)(), 2),
                        W = B[0],
                        q = B[1],
                        J = function(e) {
                            var n = e.currentTarget;
                            O(""), E(n.value)
                        },
                        Z = function(e) {
                            return function() {
                                return j === e ? C(null) : e <= k ? C(e) : void Object(u.c)({
                                    title: s("domain.layer.msg.completeformerstep"),
                                    onConfirm: u.c.close
                                })
                            }
                        },
                        Q = function() {
                            return U(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t = function() {
                                                return i.h.checkDomainOccupied(h)
                                            }, n = function() {
                                                return h.trim() ? /^([0-9a-z-]){2,22}$/.test(h) ? i.h.checkDomainValidation(h).catch((function(e) {
                                                    return O(T(e)), Promise.reject()
                                                })) : (O(s("companyinfo.changegroupname.ertxt.rule")), Promise.reject()) : (O(s("org.restoreorgdata.step2.grp.groupname.plhd")), Promise.reject())
                                            }, e.prev = 2, e.next = 5, n();
                                        case 5:
                                            if (!d) {
                                                e.next = 14;
                                                break
                                            }
                                            return e.next = 8, t();
                                        case 8:
                                            e.sent.data && $(H), C(P.CHECK_ID_DUPLICATION), M(P.CHECK_ID_DUPLICATION), e.next = 15;
                                            break;
                                        case 14:
                                            V();
                                        case 15:
                                            e.next = 20;
                                            break;
                                        case 17:
                                            e.prev = 17, e.t0 = e.catch(2), (null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.message) && O(null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.message);
                                        case 20:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [2, 17]
                                ])
                            })))
                        };

                    function V() {
                        return U(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, i.h.changeDomain(h).catch(Object(I.b)({
                                            BAD_REQUEST: s("domain.domainswitch.simultaneaction")
                                        }));
                                    case 2:
                                        o();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                    var ee = function() {
                        return U(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        a = function() {
                                            return U(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, b();
                                                        case 2:
                                                            e.sent && o();
                                                        case 4:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })))
                                        }, n = function() {
                                            return U(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return $(z), e.next = 3, i.h.checkIdDuplication(h);
                                                        case 3:
                                                            p.current = window.setInterval((function() {
                                                                g.current < 80 && (g.current += 1, a())
                                                            }), 15e3);
                                                        case 4:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })))
                                        };
                                        try {
                                            t(h), n()
                                        } catch (e) {
                                            Object(u.c)({
                                                title: s("default.error.msg2"),
                                                onConfirm: u.c.close
                                            })
                                        }
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };
                    return r.a.createElement(D.a, null, r.a.createElement(x.a, {
                        className: "ly_common ly_page ly_add_domain ly_page"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, s("companyinfo.changegroupname.btn.start")), r.a.createElement("div", {
                        className: "scroller"
                    }, d ? r.a.createElement("ol", {
                        className: "lw_step_box"
                    }, r.a.createElement("li", {
                        className: v()("item", {
                            fold: j !== P.CHANGE_GROUP_NAME,
                            disactive: k < P.CHANGE_GROUP_NAME
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, s("companyinfo.changegroupname.header.step1.tit")), k > P.CHANGE_GROUP_NAME && r.a.createElement("span", {
                        className: "selected_option"
                    }, s("mmbr.selectorg.btn.complete")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Z(P.CHANGE_GROUP_NAME)
                    }, r.a.createElement("i", null, s("common.opn.open"))), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "domain_change"
                    }, r.a.createElement("div", {
                        className: "asis_domain"
                    }, "".concat(s("companyinfo.changegroupname.lbl.now"), " "), " ", r.a.createElement("em", {
                        className: "domain_name"
                    }, "ID@", l)), r.a.createElement("div", {
                        className: "tobe_domain"
                    }, r.a.createElement("span", null, s("companyinfo.changegroupname.lbl.after")), r.a.createElement("em", {
                        className: "domain_name"
                    }, "ID@"), r.a.createElement("span", {
                        className: "tf_cover"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: v()("lw_input", {
                            invalid: _
                        }),
                        placeholder: s("companyinfo.changegroupname.header.step1.plhd"),
                        value: h,
                        onChange: J,
                        disabled: k !== P.CHANGE_GROUP_NAME
                    }), r.a.createElement("span", {
                        className: "msg"
                    }, _))), r.a.createElement("strong", {
                        className: "note_title"
                    }, s("companyinfo.changegroupname.warning.tit")), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement(A.a, {
                        i18nKey: "companyinfo.changegroupname.warning1",
                        components: [r.a.createElement("span", {
                            key: "0",
                            className: "point"
                        }), r.a.createElement("span", {
                            key: "1",
                            className: "point"
                        })]
                    })), r.a.createElement("li", null, s("companyinfo.changegroupname.warning2")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning3")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning4")), !L.e && r.a.createElement("li", null, s("companyinfo.changegroupname.warning5"), " ", s("companyinfo.changegroupname.warning6")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning7")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning8"))), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: Q,
                        disabled: !!_ || k !== P.CHANGE_GROUP_NAME
                    }, s(d ? "common.next" : "companyinfo.changegroupname.btn.start")))))), r.a.createElement("li", {
                        className: v()("item", {
                            fold: j !== P.CHECK_ID_DUPLICATION,
                            disactive: k < P.CHECK_ID_DUPLICATION
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, s("companyinfo.changegroupname.header.step3.tit")), r.a.createElement("span", {
                        className: "selected_option"
                    }), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Z(P.CHECK_ID_DUPLICATION)
                    }, r.a.createElement("i", null, s("common.opn.fold"))), Y === F ? r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, s("companyinfo.changegroupname.desc.idchecknotneeded")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: V
                    }, s("companyinfo.changegroupname.btn.start"))))) : Y === H ? r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, s("companyinfo.changegroupname.desc.idcheckneeded1")), r.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: s("companyinfo.changegroupname.desc.idcheckneeded2")
                        }
                    }), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: ee
                    }, s("common.next"))))) : Y === z ? r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, s("companyinfo.changegroupname.alert.waiting.desc")), r.a.createElement("p", {
                        className: "desc"
                    }, s("companyinfo.changegroupname.desc.idcheckpending2")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("span", {
                        className: "loading"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, s("form.alert.error.loading")))))) : r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, s("companyinfo.changegroupname.result.desc.overlap1")), r.a.createElement("p", {
                        className: "desc"
                    }, s("companyinfo.changegroupname.result.desc.overlap2")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            W && window.open("".concat(G).concat(W))
                        }
                    }, s("companyinfo.changegroupname.btn.resultfiledownload")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: ee
                    }, s("domain.addalias.btn.recheck"))))))) : r.a.createElement("div", {
                        className: "domain_change"
                    }, r.a.createElement("div", {
                        className: "asis_domain"
                    }, "".concat(s("companyinfo.changegroupname.lbl.now"), " "), r.a.createElement("em", {
                        className: "domain_name"
                    }, "ID@", l)), r.a.createElement("div", {
                        className: "tobe_domain"
                    }, r.a.createElement("span", null, s("companyinfo.changegroupname.lbl.after")), r.a.createElement("em", {
                        className: "domain_name"
                    }, "ID@"), r.a.createElement("span", {
                        className: "tf_cover"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: v()("lw_input", {
                            invalid: _
                        }),
                        placeholder: s("companyinfo.changegroupname.header.step1.plhd"),
                        value: h,
                        onChange: J,
                        onKeyDown: function(e) {
                            13 === e.keyCode && Q()
                        }
                    }), r.a.createElement("span", {
                        className: "msg"
                    }, _))), r.a.createElement("strong", {
                        className: "note_title"
                    }, s("companyinfo.changegroupname.warning.tit")), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement(A.a, {
                        i18nKey: "companyinfo.changegroupname.warning1",
                        components: [r.a.createElement("span", {
                            key: "0",
                            className: "point"
                        }), r.a.createElement("span", {
                            key: "1",
                            className: "point"
                        })]
                    })), r.a.createElement("li", null, s("companyinfo.changegroupname.warning2")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning3")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning4")), !L.e && r.a.createElement("li", null, s("companyinfo.changegroupname.warning5"), " ", s("companyinfo.changegroupname.warning6")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning7")), r.a.createElement("li", null, s("companyinfo.changegroupname.warning8"))), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: Q,
                        disabled: !h
                    }, s("companyinfo.changegroupname.btn.start"))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: n
                    }, s("common.close"))))
                };

            function Y(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return $(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? $(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var B = function(e, n, t, a) {
                    return new(t || (t = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var n;
                            e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
                                e(n)
                            }))).then(c, i)
                        }
                        l((a = a.apply(e, n || [])).next())
                    }))
                },
                W = function(e) {
                    var n = e.isDomainChangable,
                        t = e.isDomainUsed,
                        o = e.domainName,
                        m = e.companyName,
                        s = e.companyNamesI18n,
                        d = e.phoneNumber,
                        p = e.onChangeCompanyName,
                        g = e.onChangeCompanyNamesI18n,
                        b = e.onChangePhoneNumber,
                        y = Object(c.a)().t,
                        v = Object(O.h)(),
                        h = Y(Object(j.a)("modal/:nextGroupName"), 2),
                        E = h[0],
                        N = h[1],
                        _ = Object(f.e)().data,
                        A = _.domain,
                        I = _.domainId,
                        x = _.onFunctionCodes,
                        D = Object(a.useMemo)((function() {
                            return n && x.includes(w.a.DOMAIN_GROUP_NAME_CHANGABLE)
                        }), [n, x]),
                        L = function(e) {
                            return function(n) {
                                var t = n.currentTarget;
                                g(e, t.value.slice(0, 40))
                            }
                        };
                    return r.a.createElement(r.a.Fragment, null, E.value.startsWith("modal") && r.a.createElement(X, {
                        onClose: function() {
                            return N("")
                        },
                        onChangeGroupName: function() {
                            Object(u.c)({
                                title: y("companyinfo.changegroupname.alert.waiting.tit"),
                                description: y("companyinfo.changegroupname.alert.waiting.desc"),
                                onConfirm: function() {
                                    N(""), u.c.close()
                                }
                            })
                        },
                        onStartCheckIdDuplication: function(e) {
                            return N("modal/".concat(e))
                        },
                        prevGroupName: o,
                        nextGroupName: E.params.nextGroupName
                    }), r.a.createElement("h4", {
                        className: "sub_title"
                    }, y("companyinfo.header.basicinfo")), r.a.createElement("div", {
                        className: "lw_table info_basic"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, y(t ? "companyinfo.lbl.domain" : "companyinfo.lbl.groupname")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "domain_name"
                    }, o), D && r.a.createElement("button", {
                        type: "button",
                        className: "btn_modify",
                        onClick: function() {
                            return B(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, i.h.checkDomainChangeAvailability(A, t);
                                        case 2:
                                            t ? v.push("/general/domain") : N("modal");
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, y("companyinfo.btn.change")))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, y("companyinfo.lbl.domainid")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "domain_name"
                    }, I))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, y("companyinfo.lbl.companyname")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(S, {
                        value: m,
                        onChange: function(e) {
                            var n = e.currentTarget;
                            p(n.value.slice(0, 40))
                        },
                        invalid: Object(C.d)(m)
                    }), null == s ? void 0 : s.map((function(e) {
                        var n = e.language,
                            t = e.name;
                        return r.a.createElement(S, {
                            key: n,
                            value: t,
                            onChange: L(n),
                            placeholder: l.g.fromLocale(n),
                            invalid: Object(C.d)(t)
                        })
                    })))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, y("companyinfo.lbl.phone")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "tf_cover"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: y("companyinfo.lbl.phone"),
                        value: d,
                        onChange: function(e) {
                            var n = e.currentTarget;
                            return b(n.value.replace(/[^0-9 \- * # + P T]/g, "").slice(0, 30))
                        }
                    }))))))
                };

            function q(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return J(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? J(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var Z = function(e) {
                    var n = e.language,
                        t = q(Object(s.e)(), 1)[0];
                    if (!t) return null;
                    var a = t.initX,
                        o = t.initY,
                        c = t.currX,
                        i = t.currY,
                        u = {
                            display: "block",
                            position: "fixed",
                            pointerEvents: "none",
                            top: o,
                            left: a,
                            transform: "translate(".concat(c - a - 70, "px, ").concat(i - o - 14, "px)")
                        };
                    return r.a.createElement("div", {
                        className: "ly_move",
                        style: u
                    }, r.a.createElement("div", {
                        className: "lang_item",
                        style: {
                            cursor: "none"
                        }
                    }, r.a.createElement("span", {
                        className: "lang_name"
                    }, l.i.fromLocale(n)), r.a.createElement("button", {
                        type: "button",
                        className: "ico_remove",
                        style: {
                            display: "none"
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, k.a.t("companyinfo.blind.excludelang")))))
                },
                Q = t(84);
            t(2355);

            function V(e) {
                return (V = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ee(e, n, t) {
                return (n = function(e) {
                    var n = function(e, n) {
                        if ("object" != V(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var a = t.call(e, n || "default");
                            if ("object" != V(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == V(n) ? n : n + ""
                }(n)) in e ? Object.defineProperty(e, n, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = t, e
            }

            function ne(e) {
                return function(e) {
                    if (Array.isArray(e)) return re(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ae(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function te(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || ae(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ae(e, n) {
                if (e) {
                    if ("string" == typeof e) return re(e, n);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? re(e, n) : void 0
                }
            }

            function re(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var oe, ce = L.a.GUIDE_DOCS_URL;
            ! function(e) {
                e[e.LEFT = 0] = "LEFT", e[e.RIGHT = 1] = "RIGHT"
            }(oe || (oe = {}));
            var ie = function(e) {
                    var n = e.languages,
                        t = e.onChangeLanguages,
                        i = e.inUse,
                        u = e.onChangeInUse,
                        m = e.onDragLanguage,
                        d = Object(c.a)().t,
                        p = Object(f.e)(),
                        g = p.data,
                        b = g.region,
                        y = g.verticalCode,
                        h = p.ui.view,
                        E = te(Object(a.useState)(!1), 2),
                        N = E[0],
                        _ = E[1],
                        O = te(Object(a.useState)([]), 2),
                        w = O[0],
                        j = O[1],
                        S = function(e) {
                            return function() {
                                var n = w.includes(e) ? w.filter((function(n) {
                                    return n !== e
                                })) : w.concat(e);
                                j(n)
                            }
                        },
                        A = function(e) {
                            return function() {
                                var a = n.filter((function(n) {
                                    return n !== e
                                }));
                                t(a)
                            }
                        },
                        I = te(Object(s.e)(), 1)[0],
                        D = te(Object(a.useState)(!1), 2),
                        L = D[0],
                        k = D[1],
                        T = te(Object(a.useState)(null), 2),
                        R = T[0],
                        M = T[1],
                        P = Object(a.useRef)(null);
                    Object(a.useEffect)((function() {
                        if (I) return document.body.classList.add("grabbing_cursor"),
                            function() {
                                document.body.classList.remove("grabbing_cursor")
                            };
                        h === f.d.SMALL && R && F(null == R ? void 0 : R.index), P.current = null, k(!1)
                    }), [!!I]);
                    var U = function(e, n) {
                            return function() {
                                k(!0), m(n), P.current = e
                            }
                        },
                        G = function(e) {
                            return function() {
                                h !== f.d.SMALL && F(e)
                            }
                        },
                        F = function(e) {
                            if (R) {
                                var a = P.current;
                                if (null !== a) {
                                    R.dropType === oe.RIGHT && e++;
                                    var r = ne(n);
                                    r.splice(e, 0, n[a]), e <= a && a++, r.splice(a, 1), t(r)
                                }
                            }
                        },
                        H = function(e, n) {
                            return function() {
                                M((function(t) {
                                    return Object.assign(Object.assign({}, t), {
                                        index: e,
                                        dropType: n
                                    })
                                }))
                            }
                        },
                        z = Object(a.useMemo)((function() {
                            return h === f.d.SMALL ? {
                                left: {
                                    height: "50%",
                                    top: 0,
                                    left: 0,
                                    right: 0
                                },
                                right: {
                                    height: "50%",
                                    bottom: 0,
                                    left: 0,
                                    right: 0
                                }
                            } : {
                                left: {
                                    width: "50%",
                                    left: 0,
                                    top: 0,
                                    bottom: 0
                                },
                                right: {
                                    width: "50%",
                                    right: 0,
                                    top: 0,
                                    bottom: 0
                                }
                            }
                        }), [h]),
                        K = Object(a.useMemo)((function() {
                            var e = function(e) {
                                return Object.assign({
                                    position: "absolute",
                                    zIndex: I ? 10 : 0
                                }, e)
                            };
                            return {
                                leftDrop: e(z.left),
                                rightDrop: e(z.right)
                            }
                        }), [z]);
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                        className: "sub_title"
                    }, d("companyinfo.header.multilanguage")), r.a.createElement("div", {
                        className: "lw_table info_basic"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, d("companyinfo.lbl.i18nuse"), r.a.createElement(o.c, null, r.a.createElement(o.c.Message, null, d("companyinfo.multilang.tooltip")), r.a.createElement(Q.a, {
                        href: "".concat(ce, "/adm-setci-lantt")
                    }, d("common.view.guide")))), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "inUse",
                        id: "useMultiLanguage",
                        onChange: function() {
                            return u(!0)
                        },
                        checked: i
                    }), r.a.createElement("label", {
                        htmlFor: "useMultiLanguage"
                    }, d("common.use"))), r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "inUse",
                        id: "notUseMultiLanguage",
                        onChange: function() {
                            return u(!1)
                        },
                        checked: !i
                    }), r.a.createElement("label", {
                        htmlFor: "notUseMultiLanguage"
                    }, d("common.notuse"))))), i && r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, d("companyinfo.lbl.language")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "drag_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_add_language",
                        onClick: function() {
                            j(n), _(!0)
                        }
                    }, d("companyinfo.lyrtit.addlanguage")), r.a.createElement("ol", {
                        className: "language_priority"
                    }, r.a.createElement("span", {
                        onMouseLeave: function() {
                            M(null)
                        }
                    }, n.map((function(e, n) {
                        return r.a.createElement("li", {
                            key: e,
                            className: v()({
                                dragging: P.current === n,
                                drop_prepend: L && (null == R ? void 0 : R.index) === n && (null == R ? void 0 : R.dropType) === oe.LEFT,
                                drop_append: L && (null == R ? void 0 : R.index) === n && (null == R ? void 0 : R.dropType) === oe.RIGHT
                            })
                        }, r.a.createElement(s.c, {
                            tag: "div",
                            className: "lang_item",
                            onDragStart: U(n, e)
                        }, r.a.createElement(s.d, {
                            tag: "span",
                            style: K.leftDrop,
                            onDragEnter: H(n, oe.LEFT),
                            onDragDrop: G(n)
                        }), r.a.createElement(s.d, {
                            tag: "span",
                            style: K.rightDrop,
                            onDragEnter: H(n, oe.RIGHT),
                            onDragDrop: G(n)
                        }), r.a.createElement("span", {
                            className: "lang_name"
                        }, l.i.fromLocale(e)), r.a.createElement("button", {
                            type: "button",
                            className: "ico_remove",
                            style: {
                                display: I ? "none" : "block"
                            },
                            onMouseDown: function(e) {
                                return e.stopPropagation()
                            },
                            onTouchStart: function(e) {
                                return e.stopPropagation()
                            },
                            onClick: A(e)
                        }, r.a.createElement("i", {
                            className: "blind"
                        }, d("companyinfo.blind.excludelang")))))
                    })))), N && r.a.createElement(x.a, {
                        className: "ly_common language_select",
                        style: {
                            top: "-70px",
                            left: "110px"
                        },
                        onBlur: function() {
                            _(!1)
                        }
                    }, r.a.createElement("div", {
                        className: "ly_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, d("companyinfo.btn.addlanguage")), r.a.createElement("div", {
                        className: "cont"
                    }, r.a.createElement("ul", {
                        className: "check_language"
                    }, Object(C.c)(b, y).map((function(e, n) {
                        return r.a.createElement("li", {
                            key: e
                        }, r.a.createElement("span", {
                            className: "check_cover"
                        }, r.a.createElement("input", {
                            type: "checkbox",
                            className: v()("lw_checkbox", ee({}, "check_".concat(w.indexOf(e) + 1), w.includes(e))),
                            id: "check_lang0".concat(n),
                            onChange: S(e),
                            checked: w.includes(e)
                        }), r.a.createElement("label", {
                            htmlFor: "check_lang0".concat(n)
                        }, l.i.fromLocale(e))))
                    }))))), r.a.createElement("div", {
                        className: "btn_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            t(w), _(!1)
                        }
                    }, d("common.confirm")))))))))
                },
                le = t(1708),
                ue = t(4),
                me = function(e) {
                    var n = e.isAllowed,
                        t = e.onChangeIsAllowed,
                        a = e.range,
                        i = e.onChangeRange,
                        l = Object(c.a)().t,
                        u = Object(f.e)().data.gsaasProducts.has([ue.f.COR_FR, ue.f.WORKS_FREE]),
                        m = function(e) {
                            var n = e.currentTarget;
                            i(n.value)
                        };
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                        className: "sub_title"
                    }, l("companyinfo.header.officialaccount"), r.a.createElement(o.c, null, r.a.createElement(o.c.Message, null, l("companyinfo.tooltip.officialacc")))), u && r.a.createElement(le.b, null), r.a.createElement("div", {
                        className: v()("lw_table info_basic", {
                            ui_freeplus: u
                        })
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, l("companyinfo.lbl.officialaccount")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio",
                        id: "radio1",
                        onChange: function() {
                            return t(!0)
                        },
                        checked: n
                    }), r.a.createElement("label", {
                        htmlFor: "radio1"
                    }, l("companyinfo.officialaccount.opn.on"))), r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio",
                        id: "radio2",
                        onChange: function() {
                            return t(!1)
                        },
                        checked: !n
                    }), r.a.createElement("label", {
                        htmlFor: "radio2"
                    }, l("companyinfo.officialaccount.opn.off"))))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, l("companyinfo.officialaccount.range.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio2",
                        id: "radio3",
                        value: "ADMIN",
                        onChange: m,
                        checked: n && "ADMIN" === a,
                        disabled: !n
                    }), r.a.createElement("label", {
                        htmlFor: "radio3"
                    }, l("companyinfo.officialaccount.opn.admin"))), r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio2",
                        id: "radio4",
                        value: "ALL",
                        onChange: m,
                        checked: n && "ALL" === a,
                        disabled: !n
                    }), r.a.createElement("label", {
                        htmlFor: "radio4"
                    }, l("companyinfo.officialaccount.opn.all")))))))
                },
                se = t(2117),
                fe = t.n(se),
                de = t(1774),
                pe = t(2098),
                ge = t(146);

            function be(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return ye(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ye(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ye(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var ve = function(e) {
                var n = e.primaryLanguage,
                    t = e.onChangePrimaryLanguage,
                    i = e.primaryTimezone,
                    u = e.onChangePrimaryTimezone,
                    m = Object(f.e)().data,
                    s = m.region,
                    d = m.verticalCode,
                    p = Object(c.a)().t,
                    g = Object(a.useRef)(null),
                    b = be(Object(a.useState)(""), 2),
                    y = b[0],
                    E = b[1],
                    N = be(Object(a.useState)([]), 2),
                    _ = N[0],
                    O = N[1],
                    w = be(Object(a.useState)(!1), 2),
                    j = w[0],
                    S = w[1],
                    A = be(Object(a.useState)(0), 2),
                    I = A[0],
                    x = A[1],
                    D = Object(pe.b)(),
                    L = function(e, n) {
                        var t = Object(a.useRef)(null),
                            r = Object(a.useRef)(null);
                        return Object(a.useEffect)((function() {
                            var n = function(n) {
                                var a, o;
                                e && (t.current || r.current) && ((null === (a = t.current) || void 0 === a ? void 0 : a.contains(n.target)) || (null === (o = r.current) || void 0 === o ? void 0 : o.contains(n.target)) || e())
                            };
                            return document.body.addEventListener("mousedown", n), document.body.addEventListener("touchstart", n),
                                function() {
                                    document.body.removeEventListener("mousedown", n), document.body.removeEventListener("touchstart", n)
                                }
                        }), null != n ? n : []), [t, r]
                    }((function() {
                        if (j) {
                            S(!1);
                            var e = D.find((function(e) {
                                return be(e, 1)[0] === i
                            }));
                            if (e) {
                                var n = be(e, 3),
                                    t = n[1],
                                    a = n[2];
                                E("".concat(a[0], " ").concat(t))
                            }
                        }
                    }), [i, D, j]),
                    k = be(L, 2),
                    T = k[0],
                    R = k[1];
                Object(a.useEffect)((function() {
                    var e = D.find((function(e) {
                        return be(e, 1)[0] === i
                    }));
                    if (e) {
                        var n = be(e, 3),
                            t = n[1],
                            a = n[2];
                        E("".concat(a[0], " ").concat(t))
                    }
                }), [D, i]), Object(a.useEffect)((function() {
                    O(D.filter((function(e) {
                        var n = be(e, 3)[2];
                        return Object.values(n).some((function(e) {
                            return e.toLowerCase().includes(y.toLowerCase())
                        }))
                    }))), x(0)
                }), [D, y]);
                var M = function(e) {
                        return fe()((function() {
                            x(e)
                        }), 10)
                    },
                    P = function(e) {
                        return function() {
                            u(e), S(!1)
                        }
                    };
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "sub_title"
                }, p("companyinfo.header.langtz"), r.a.createElement(o.c, null, r.a.createElement(o.c.Message, null, p("companyinfo.tooltip.langtz")))), r.a.createElement("div", {
                    className: "lw_table info_basic"
                }, r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, p("companyinfo.lbl.language")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, l.i.fromLocale(n)), r.a.createElement(de.a, {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    options: Object(C.c)(s, d),
                    value: n,
                    getLabel: function(e) {
                        return l.i.fromLocale(e)
                    },
                    onChange: function(e) {
                        t(e)
                    }
                })))), r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, p("companyinfo.lbl.timezone")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "search_cover"
                }, r.a.createElement("span", {
                    className: "lw_search",
                    ref: T
                }, r.a.createElement("label", {
                    htmlFor: "search_input",
                    className: "blind"
                }, p("companyinfo.blind.searchtimezone")), r.a.createElement("input", {
                    id: "search_input",
                    type: "text",
                    className: "lw_input",
                    placeholder: p("companyinfo.timezone.plhd"),
                    autoComplete: "off",
                    ref: g,
                    value: y,
                    onChange: function(e) {
                        var n = e.currentTarget;
                        E(n.value)
                    },
                    onFocus: function() {
                        S(!0)
                    },
                    onKeyDown: function(e) {
                        var n, t = R.current;
                        if (38 === e.keyCode) {
                            e.preventDefault();
                            var a = Math.max(I - 1, 0);
                            return x(a), void Object(ge.a)(t, a)
                        }
                        if (40 === e.keyCode) {
                            e.preventDefault();
                            var r = Math.min(I + 1, _.length - 1);
                            return x(r), void Object(ge.a)(t, r)
                        }
                        13 === e.keyCode && (u(_[I][0]), null === (n = g.current) || void 0 === n || n.blur())
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: "ico_search"
                }, r.a.createElement("i", {
                    className: "blind"
                }, p("common.search"))), r.a.createElement("button", {
                    type: "button",
                    className: "ico_reset",
                    onClick: function() {
                        var e;
                        E(""), null === (e = g.current) || void 0 === e || e.focus()
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, p("companyinfo.blind.cancelsearch")))), j && 0 !== _.length && r.a.createElement("div", {
                    ref: R,
                    className: "ly_context autocomplete",
                    style: {
                        top: "100%"
                    }
                }, r.a.createElement("ul", null, _.map((function(e, n) {
                    var t = be(e, 3),
                        a = t[0],
                        o = t[1],
                        c = t[2];
                    return r.a.createElement("li", {
                        key: a,
                        className: v()({
                            selected: n === I
                        }),
                        onClick: P(a),
                        onMouseMove: M(n)
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(h.a)()
                    }, "".concat(c[0], " ").concat(o)))
                })))))))))
            };

            function he(e) {
                return (he = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ee(e, n, t) {
                return (n = function(e) {
                    var n = function(e, n) {
                        if ("object" != he(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var a = t.call(e, n || "default");
                            if ("object" != he(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == he(n) ? n : n + ""
                }(n)) in e ? Object.defineProperty(e, n, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = t, e
            }

            function Ne(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = o.call(t)).done) && (i.push(a.value), i.length !== n); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, n) || function(e, n) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, n);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _e(e, n) : void 0
                    }
                }(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var Oe = function(e, n, t, a) {
                return new(t || (t = Promise))((function(r, o) {
                    function c(e) {
                        try {
                            l(a.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            l(a.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        var n;
                        e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
                            e(n)
                        }))).then(c, i)
                    }
                    l((a = a.apply(e, n || [])).next())
                }))
            };
            n.default = function() {
                var e = Object(c.a)().t,
                    n = Object(f.e)(),
                    t = n.data,
                    y = t.product,
                    v = t.services,
                    h = n.reloadGlobalData,
                    E = Ne(Object(p.d)(null), 3),
                    N = E[0],
                    O = E[1],
                    w = E[2],
                    j = Ne(Object(m.a)(N), 3),
                    S = j[0],
                    A = j[1],
                    I = j[2],
                    x = Object(a.useMemo)((function() {
                        return !(!S.added && !S.removed)
                    }), [S]),
                    D = Object(a.useCallback)((function() {
                        return w(I)
                    }), [I]);
                Object(a.useEffect)((function() {
                    i.h.getCompanyInfo({
                        sendAudit: !0
                    }).then((function(e) {
                        var n = e.data;
                        return w(Object(C.a)(n))
                    }))
                }), []);
                var L = Object(a.useMemo)((function() {
                        return !!N && (!!x && (!(!N.companyName.trim() || Object(C.d)(N.companyName)) && Object.values(N.companyNamesI18n).every((function(e) {
                            return !Object(C.d)(e)
                        }))))
                    }), [null == N ? void 0 : N.companyName, null == N ? void 0 : N.companyNamesI18n, x]),
                    k = function() {
                        return Oe(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!x) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(b.a)();
                                    case 3:
                                        D();
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    T = function() {
                        return Oe(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var t;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        if (t = function() {
                                                return Oe(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                    var t, a;
                                                    return regeneratorRuntime.wrap((function(n) {
                                                        for (;;) switch (n.prev = n.next) {
                                                            case 0:
                                                                if (N) {
                                                                    n.next = 2;
                                                                    break
                                                                }
                                                                return n.abrupt("return");
                                                            case 2:
                                                                if (t = N.multiLanguageLanguages, a = N.useI18nLanguages, 0 !== t.length || !a) {
                                                                    n.next = 6;
                                                                    break
                                                                }
                                                                return n.next = 6, Object(u.c)((function(n, t) {
                                                                    return {
                                                                        title: e("companyinfo.alert.selectmultilanguage"),
                                                                        onConfirm: t
                                                                    }
                                                                }));
                                                            case 6:
                                                            case "end":
                                                                return n.stop()
                                                        }
                                                    }), n)
                                                })))
                                            }, N) {
                                            n.next = 3;
                                            break
                                        }
                                        return n.abrupt("return");
                                    case 3:
                                        return n.next = 5, t();
                                    case 5:
                                        return n.next = 7, Object(u.c)((function(n, t) {
                                            return {
                                                title: e("common.alert.confirmsave.tit"),
                                                description: e("common.alert.confirmsave.desc.five"),
                                                onCancel: t,
                                                onConfirm: n
                                            }
                                        }));
                                    case 7:
                                        return n.next = 9, i.h.postCompanyInfo(Object(C.b)(N));
                                    case 9:
                                        A(), h(), Object(g.a)(e("common.toast.saved"));
                                    case 12:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    R = Ne(Object(a.useState)(), 2),
                    M = R[0],
                    P = R[1],
                    U = function() {
                        return r.a.createElement(o.d, {
                            label: e("common.cancel"),
                            onClick: k,
                            disabled: !x,
                            size: "large"
                        })
                    },
                    G = function() {
                        return r.a.createElement(o.d, {
                            label: e("common.save"),
                            onClick: T,
                            disabled: !L,
                            type: "contained",
                            size: "large"
                        })
                    };
                return r.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.settings")
                    }]
                }, r.a.createElement(s.b, null, M && r.a.createElement(Z, {
                    language: M
                }), r.a.createElement(d.b, {
                    className: "general",
                    title: e("lnb.settings.companyinfo"),
                    guide: "/adm-setci-qm",
                    task: r.a.createElement(r.a.Fragment, null, r.a.createElement(U, null), r.a.createElement(G, null)),
                    onLeave: function(e) {
                        return Oe(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        if (!x) {
                                            n.next = 3;
                                            break
                                        }
                                        return n.next = 3, Object(b.a)();
                                    case 3:
                                        return n.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    }
                }, N && r.a.createElement(r.a.Fragment, null, r.a.createElement(W, {
                    isDomainChangable: N.isDomainChangable,
                    isDomainUsed: N.isDomainUsed,
                    domainName: N.domainName,
                    companyName: N.companyName,
                    companyNamesI18n: function() {
                        if (N) return N.useI18nLanguages ? N.multiLanguageLanguages.filter((function(e) {
                            return l.m.includes(e)
                        })).map((function(e) {
                            return {
                                language: e,
                                name: N.companyNamesI18n[e] || ""
                            }
                        })) : []
                    }(),
                    phoneNumber: N.phoneNumber,
                    onChangeCompanyName: function(e) {
                        O({
                            companyName: e
                        })
                    },
                    onChangeCompanyNamesI18n: function(e, n) {
                        O({
                            companyNamesI18n: Ee({}, e, n)
                        })
                    },
                    onChangePhoneNumber: function(e) {
                        O({
                            phoneNumber: e
                        })
                    }
                }), r.a.createElement(ve, {
                    primaryLanguage: N.primaryLanguage,
                    onChangePrimaryLanguage: function(e) {
                        O({
                            primaryLanguage: e
                        })
                    },
                    primaryTimezone: N.primaryTimezone,
                    onChangePrimaryTimezone: function(e) {
                        O({
                            primaryTimezone: e
                        })
                    }
                }), v.has("message") && r.a.createElement(me, {
                    isAllowed: N.notificationIsAllowed,
                    onChangeIsAllowed: function(e) {
                        y.isFree || O({
                            notificationIsAllowed: e
                        })
                    },
                    range: N.notificationRange,
                    onChangeRange: function(e) {
                        y.isFree || O({
                            notificationRange: e
                        })
                    }
                }), r.a.createElement(_, {
                    initialOpened: N.multiLanguageLanguages.length > 0
                }, r.a.createElement(ie, {
                    languages: N.multiLanguageLanguages,
                    onChangeLanguages: function(e) {
                        O({
                            multiLanguageLanguages: e
                        })
                    },
                    inUse: N.useI18nLanguages,
                    onChangeInUse: function(e) {
                        O({
                            useI18nLanguages: e
                        })
                    },
                    onDragLanguage: function(e) {
                        P(e)
                    }
                })), r.a.createElement("div", {
                    className: "task_area_ft"
                }, r.a.createElement(G, null), r.a.createElement(U, null))))))
            }
        }
    }
]);
//# sourceMappingURL=1201.82a67eea186c8768a39f.js.map