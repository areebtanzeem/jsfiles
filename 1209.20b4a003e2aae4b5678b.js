(window.webpackJsonp = window.webpackJsonp || []).push([
    [1209], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n(7),
                l = n.n(a);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(a) {
                    var l = c(a, 2),
                        o = l[0],
                        s = l[1];
                    n(e[o], s) || (r = null != r ? r : {}, "object" === i(e[o]) && "object" === i(s) ? r[o] = u(e[o], t[o], n) : r[o] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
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
            var f = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    c = a[0],
                    o = a[1],
                    i = Object(r.useState)(f),
                    d = m(i, 2),
                    p = d[0],
                    y = d[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== s(e) || "object" !== s(c) ? e === c ? void y(f) : void y({
                            added: e,
                            removed: c
                        }) : void y({
                            added: u(c, e, t),
                            removed: u(e, c, t)
                        });
                        o(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    o(t), y(f)
                };
                return [p, v, c]
            }
        },
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return h
            })), n.d(t, "d", (function() {
                return N
            })), n.d(t, "b", (function() {
                return u
            })), n.d(t, "e", (function() {
                return s
            }));
            var r = n(0),
                a = n.n(r),
                l = n(7);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var i = Object(r.createContext)([null, l.noop, !0, l.noop]),
                u = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        l = c(Object(r.useState)(null), 2),
                        o = l[0],
                        u = l[1],
                        s = c(Object(r.useState)(!0), 2),
                        m = s[0],
                        d = s[1],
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
                        f.current = !!o
                    }), [!!o]), Object(r.useEffect)((function() {
                        if (o) {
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
                    }), [!!o]), a.a.createElement(i.Provider, {
                        value: [o, u, m, d]
                    }, t ? t(o) : n)
                };

            function s() {
                return Object(r.useContext)(i)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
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
            var f = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                p = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        l = e.onDragEnter,
                        c = e.onDragLeave,
                        o = e.onDragDrop,
                        i = e.id,
                        u = void 0 === i ? "" : i,
                        d = f(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        p = m(s(), 2),
                        y = p[0],
                        v = p[1],
                        b = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = r.clientX,
                                l = r.clientY;
                            v({
                                id: u,
                                initX: a,
                                initY: l,
                                currX: a,
                                currY: l
                            })
                        },
                        h = m(Object(r.useState)(!1), 2),
                        E = h[0],
                        g = h[1],
                        w = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (w.current) {
                            if (!y) {
                                if (!E) return;
                                return g(!1), void(o && o())
                            }
                            if (y.id === u) {
                                var e = w.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    a = e.width;
                                if (y.currX >= n && y.currX <= n + a && y.currY >= t && y.currY <= t + r) {
                                    if (E) return;
                                    return g(!0), void(l && l())
                                }
                                E && (g(!1), c && c())
                            }
                        }
                    }), [y, u]), a.a.createElement(t, Object.assign(Object.assign({}, d), {
                        onMouseDown: b,
                        onTouchStart: b,
                        draggable: !1,
                        ref: w
                    }))
                };

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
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
            var b = function(e, t) {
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
                        l = e.onDragStart,
                        c = b(e, ["tag", "id", "onDragStart"]),
                        o = y(s(), 2)[1],
                        i = function(e) {
                            var t;
                            null == l || l(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = n.clientX,
                                c = n.clientY;
                            o({
                                id: r,
                                initX: a,
                                initY: c,
                                currX: a,
                                currY: c
                            })
                        };
                    return a.a.createElement(t, Object.assign(Object.assign({}, c), {
                        onMouseDown: i,
                        onTouchStart: i,
                        draggable: !1
                    }))
                };

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return g(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var w = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                N = function(e) {
                    var t = e.tag,
                        n = e.onDragEnter,
                        l = e.onDragLeave,
                        c = e.onDragDrop,
                        o = e.id,
                        i = void 0 === o ? "" : o,
                        u = w(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        m = E(s(), 4),
                        d = m[0],
                        f = m[3],
                        p = E(Object(r.useState)(!1), 2),
                        y = p[0],
                        v = p[1],
                        b = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (b.current) {
                            if (!d) {
                                if (!y) return;
                                return v(!1), void(c && c())
                            }
                            var e = b.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                a = e.height,
                                o = e.width;
                            if (d.currX >= r && d.currX <= r + o && d.currY >= t && d.currY <= t + a) {
                                if (f(d.id === i), d.id !== i) return;
                                if (y) return;
                                return v(!0), void(n && n())
                            }
                            d.id === i && y && (v(!1), l && l())
                        }
                    }), [d, i]), a.a.createElement(t, Object.assign(Object.assign({}, u), {
                        ref: b
                    }))
                }
        },
        1779: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }));
            var r = {
                    ZONE_NAME: 100,
                    ZONE_DESC: 300,
                    AUTHORITY_NAME: 100,
                    AUTHORITY_DESC: 300,
                    POLICY_NAME: 100,
                    POLICY_DESC: 300,
                    POLICY_SELECT_LABEL: 15
                },
                a = {
                    ZONE: 50,
                    AUTHORITY: 50,
                    POLICY: 50,
                    POLICY_MEMBER: 100
                }
        },
        1924: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return c
            })), n.d(t, "d", (function() {
                return o
            })), n.d(t, "a", (function() {
                return i
            })), n.d(t, "b", (function() {
                return u
            })), n.d(t, "e", (function() {
                return s
            })), n.d(t, "f", (function() {
                return m
            })), n.d(t, "g", (function() {
                return d
            })), n.d(t, "i", (function() {
                return f
            })), n.d(t, "h", (function() {
                return p
            }));
            var r = n(10),
                a = n(44),
                l = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                c = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("networkzone.alert.error.addzone.max.tit"),
                        description: r.a.t("networkzone.alert.error.addzone.max.desc")
                    })
                },
                o = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("networkzone.alert.error.deletezone.inuse.tit"),
                        description: r.a.t("networkzone.alert.error.deletezone.inuse.desc")
                    })
                },
                i = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("acessauthority.alert.error.add.max.tit"),
                        description: r.a.t("acessauthority.alert.error.add.max.desc")
                    })
                },
                u = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("acessauthority.alert.error.delete.inuse.tit"),
                        description: r.a.t("acessauthority.alert.error.delete.inuse.desc")
                    })
                },
                s = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("policy.alert.error.add.max.tit"),
                        description: r.a.t("policy.alert.error.add.max.desc")
                    })
                },
                m = function() {
                    Object(a.a)({
                        type: "alert",
                        title: r.a.t("mmbr.alert.maxselect.tit")
                    })
                },
                d = function() {
                    return y({
                        type: "alert",
                        title: r.a.t("policy.alert.edit.confirm.allmember.tit"),
                        description: r.a.t("policy.alert.edit.confirm.allmember.desc")
                    })
                },
                f = function() {
                    return y({
                        type: "alert",
                        title: r.a.t("policy.alert.edit.confirm.member.tit"),
                        description: r.a.t("policy.alert.edit.confirm.member.desc")
                    })
                },
                p = function() {
                    return y({
                        type: "alert",
                        title: r.a.t("policy.alert.deletemember.tit"),
                        description: r.a.t("policy.alert.deletemember.desc")
                    })
                };

            function y(e) {
                return l(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                return t.prev = 0, t.next = 3, Object(a.c)((function(t, n) {
                                    return Object.assign({
                                        onConfirm: t,
                                        onCancel: n
                                    }, e)
                                }));
                            case 3:
                                return t.abrupt("return", !0);
                            case 6:
                                return t.prev = 6, t.t0 = t.catch(0), t.abrupt("return", !1);
                            case 9:
                            case "end":
                                return t.stop()
                        }
                    }), t, null, [
                        [0, 6]
                    ])
                })))
            }
        },
        1947: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                l = n(21),
                c = n.n(l),
                o = n(215),
                i = n(1714);

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return s(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var m = function(e) {
                var t = e.name,
                    n = e.imgSrc,
                    r = u(Object(i.e)(), 3),
                    l = r[0],
                    s = r[2];
                if (!l) return null;
                var m = l.initX,
                    d = l.initY,
                    f = l.currX,
                    p = l.currY,
                    y = {
                        display: "block",
                        position: "fixed",
                        pointerEvents: "none",
                        top: d,
                        left: m,
                        transform: "translate(".concat(f - m, "px, ").concat(p - d, "px)")
                    };
                return a.a.createElement(o.a, {
                    className: c()("ly_drag_move", {
                        error: !s
                    }),
                    style: y
                }, t ? a.a.createElement("span", {
                    className: "drag_item"
                }, t) : a.a.createElement("img", {
                    src: n,
                    alt: ""
                }))
            };
            t.a = m
        },
        2051: function(e, t, n) {
            "use strict";
            var r = n(10);
            t.a = [{
                label: r.a.t("accesspolicy.networkzone.tabtit"),
                link: "/security/conditional-access-policy/network-zone"
            }, {
                label: r.a.t("accesspolicy.serviceauth.tabtit"),
                link: "/security/conditional-access-policy/authority"
            }, {
                label: r.a.t("accesspolicy.policysetting.tabtit"),
                link: "/security/conditional-access-policy/policy"
            }]
        },
        2592: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return Te
            }));
            var r = n(0),
                a = n.n(r),
                l = n(214),
                c = n(21),
                o = n.n(c),
                i = n(7),
                u = n.n(i),
                s = n(139),
                m = n(15),
                d = n(1693),
                f = n(1779),
                p = n(1924),
                y = n(2051),
                v = n(215),
                b = n(1694),
                h = n(216),
                E = n(1697),
                g = n(46),
                w = n(175),
                N = n(1698);

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || x(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e) {
                return function(e) {
                    if (Array.isArray(e)) return S(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || x(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                if (e) {
                    if ("string" == typeof e) return S(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
                }
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var j = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                A = function(e) {
                    return function(t) {
                        return j(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return n.prev = 0, w.a.show(), n.next = 4, e(t);
                                    case 4:
                                        return n.prev = 4, w.a.hide(), n.finish(4);
                                    case 7:
                                    case "end":
                                        return n.stop()
                                }
                            }), n, null, [
                                [0, , 4, 7]
                            ])
                        })))
                    }
                },
                k = function() {
                    return j(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, g.h.getPolicies({
                                        sendAudit: !0
                                    });
                                case 2:
                                    return t = e.sent, n = t.filter((function(e) {
                                        return "USER" === e.type
                                    })), r = t.filter((function(e) {
                                        return "ALL" === e.type
                                    })), e.abrupt("return", [].concat(O(n), O(r)));
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                L = function(e) {
                    return j(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n, r;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, g.h.getPolicy(e);
                                case 2:
                                    return r = t.sent, t.abrupt("return", Object.assign(Object.assign({}, r), {
                                        policyDesc: null !== (n = r.policyDesc) && void 0 !== n ? n : ""
                                    }));
                                case 4:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                },
                C = function(e) {
                    var t = e.filter((function(e) {
                        return "USER" === e.type
                    }));
                    return t.length ? t[0].policyNo : e[0].policyNo
                },
                P = Object(r.createContext)({}),
                R = function() {
                    return Object(r.useContext)(P)
                },
                I = function(e) {
                    var t = e.children,
                        n = _(Object(h.d)({}), 2),
                        l = n[0],
                        c = n[1],
                        o = _(Object(r.useState)(!1), 2),
                        i = o[0],
                        u = o[1],
                        s = _(Object(r.useState)(!1), 2),
                        m = s[0],
                        d = s[1],
                        f = function(e) {
                            u(!1), d(e)
                        },
                        p = function() {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!i) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(N.a)();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        y = function(e) {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a, l, o;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, g.h.addPolicy(e);
                                        case 2:
                                            return n = t.sent, r = n.policyNo, t.next = 6, k();
                                        case 6:
                                            return a = t.sent, t.next = 9, g.h.setPoliciesPriority(a);
                                        case 9:
                                            return t.next = 11, k();
                                        case 11:
                                            return l = t.sent, t.next = 14, L(r);
                                        case 14:
                                            o = t.sent, c({
                                                list: l,
                                                detail: o,
                                                selectedPolicyNo: r
                                            });
                                        case 16:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        v = function(e) {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, g.h.setPoliciesPriority(e);
                                        case 2:
                                            return t.next = 4, k();
                                        case 4:
                                            n = t.sent, c({
                                                list: n
                                            });
                                        case 6:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        b = function(e) {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, L(e);
                                        case 2:
                                            n = t.sent, c({
                                                detail: n,
                                                selectedPolicyNo: e
                                            });
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        E = function(e) {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a, o;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, g.h.removePolicy(e);
                                        case 2:
                                            return t.next = 4, k();
                                        case 4:
                                            return n = t.sent, t.next = 7, g.h.setPoliciesPriority(n);
                                        case 7:
                                            return t.next = 9, k();
                                        case 9:
                                            if ((r = t.sent).length || c({
                                                    list: r,
                                                    detail: {},
                                                    selectedPolicyNo: void 0
                                                }), e !== l.selectedPolicyNo) {
                                                t.next = 19;
                                                break
                                            }
                                            return a = C(r), t.next = 15, L(a);
                                        case 15:
                                            o = t.sent, c({
                                                list: r,
                                                detail: o,
                                                selectedPolicyNo: a
                                            }), t.next = 20;
                                            break;
                                        case 19:
                                            c({
                                                list: r
                                            });
                                        case 20:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        w = function(e) {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a, o, i, u;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, g.h.setPolicy(e.policyNo, e);
                                        case 2:
                                            return n = l.detail, t.next = 5, k();
                                        case 5:
                                            if (r = t.sent, "USER" !== n.type || "ALL" !== e.type) {
                                                t.next = 13;
                                                break
                                            }
                                            return a = r.findIndex((function(t) {
                                                return t.policyNo === e.policyNo
                                            })), o = [].concat(O(r.toSpliced(a, 1)), [r[a]]), t.next = 11, g.h.setPoliciesPriority(o);
                                        case 11:
                                            t.next = 16;
                                            break;
                                        case 13:
                                            if ("ALL" !== n.type || "USER" !== e.type) {
                                                t.next = 16;
                                                break
                                            }
                                            return t.next = 16, g.h.setPoliciesPriority(r);
                                        case 16:
                                            return t.next = 18, k();
                                        case 18:
                                            return i = t.sent, t.next = 21, L(e.policyNo);
                                        case 21:
                                            u = t.sent, c({
                                                list: i,
                                                detail: u
                                            });
                                        case 23:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        x = function() {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, r, a, l;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, k();
                                        case 2:
                                            return t = e.sent, e.next = 5, g.h.getNetworkZones();
                                        case 5:
                                            return n = e.sent, e.next = 8, g.h.getAccessAuthorityTemplates();
                                        case 8:
                                            if (r = e.sent, t.length) {
                                                e.next = 12;
                                                break
                                            }
                                            return c({
                                                list: t,
                                                detail: {},
                                                networkZones: n,
                                                authorities: r
                                            }), e.abrupt("return");
                                        case 12:
                                            return a = C(t), e.next = 15, L(a);
                                        case 15:
                                            l = e.sent, c({
                                                list: t,
                                                detail: l,
                                                selectedPolicyNo: a,
                                                networkZones: n,
                                                authorities: r
                                            }), d(!1);
                                        case 18:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        S = Object(r.useMemo)((function() {
                            return {
                                data: l,
                                isEditMode: m,
                                updateDataChanged: u,
                                changeEditMode: f,
                                checkDataChanged: p,
                                addPolicy: y,
                                movePolicy: A(v),
                                removePolicy: A(E),
                                selectPolicy: A(b),
                                modifyPolicy: w
                            }
                        }), [l, i, m]);
                    return Object(r.useEffect)((function() {
                        A(x)()
                    }), []), a.a.createElement(P.Provider, {
                        value: S
                    }, t)
                },
                D = function() {
                    var e = Object(s.a)().t,
                        t = R().data.list;
                    return {
                        validatePolicyName: function(n, r) {
                            var a = n.trim();
                            return 0 === a.length ? e("policy.layer.add.helpertxt.noname") : t.filter((function(e) {
                                return e.policyName !== r
                            })).some((function(e) {
                                return e.policyName === a
                            })) ? e("policy.layer.add.helpertxt.overlap") : void 0
                        }
                    }
                };

            function T(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var M = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                Y = {
                    policyName: "",
                    type: "ALL"
                },
                z = function(e) {
                    var t = e.onClose,
                        n = Object(s.a)().t,
                        c = R(),
                        i = c.addPolicy,
                        u = c.changeEditMode,
                        m = D().validatePolicyName,
                        d = T(Object(h.d)(Y), 2),
                        y = d[0],
                        g = d[1],
                        w = T(Object(r.useState)(), 2),
                        N = w[0],
                        _ = w[1],
                        O = function(e) {
                            return function() {
                                g({
                                    type: e
                                })
                            }
                        };
                    return a.a.createElement(b.a, null, a.a.createElement(v.a, {
                        className: "ly_common ly_security_add_policy"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, n("policy.layer.add.tit")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "policy_setting_cover"
                    }, a.a.createElement("div", {
                        className: "option_item_cover"
                    }, a.a.createElement("div", {
                        className: "item_name"
                    }, n("policy.layer.add.lbl.name")), a.a.createElement("div", {
                        className: "item_value"
                    }, a.a.createElement(l.j, {
                        value: y.policyName,
                        onChange: function(e) {
                            g({
                                policyName: e.target.value.slice(0, f.b.POLICY_NAME)
                            }), _(void 0)
                        },
                        className: o()("lwds_input", {
                            invalid: N
                        }),
                        placeholder: n("policy.layer.add.placeholder")
                    }, a.a.createElement(a.a.Fragment, null, N && a.a.createElement("p", {
                        className: "msg"
                    }, N))))), a.a.createElement("div", {
                        className: "option_item_cover"
                    }, a.a.createElement("div", {
                        className: "item_name required"
                    }, n("policy.layer.add.lbl.member")), a.a.createElement("div", {
                        className: "item_value"
                    }, a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: n("policy.layer.add.radiobtn.member"),
                        name: "addLayer_policyType",
                        checked: "ALL" === y.type,
                        onChange: O("ALL")
                    }), a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: n("policy.layer.add.radiobtn.all"),
                        name: "addLayer_policyType",
                        checked: "USER" === y.type,
                        onChange: O("USER")
                    }))))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return t()
                        }
                    }, n("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return M(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, a, l, c;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, !(l = m(y.policyName))) {
                                                e.next = 5;
                                                break
                                            }
                                            return _(l), e.abrupt("return");
                                        case 5:
                                            return e.next = 7, i({
                                                policyName: y.policyName.trim(),
                                                type: y.type
                                            });
                                        case 7:
                                            Object(E.a)(n("policy.layer.add.toast.save")), u(!0), t(), e.next = 19;
                                            break;
                                        case 12:
                                            if (e.prev = 12, e.t0 = e.catch(0), c = null !== (a = null === (r = e.t0.response) || void 0 === r ? void 0 : r.data) && void 0 !== a ? a : {}, "OVER_MAX_REQUEST_COUNT_ACCESS_POLICY" !== c.code) {
                                                e.next = 18;
                                                break
                                            }
                                            return Object(p.e)(), e.abrupt("return");
                                        case 18:
                                            _(n("policy.layer.add.helpertxt.overlap"));
                                        case 19:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 12]
                                ])
                            })))
                        }
                    }, n("common.save"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return t()
                        }
                    }, n("common.close"))))
                },
                $ = n(44),
                X = n(1702),
                W = n(6),
                q = n(37),
                Z = function(e) {
                    var t = e.selectedTab,
                        n = e.onClickTab,
                        r = Object(s.a)().t,
                        l = R().data.detail;
                    return a.a.createElement("ul", {
                        className: "tab_list",
                        role: "tablist"
                    }, a.a.createElement("li", {
                        className: o()({
                            selected: "DETAIL" === t
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        onClick: Object(q.a)((function() {
                            return n("DETAIL")
                        }))
                    }, r("policy.tab.detail"))), "USER" === l.type && a.a.createElement("li", {
                        className: o()({
                            selected: "MEMBER" === t
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        onClick: Object(q.a)((function() {
                            return n("MEMBER")
                        }))
                    }, r("policy.tab.member"))))
                },
                B = n(10),
                F = n(141),
                H = n(220),
                J = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                V = function(e) {
                    switch (e) {
                        case "ALLOW":
                            return B.a.t("policy.detail.value.login.available");
                        case "2PASS":
                            return B.a.t("policy.detail.value.login.2step");
                        case "DENY":
                            return B.a.t("policy.detail.value.login.restrict");
                        default:
                            return ""
                    }
                },
                G = function(e) {
                    return e ? B.a.t("policy.detail.value.norestrict") : B.a.t("policy.detail.value.restrict")
                },
                Q = function(e) {
                    return J(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n, r, a;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, g.h.getPolicy(e);
                                case 2:
                                    if (n = t.sent, (r = n.userIdNoList).length) {
                                        t.next = 6;
                                        break
                                    }
                                    return t.abrupt("return", []);
                                case 6:
                                    return t.next = 8, Promise.all(Object(H.a)(r, 100).map((function(e) {
                                        return F.f.getUsersInfo({
                                            userIds: e,
                                            excludeAdditionalUser: !1,
                                            excludeAwaitingUser: !1,
                                            excludeResignedUser: !1,
                                            searchOnlyDomain: !1
                                        })
                                    })));
                                case 8:
                                    return a = t.sent, t.abrupt("return", u.a.flatten(a));
                                case 10:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                };

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || te(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ee(e) {
                return function(e) {
                    if (Array.isArray(e)) return ne(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || te(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function te(e, t) {
                if (e) {
                    if ("string" == typeof e) return ne(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ne(e, t) : void 0
                }
            }

            function ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var re = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                ae = function(e) {
                    var t = ee(e).length > f.b.POLICY_SELECT_LABEL,
                        n = ee(e).slice(0, f.b.POLICY_SELECT_LABEL).join("");
                    return t ? "".concat(n, "...") : n
                },
                le = function(e) {
                    var t, n, c, i, u, m, d = e.tabProps,
                        y = Object(s.a)().t,
                        v = R(),
                        b = v.data,
                        g = b.detail,
                        N = b.networkZones,
                        _ = b.authorities,
                        O = v.checkDataChanged,
                        x = v.updateDataChanged,
                        S = v.changeEditMode,
                        j = v.modifyPolicy,
                        A = D().validatePolicyName,
                        k = g,
                        L = K(Object(h.d)(g), 2),
                        C = L[0],
                        P = L[1],
                        I = K(Object(X.a)(C), 2),
                        T = I[0],
                        U = I[1],
                        M = K(Object(h.d)({}), 3),
                        Y = M[0],
                        z = M[1],
                        q = M[2],
                        B = Object(r.useMemo)((function() {
                            return [{
                                id: -1,
                                label: y("policy.detail.value.allnetworkzone")
                            }].concat(N.map((function(e) {
                                var t = e.zoneSeq,
                                    n = e.zoneName;
                                return {
                                    id: t,
                                    label: ae(n)
                                }
                            })))
                        }), [N]),
                        F = Object(r.useMemo)((function() {
                            return [{
                                id: "-1",
                                label: y("policy.detail.service.placeholder")
                            }].concat(_.map((function(e) {
                                var t = e.templateId,
                                    n = e.templateName;
                                return {
                                    id: t,
                                    label: ae(n)
                                }
                            })))
                        }), [_]),
                        H = function(e) {
                            return function() {
                                P({
                                    type: e
                                })
                            }
                        },
                        J = function(e) {
                            return function() {
                                P({
                                    pcLoginType: e
                                })
                            }
                        },
                        G = function(e) {
                            return function() {
                                P({
                                    mobileLoginType: e
                                })
                            }
                        };
                    return Object(r.useEffect)((function() {
                        P(g), U(g), q({})
                    }), [g]), Object(r.useEffect)((function() {
                        x(!(!T.added && !T.removed))
                    }), [T]), a.a.createElement("div", {
                        className: "settings_cover"
                    }, a.a.createElement("div", {
                        className: "settings_header"
                    }, a.a.createElement("em", {
                        className: "title"
                    }, k.policyName)), a.a.createElement("div", {
                        className: "tab_cover"
                    }, a.a.createElement(Z, Object.assign({}, d)), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement(l.d, {
                        label: y("common.cancel"),
                        size: "medium",
                        onClick: function() {
                            return re(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, O();
                                        case 2:
                                            S(!1);
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), a.a.createElement(l.d, {
                        label: y("common.save"),
                        className: "btn_point",
                        size: "medium",
                        onClick: function() {
                            return re(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, w.a.show(), !(t = A(C.policyName, k.policyName))) {
                                                e.next = 6;
                                                break
                                            }
                                            return z({
                                                policyName: t
                                            }), e.abrupt("return");
                                        case 6:
                                            if ("USER" !== k.type || "ALL" !== C.type) {
                                                e.next = 13;
                                                break
                                            }
                                            return e.next = 9, Object(p.g)();
                                        case 9:
                                            if (e.sent) {
                                                e.next = 11;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 11:
                                            e.next = 18;
                                            break;
                                        case 13:
                                            if ("ALL" !== k.type || "USER" !== C.type) {
                                                e.next = 18;
                                                break
                                            }
                                            return e.next = 16, Object(p.i)();
                                        case 16:
                                            if (e.sent) {
                                                e.next = 18;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 18:
                                            return e.next = 20, j(C);
                                        case 20:
                                            Object(E.a)(y("policy.detail.toast.save")), S(!1), e.next = 27;
                                            break;
                                        case 24:
                                            e.prev = 24, e.t0 = e.catch(0), Object($.a)({
                                                title: y("policy.alert.error.edit.common.tit"),
                                                description: y("policy.alert.error.edit.deleted.desc")
                                            });
                                        case 27:
                                            return e.prev = 27, w.a.hide(), e.finish(27);
                                        case 30:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 24, 27, 30]
                                ])
                            })))
                        }
                    }))), a.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, a.a.createElement("div", {
                        className: "security_service_cover"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, y("policy.detail.header.overview")), a.a.createElement("div", {
                        className: "legend"
                    }, a.a.createElement("span", {
                        className: "required"
                    }, y("mmbr.mmbrinfo.required"))), a.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th required"
                    }, y("policy.detail.lbl.name")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("div", {
                        className: "tf_cover"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: o()({
                            invalid: Y.policyName
                        }),
                        placeholder: y("policy.detail.name.placeholder"),
                        value: C.policyName,
                        onChange: function(e) {
                            var t = e.target.value;
                            P({
                                policyName: t.slice(0, f.b.POLICY_NAME)
                            }), z({
                                policyName: void 0
                            })
                        }
                    }), a.a.createElement("span", {
                        className: "limit"
                    }, a.a.createElement("em", {
                        className: "cnt"
                    }, null !== (n = null === (t = C.policyName) || void 0 === t ? void 0 : t.length) && void 0 !== n ? n : 0), "/", f.b.POLICY_NAME)), Y.policyName && a.a.createElement("p", {
                        className: "msg"
                    }, Y.policyName)))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, y("policy.detail.lbl.desc")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("div", {
                        className: "tf_cover"
                    }, a.a.createElement("textarea", {
                        className: o()({
                            invalid: Y.policyDesc
                        }),
                        placeholder: y("acessauthority.detail.desc.placeholder"),
                        cols: 60,
                        rows: 2,
                        value: C.policyDesc,
                        onChange: function(e) {
                            var t = e.target.value;
                            P({
                                policyDesc: t.slice(0, f.b.POLICY_DESC)
                            }), z({
                                policyDesc: void 0
                            })
                        }
                    }), a.a.createElement("span", {
                        className: "limit"
                    }, a.a.createElement("em", {
                        className: "cnt"
                    }, null !== (i = null === (c = C.policyDesc) || void 0 === c ? void 0 : c.length) && void 0 !== i ? i : 0), "/", f.b.POLICY_DESC))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th required"
                    }, y("policy.detail.lbl.member")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: y("policy.detail.value.member"),
                        name: "policyType",
                        checked: "ALL" === C.type,
                        onChange: H("ALL")
                    }), a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: y("policy.detail.value.allmember"),
                        name: "policyType",
                        checked: "USER" === C.type,
                        onChange: H("USER")
                    }))))), a.a.createElement("h4", {
                        className: "sub_title"
                    }, y("policy.detail.header.setting")), a.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, y("policy.detail.lbl.networkzone")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement(l.p, {
                        style: {
                            width: "240px"
                        },
                        options: B,
                        selectedId: null !== (u = C.networkZoneSeq) && void 0 !== u ? u : -1,
                        onSelect: function(e) {
                            var t = e.id;
                            P({
                                networkZoneSeq: -1 === t ? void 0 : t
                            })
                        }
                    })))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, y("policy.detail.lbl.login")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("p", {
                        className: "text_cover"
                    }, y("policy.detail.lbl.loginclient.pc")), a.a.createElement("div", null, !W.e && a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: V("ALLOW"),
                        name: "pcLoginType",
                        checked: "ALLOW" === C.pcLoginType,
                        onChange: J("ALLOW")
                    }), a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: V("2PASS"),
                        name: "pcLoginType",
                        checked: "2PASS" === C.pcLoginType,
                        onChange: J("2PASS")
                    }), a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: V("DENY"),
                        name: "pcLoginType",
                        checked: "DENY" === C.pcLoginType,
                        onChange: J("DENY")
                    }))), a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("p", {
                        className: "text_cover"
                    }, y("policy.detail.lbl.client.mobile")), a.a.createElement("div", null, !W.e && a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: V("ALLOW"),
                        name: "mobileLoginType",
                        checked: "ALLOW" === C.mobileLoginType,
                        onChange: G("ALLOW")
                    }), a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: V("2PASS"),
                        name: "mobileLoginType",
                        checked: "2PASS" === C.mobileLoginType,
                        onChange: G("2PASS")
                    }), a.a.createElement(l.m, {
                        rootElementType: "span",
                        label: V("DENY"),
                        name: "mobileLoginType",
                        checked: "DENY" === C.mobileLoginType,
                        onChange: G("DENY")
                    }))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, y("policy.detail.lbl.service")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement(l.p, {
                        style: {
                            width: "240px"
                        },
                        options: F,
                        selectedId: null !== (m = C.templateId) && void 0 !== m ? m : "-1",
                        onSelect: function(e) {
                            var t = e.id;
                            P({
                                templateId: "-1" === t ? void 0 : t
                            })
                        }
                    })))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, y("policy.detail.lbl.file")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box has_toggle"
                    }, a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, y("policy.detail.lbl.fileclient.pcweb"))), a.a.createElement("div", {
                        className: "staus_toggle"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "enablePcWebUpDownload",
                        checked: !C.enablePcWebUpDownload,
                        onChange: function(e) {
                            var t = e.target.checked;
                            P({
                                enablePcWebUpDownload: !t
                            })
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "enablePcWebUpDownload"
                    }, y("policy.detail.lbl.fileclient.pcweb")))), a.a.createElement("div", {
                        className: "box has_toggle"
                    }, a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, y("policy.detail.lbl.fileclient.pcapp"))), a.a.createElement("div", {
                        className: "staus_toggle"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "enablePcAppUpDownload",
                        checked: !C.enablePcAppUpDownload,
                        onChange: function(e) {
                            var t = e.target.checked;
                            P({
                                enablePcAppUpDownload: !t
                            })
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "enablePcAppUpDownload"
                    }, y("policy.detail.lbl.fileclient.pcapp")))), a.a.createElement("div", {
                        className: "box has_toggle"
                    }, a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, y("policy.detail.lbl.fileclient.mobileapp"))), a.a.createElement("div", {
                        className: "staus_toggle"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "enableMobileUpDownload",
                        checked: !C.enableMobileUpDownload,
                        onChange: function(e) {
                            var t = e.target.checked;
                            P({
                                enableMobileUpDownload: !t
                            })
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "enableMobileUpDownload"
                    }, y("policy.detail.lbl.fileclient.mobileapp"))))))))))
                },
                ce = n(1703);

            function oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ie(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ie(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ie(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ue = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                se = function(e) {
                    var t = e.tabProps,
                        n = Object(s.a)().t,
                        c = R().data.detail,
                        o = oe(Object(r.useState)(), 2),
                        i = o[0],
                        u = o[1],
                        m = c,
                        d = !(!i || i.members.length),
                        y = !(!i || !i.members.length),
                        v = function() {
                            return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, w.a.show(), e.next = 4, Q(m.policyNo);
                                        case 4:
                                            t = e.sent, u({
                                                members: t
                                            });
                                        case 6:
                                            return e.prev = 6, w.a.hide(), e.finish(6);
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, , 6, 9]
                                ])
                            })))
                        },
                        b = function(e) {
                            return function() {
                                return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, Object(p.h)();
                                            case 2:
                                                if (t.sent) {
                                                    t.next = 4;
                                                    break
                                                }
                                                return t.abrupt("return");
                                            case 4:
                                                return t.prev = 4, w.a.show(), t.next = 8, g.h.removePolicyMember(m.policyNo, e.id);
                                            case 8:
                                                return t.next = 10, v();
                                            case 10:
                                                Object(E.a)(n("policy.toast.deletemember"));
                                            case 11:
                                                return t.prev = 11, w.a.hide(), t.finish(11);
                                            case 14:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t, null, [
                                        [4, , 11, 14]
                                    ])
                                })))
                            }
                        },
                        h = function(e) {
                            return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, w.a.show(), r = e.map((function(e) {
                                                var t = e.id;
                                                return "".concat(t)
                                            })), t.next = 5, g.h.addPolicyMembers(m.policyNo, r);
                                        case 5:
                                            return t.next = 7, v();
                                        case 7:
                                            Object(E.a)(n("policy.toast.addmember"));
                                        case 8:
                                            return t.prev = 8, w.a.hide(), t.finish(8);
                                        case 11:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, , 8, 11]
                                ])
                            })))
                        },
                        _ = Object(ce.g)((function(e) {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!e.hasSelected) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return t.next = 3, Object(N.a)();
                                                case 3:
                                                    _.close();
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, n("common.cancel")), a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!(e.selectedItems.length > f.a.POLICY_MEMBER)) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return Object(p.f)(), t.abrupt("return");
                                                case 3:
                                                    return t.next = 5, h(e.selectedItems);
                                                case 5:
                                                    _.close();
                                                case 6:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, n("common.confirm")))
                        }), {
                            inTenantRange: !0,
                            excludeAdditionalUser: !0
                        });
                    return Object(r.useEffect)((function() {
                        v()
                    }), []), a.a.createElement("div", {
                        className: "settings_cover"
                    }, a.a.createElement("div", {
                        className: "settings_header"
                    }, a.a.createElement("em", {
                        className: "title"
                    }, m.policyName)), a.a.createElement("div", {
                        className: "tab_cover"
                    }, a.a.createElement(Z, Object.assign({}, t)), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_point",
                        onClick: function() {
                            return _.open()
                        }
                    }, n("policy.member.add.btn")))), a.a.createElement("div", {
                        className: "lw_table tb_security_cols_head tb_service_member"
                    }, a.a.createElement("div", {
                        className: "lw_tr thead"
                    }, a.a.createElement("div", {
                        className: "lw_th profile"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, "profile")), a.a.createElement("div", {
                        className: "lw_th user"
                    }, n("policy.member.table.lbl.name")), a.a.createElement("div", {
                        className: "lw_th team"
                    }, n("policy.member.table.lbl.org")), a.a.createElement("div", {
                        className: "lw_th authority"
                    }, n("policy.member.table.lbl.auth")))), a.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_security_cols tb_service_member"
                    }, d && a.a.createElement("div", {
                        className: "lw_tr empty"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(l.h, {
                        icon: "data",
                        title: n("policy.member.table.empty.tit"),
                        desc: n("policy.member.table.empty.desc")
                    }))), y && i.members.map((function(e) {
                        return a.a.createElement("div", {
                            className: "lw_tr",
                            key: e.id
                        }, a.a.createElement("div", {
                            className: "lw_td profile"
                        }, a.a.createElement("span", {
                            className: "thumb_cover"
                        }, a.a.createElement("img", {
                            src: e.photoUrl,
                            alt: e.name
                        }))), a.a.createElement("div", {
                            className: "lw_td user"
                        }, a.a.createElement("strong", {
                            className: "name"
                        }, e.name, a.a.createElement("span", {
                            className: "en_name"
                        }, e.i18nName), "RESIGN" === e.status && a.a.createElement("span", {
                            className: "label_remove"
                        }, "(", n("common.mmbr.remove"), ")")), a.a.createElement("span", {
                            className: "email"
                        }, e.accountId)), a.a.createElement("div", {
                            className: "lw_td team"
                        }, a.a.createElement("span", {
                            className: "team_name"
                        }, e.orgUnitName), a.a.createElement("span", {
                            className: "position"
                        }, e.positionName)), a.a.createElement("div", {
                            className: "lw_td authority"
                        }, a.a.createElement("strong", {
                            className: "title"
                        }, n("policy.member.table.lbl.auth")), a.a.createElement("div", {
                            className: "task"
                        }, a.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: b(e)
                        }, n("policy.member.table.delete.btn")))))
                    })))))
                },
                me = function(e) {
                    var t, n, r = e.tabProps,
                        l = Object(s.a)().t,
                        c = R(),
                        o = c.data,
                        i = o.detail,
                        u = o.networkZones,
                        m = o.authorities,
                        d = c.changeEditMode,
                        f = i;
                    return a.a.createElement("div", {
                        className: "settings_cover"
                    }, a.a.createElement("div", {
                        className: "settings_header"
                    }, a.a.createElement("em", {
                        className: "title"
                    }, f.policyName)), a.a.createElement("div", {
                        className: "tab_cover"
                    }, a.a.createElement(Z, Object.assign({}, r)), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            return d(!0)
                        }
                    }, l("policy.edit.btn")))), a.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, a.a.createElement("div", {
                        className: "security_service_cover"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, l("policy.detail.header.overview")), a.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.name")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, f.policyName)))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.desc")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "text_cover"
                    }, f.policyDesc)))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.member")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, "ALL" === f.type && a.a.createElement("span", {
                        className: "text_cover"
                    }, l("policy.detail.value.member")), "USER" === f.type && a.a.createElement("span", {
                        className: "text_cover"
                    }, l("policy.detail.value.allmember")))))), a.a.createElement("h4", {
                        className: "sub_title"
                    }, l("policy.detail.header.setting")), a.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.networkzone")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("ul", {
                        className: "option_list"
                    }, a.a.createElement("li", null, !f.networkZoneSeq && a.a.createElement("span", {
                        className: "option"
                    }, l("policy.detail.value.allnetworkzone")), f.networkZoneSeq && a.a.createElement("span", {
                        className: "option"
                    }, null === (t = u.find((function(e) {
                        return e.zoneSeq === f.networkZoneSeq
                    }))) || void 0 === t ? void 0 : t.zoneName))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.login")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("ul", {
                        className: "option_list"
                    }, a.a.createElement("li", null, a.a.createElement("span", {
                        className: "option"
                    }, l("policy.detail.lbl.loginclient.pc"), " ", a.a.createElement("em", {
                        className: "selected_option"
                    }, V(f.pcLoginType)))), a.a.createElement("li", null, a.a.createElement("span", {
                        className: "option"
                    }, l("policy.detail.lbl.client.mobile"), " ", a.a.createElement("em", {
                        className: "selected_option"
                    }, V(f.mobileLoginType)), " "))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.service")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("ul", {
                        className: "option_list"
                    }, a.a.createElement("li", null, a.a.createElement("span", {
                        className: "option"
                    }, null === (n = m.find((function(e) {
                        return e.templateId === String(f.templateId)
                    }))) || void 0 === n ? void 0 : n.templateName))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, l("policy.detail.lbl.file")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("ul", {
                        className: "option_list"
                    }, a.a.createElement("li", null, a.a.createElement("span", {
                        className: "option"
                    }, l("policy.detail.lbl.fileclient.pcweb"), " ", a.a.createElement("em", {
                        className: "selected_option"
                    }, G(f.enablePcWebUpDownload)))), a.a.createElement("li", null, a.a.createElement("span", {
                        className: "option"
                    }, l("policy.detail.lbl.fileclient.pcapp"), " ", a.a.createElement("em", {
                        className: "selected_option"
                    }, G(f.enablePcAppUpDownload)))), a.a.createElement("li", null, a.a.createElement("span", {
                        className: "option"
                    }, l("policy.detail.lbl.fileclient.mobileapp"), " ", a.a.createElement("em", {
                        className: "selected_option"
                    }, G(f.enableMobileUpDownload)))))))))))
                };

            function de(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return fe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function fe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var pe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                ye = function() {
                    var e = R(),
                        t = e.data.detail,
                        n = e.isEditMode,
                        l = e.checkDataChanged,
                        c = e.changeEditMode,
                        o = de(Object(r.useState)("DETAIL"), 2),
                        i = o[0],
                        u = o[1],
                        s = {
                            selectedTab: i,
                            onClickTab: function(e) {
                                return pe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, l();
                                            case 2:
                                                c(!1), u(e);
                                            case 4:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        };
                    return Object(r.useEffect)((function() {
                        u("DETAIL")
                    }), [t]), "MEMBER" === i ? a.a.createElement(se, {
                        tabProps: s
                    }) : n ? a.a.createElement(le, {
                        tabProps: s
                    }) : a.a.createElement(me, {
                        tabProps: s
                    })
                },
                ve = n(1714),
                be = n(1947),
                he = n(142);

            function Ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ge(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ge(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var we = {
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
                },
                Ne = function(e) {
                    var t = e.data,
                        n = e.index,
                        l = e.selected,
                        c = e.onClickItem,
                        i = e.onClickRemove,
                        u = e.onDragStart,
                        m = e.onDrop,
                        d = Object(s.a)().t,
                        f = Ee(Object(r.useState)(!1), 2),
                        p = f[0],
                        y = f[1],
                        v = Object(r.useRef)(null),
                        b = Object(he.d)((function(e) {
                            var t, n = e.target;
                            n instanceof Node && ((null === (t = v.current) || void 0 === t ? void 0 : t.contains(n)) || y(!1))
                        })),
                        h = Ee(Object(ve.e)(), 1)[0],
                        E = Ee(Object(r.useState)(null), 2),
                        g = E[0],
                        w = E[1];
                    return a.a.createElement(ve.d, {
                        tag: "li",
                        className: o()("item", {
                            selected: l
                        }),
                        onDragDrop: function() {
                            g && (m({
                                type: g,
                                index: n
                            }), w(null))
                        },
                        onDragLeave: function() {
                            return w(null)
                        }
                    }, h && a.a.createElement(a.a.Fragment, null, a.a.createElement(ve.d, {
                        tag: "div",
                        style: we.upper,
                        onDragEnter: function() {
                            return w("UPPER")
                        }
                    }), a.a.createElement(ve.d, {
                        tag: "div",
                        style: we.lower,
                        onDragEnter: function() {
                            return w("LOWER")
                        }
                    })), a.a.createElement(ve.c, {
                        tag: "span",
                        className: "drag_handle",
                        onDragStart: function() {
                            u({
                                name: t.policyName,
                                index: n
                            })
                        }
                    }, a.a.createElement("span", {
                        className: "cst_tooltip"
                    }, d("policy.list.tooltip"))), a.a.createElement("a", {
                        href: "#",
                        className: "authority_name",
                        onClick: function(e) {
                            e.preventDefault(), c(t)
                        }
                    }, a.a.createElement("span", {
                        className: "order_count"
                    }, t.priority), t.policyName), a.a.createElement("button", {
                        type: "button",
                        className: "btn_context",
                        ref: v,
                        onClick: function() {
                            y((function(e) {
                                return !e
                            }))
                        }
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, "menu")), p && a.a.createElement("div", {
                        className: "ly_context",
                        style: {
                            display: "block",
                            top: "100%"
                        },
                        ref: b
                    }, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement("a", {
                        href: "#",
                        onClick: function(e) {
                            e.preventDefault(), y(!1), i(t)
                        }
                    }, d("policy.more.delete.btn"))))))
                };

            function _e(e) {
                return function(e) {
                    if (Array.isArray(e)) return Se(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || xe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || xe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xe(e, t) {
                if (e) {
                    if ("string" == typeof e) return Se(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Se(e, t) : void 0
                }
            }

            function Se(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var je = function(e) {
                var t = e.title,
                    n = e.listData,
                    l = e.selectedPolicyNo,
                    c = e.onSelect,
                    o = e.onRemove,
                    i = e.onChangeList,
                    u = Oe(Object(r.useState)(null), 2),
                    s = u[0],
                    m = u[1],
                    d = Object(r.useRef)(null),
                    f = function(e) {
                        c(e)
                    },
                    p = function(e) {
                        o(e)
                    },
                    y = function(e) {
                        var t = e.name,
                            n = e.index;
                        d.current = n, m({
                            name: t
                        })
                    },
                    v = function(e) {
                        var t = e.type,
                            r = e.index,
                            a = d.current,
                            l = r;
                        if (null !== a) {
                            "LOWER" === t && l++;
                            var c = _e(n);
                            c.splice(l, 0, n[a]), l <= a && a++, c.splice(a, 1), i(c)
                        }
                    };
                return a.a.createElement(ve.b, null, s && a.a.createElement(be.a, {
                    name: s.name
                }), a.a.createElement("span", {
                    className: "category_title"
                }, t), a.a.createElement("ul", {
                    className: "authority_list"
                }, n.map((function(e, t) {
                    return a.a.createElement(Ne, {
                        key: e.policyNo,
                        index: t,
                        data: e,
                        selected: e.policyNo === l,
                        onClickItem: f,
                        onClickRemove: p,
                        onDragStart: y,
                        onDrop: v
                    })
                }))))
            };

            function Ae(e) {
                return function(e) {
                    if (Array.isArray(e)) return ke(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ke(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ke(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ke(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Le = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                Ce = function(e) {
                    var t = e.onClickAdd,
                        n = Object(s.a)().t,
                        l = R(),
                        c = l.data,
                        o = c.list,
                        i = c.selectedPolicyNo,
                        u = l.changeEditMode,
                        m = l.checkDataChanged,
                        d = l.movePolicy,
                        f = l.removePolicy,
                        p = l.selectPolicy,
                        y = o,
                        v = Object(r.useMemo)((function() {
                            return {
                                userTypeList: y.filter((function(e) {
                                    return "USER" === e.type
                                })),
                                allTypeList: y.filter((function(e) {
                                    return "ALL" === e.type
                                }))
                            }
                        }), [y]),
                        b = function(e) {
                            return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, m();
                                        case 2:
                                            p(e.policyNo), u(!1);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        h = function(e) {
                            return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, m();
                                        case 2:
                                            Object($.c)({
                                                type: "alert",
                                                title: n("policy.alert.delete.confirm.tit"),
                                                description: n("policy.alert.delete.confirm.desc"),
                                                onConfirm: function() {
                                                    return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                        return regeneratorRuntime.wrap((function(t) {
                                                            for (;;) switch (t.prev = t.next) {
                                                                case 0:
                                                                    return $.c.close(), t.next = 3, f(e.policyNo);
                                                                case 3:
                                                                    Object(E.a)(n("policy.toast.delete")), u(!1);
                                                                case 5:
                                                                case "end":
                                                                    return t.stop()
                                                            }
                                                        }), t)
                                                    })))
                                                },
                                                onCancel: $.c.close
                                            });
                                        case 3:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        g = function(e) {
                            return function(t) {
                                return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    var r;
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.next = 2, m();
                                            case 2:
                                                r = "USER" === e ? [].concat(Ae(t), Ae(v.allTypeList)) : [].concat(Ae(v.userTypeList), Ae(t)), d(r);
                                            case 4:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n)
                                })))
                            }
                        };
                    return a.a.createElement("div", {
                        className: "authority_cover policy_list_cover"
                    }, a.a.createElement("div", {
                        className: "btn_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn btn_add_authority",
                        onClick: t
                    }, n("policy.add.btn"))), a.a.createElement(je, {
                        title: n("policy.list.header.member"),
                        listData: v.userTypeList,
                        selectedPolicyNo: i,
                        onSelect: b,
                        onRemove: h,
                        onChangeList: g("USER")
                    }), a.a.createElement(je, {
                        title: n("policy.list.header.all"),
                        listData: v.allTypeList,
                        selectedPolicyNo: i,
                        onSelect: b,
                        onRemove: h,
                        onChangeList: g("ALL")
                    }))
                };

            function Pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = l.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Re(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ie = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, l) {
                    function c(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, o)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };

            function De() {
                var e = this,
                    t = Object(s.a)().t,
                    n = Object(m.e)().ui.view,
                    c = R(),
                    i = c.data,
                    v = c.checkDataChanged,
                    b = Pe(Object(r.useState)(!0), 2),
                    h = b[0],
                    E = b[1],
                    g = Pe(Object(r.useState)(!1), 2),
                    w = g[0],
                    N = g[1],
                    _ = !u.a.isEmpty(i) && 0 === i.list.length,
                    O = function() {
                        return Ie(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, v();
                                    case 2:
                                        if (!(i.list.length >= f.a.POLICY)) {
                                            e.next = 5;
                                            break
                                        }
                                        return Object(p.e)(), e.abrupt("return");
                                    case 5:
                                        N(!0);
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };
                return a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: t("gnb.security")
                    }]
                }, a.a.createElement(d.b, {
                    title: t("lnb.security.accesspolicy"),
                    className: "security fix_layout",
                    supportsSmallView: !1,
                    tabs: n === m.d.SMALL ? [] : y.a,
                    onLeave: function(t) {
                        return Ie(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, v();
                                    case 2:
                                        t();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, !u.a.isEmpty(i) && a.a.createElement(a.a.Fragment, null, _ ? a.a.createElement("div", {
                    className: "security_view"
                }, a.a.createElement(l.h, {
                    icon: "data",
                    title: t("policy.emptytxt.tit"),
                    desc: t("policy.emptytxt.desc")
                }, a.a.createElement(l.d, {
                    label: t("policy.add.btn"),
                    onClick: O
                }))) : a.a.createElement("div", {
                    className: o()("security_view", {
                        tree_view: h,
                        tree_hide: !h
                    })
                }, a.a.createElement("button", {
                    type: "button",
                    className: o()("btn_fold_side", {
                        open: !h
                    }),
                    onClick: function() {
                        return E((function(e) {
                            return !e
                        }))
                    }
                }, a.a.createElement("i", {
                    className: "tooltip"
                }, t(h ? "common.tooltip.hide" : "common.tooltip.show"))), a.a.createElement(Ce, {
                    onClickAdd: O
                }), a.a.createElement(ye, null)))), w && a.a.createElement(z, {
                    onClose: function() {
                        N(!1)
                    }
                }))
            }

            function Te() {
                return a.a.createElement(I, null, a.a.createElement(De, null))
            }
        }
    }
]);
//# sourceMappingURL=1209.20b4a003e2aae4b5678b.js.map