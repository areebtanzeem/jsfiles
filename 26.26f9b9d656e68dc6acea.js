(window.webpackJsonp = window.webpackJsonp || []).push([
    [26], {
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            })), n.d(t, "c", (function() {
                return v
            })), n.d(t, "d", (function() {
                return O
            })), n.d(t, "b", (function() {
                return s
            })), n.d(t, "e", (function() {
                return u
            }));
            var r = n(0),
                a = n.n(r),
                o = n(7);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var i = Object(r.createContext)([null, o.noop, !0, o.noop]),
                s = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        o = l(Object(r.useState)(null), 2),
                        c = o[0],
                        s = o[1],
                        u = l(Object(r.useState)(!0), 2),
                        m = u[0],
                        f = u[1],
                        d = Object(r.useRef)(!1);
                    return Object(r.useEffect)((function() {
                        var e = function(e) {
                                d.current && e.cancelable && e.preventDefault()
                            },
                            t = document.body;
                        return t.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                t.removeEventListener("touchmove", e)
                            }
                    }), []), Object(r.useEffect)((function() {
                        d.current = !!c
                    }), [!!c]), Object(r.useEffect)((function() {
                        if (c) {
                            var e = function(e) {
                                    var t, n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                        r = n.clientX,
                                        a = n.clientY;
                                    s((function(e) {
                                        return e ? Object.assign(Object.assign({}, e), {
                                            currX: r,
                                            currY: a
                                        }) : null
                                    }))
                                },
                                t = function() {
                                    setTimeout((function() {
                                        return s(null)
                                    }), 0)
                                },
                                n = document.body;
                            return n.classList.add("unselectable"), n.addEventListener("mousemove", e), n.addEventListener("touchmove", e), n.addEventListener("mouseup", t), n.addEventListener("touchend", t),
                                function() {
                                    n.classList.remove("unselectable"), n.removeEventListener("mousemove", e), n.removeEventListener("touchmove", e), n.removeEventListener("mouseup", t), n.removeEventListener("touchend", t)
                                }
                        }
                    }), [!!c]), a.a.createElement(i.Provider, {
                        value: [c, s, m, f]
                    }, t ? t(c) : n)
                };

            function u() {
                return Object(r.useContext)(i)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var d = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                b = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        o = e.onDragEnter,
                        l = e.onDragLeave,
                        c = e.onDragDrop,
                        i = e.id,
                        s = void 0 === i ? "" : i,
                        f = d(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        b = m(u(), 2),
                        p = b[0],
                        h = b[1],
                        y = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = r.clientX,
                                o = r.clientY;
                            h({
                                id: s,
                                initX: a,
                                initY: o,
                                currX: a,
                                currY: o
                            })
                        },
                        v = m(Object(r.useState)(!1), 2),
                        g = v[0],
                        E = v[1],
                        j = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (j.current) {
                            if (!p) {
                                if (!g) return;
                                return E(!1), void(c && c())
                            }
                            if (p.id === s) {
                                var e = j.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    a = e.width;
                                if (p.currX >= n && p.currX <= n + a && p.currY >= t && p.currY <= t + r) {
                                    if (g) return;
                                    return E(!0), void(o && o())
                                }
                                g && (E(!1), l && l())
                            }
                        }
                    }), [p, s]), a.a.createElement(t, Object.assign(Object.assign({}, f), {
                        onMouseDown: y,
                        onTouchStart: y,
                        draggable: !1,
                        ref: j
                    }))
                };

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var y = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                v = function(e) {
                    var t = e.tag,
                        n = e.id,
                        r = void 0 === n ? "" : n,
                        o = e.onDragStart,
                        l = y(e, ["tag", "id", "onDragStart"]),
                        c = p(u(), 2)[1],
                        i = function(e) {
                            var t;
                            null == o || o(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = n.clientX,
                                l = n.clientY;
                            c({
                                id: r,
                                initX: a,
                                initY: l,
                                currX: a,
                                currY: l
                            })
                        };
                    return a.a.createElement(t, Object.assign(Object.assign({}, l), {
                        onMouseDown: i,
                        onTouchStart: i,
                        draggable: !1
                    }))
                };

            function g(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var j = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                O = function(e) {
                    var t = e.tag,
                        n = e.onDragEnter,
                        o = e.onDragLeave,
                        l = e.onDragDrop,
                        c = e.id,
                        i = void 0 === c ? "" : c,
                        s = j(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        m = g(u(), 4),
                        f = m[0],
                        d = m[3],
                        b = g(Object(r.useState)(!1), 2),
                        p = b[0],
                        h = b[1],
                        y = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (y.current) {
                            if (!f) {
                                if (!p) return;
                                return h(!1), void(l && l())
                            }
                            var e = y.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                a = e.height,
                                c = e.width;
                            if (f.currX >= r && f.currX <= r + c && f.currY >= t && f.currY <= t + a) {
                                if (d(f.id === i), f.id !== i) return;
                                if (p) return;
                                return h(!0), void(n && n())
                            }
                            f.id === i && p && (h(!1), o && o())
                        }
                    }), [f, i]), a.a.createElement(t, Object.assign(Object.assign({}, s), {
                        ref: y
                    }))
                }
        },
        1716: function(e, t, n) {
            "use strict";
            var r = n(1708),
                a = n(4),
                o = {
                    board: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    message: {
                        type: r.d.SOME_FREE
                    },
                    "message-folder": {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.DRIVE]
                    },
                    calendar: {
                        type: r.d.SOME_FREE
                    },
                    contact: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: r.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: r.d.ALL_FREE
                    },
                    drive: {
                        type: r.d.ALL_FREE
                    },
                    form: {
                        type: r.d.SOME_FREE
                    },
                    bot: {
                        type: r.d.SOME_FREE
                    },
                    template: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "video-conference": {
                        type: r.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(r.e)({
                    freePlanInfo: o
                })
            }
        },
        1939: function(e, t, n) {
            "use strict";
            n.d(t, "d", (function() {
                return c
            })), n.d(t, "g", (function() {
                return i
            })), n.d(t, "f", (function() {
                return s
            })), n.d(t, "b", (function() {
                return u
            })), n.d(t, "e", (function() {
                return m
            })), n.d(t, "a", (function() {
                return f
            })), n.d(t, "c", (function() {
                return d
            }));
            var r = n(0),
                a = n.n(r),
                o = n(1691),
                l = n(2059),
                c = [{
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.general.tabtit")
                    })),
                    link: "/service/form/settings"
                }, {
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.template.tabtit")
                    })),
                    link: "/service/form/template"
                }, {
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.delegatewriter.tabtit")
                    })),
                    link: "/service/form/delegation"
                }, {
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.formlist.tabtit")
                    })),
                    link: "/service/form/monitoring"
                }],
                i = [{
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.general.tabtit")
                    })),
                    link: "/popup/service/form/settings"
                }, {
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.template.tabtit")
                    })),
                    link: "/popup/service/form/template"
                }, {
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.delegatewriter.tabtit")
                    })),
                    link: "/popup/service/form/delegation"
                }, {
                    label: a.a.createElement(o.a, null, (function(e) {
                        return e("form.formlist.tabtit")
                    })),
                    link: "/popup/service/form/monitoring"
                }],
                s = 50,
                u = 10,
                m = {
                    ko_KR: "ko",
                    ja_JP: "ja",
                    en_US: "en",
                    zh_CN: "zh_CN",
                    zh_TW: "zh_TW"
                },
                f = 20,
                d = Object(l.c)([
                    [0, "none"],
                    [1, "month"],
                    [3, "month"],
                    [6, "month"],
                    [1, "year"],
                    [2, "year"],
                    [3, "year"],
                    [5, "year"],
                    [10, "year"]
                ], (function(e, t) {
                    switch (t) {
                        case "none":
                            return "Unlimited";
                        case "month":
                            return 1 === e ? "1 month" : "".concat(e, " months");
                        case "year":
                            return 1 === e ? "1 year" : "".concat(e, " years");
                        default:
                            return
                    }
                }))
        },
        1947: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                c = n(215),
                i = n(1714);

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var m = function(e) {
                var t = e.name,
                    n = e.imgSrc,
                    r = s(Object(i.e)(), 3),
                    o = r[0],
                    u = r[2];
                if (!o) return null;
                var m = o.initX,
                    f = o.initY,
                    d = o.currX,
                    b = o.currY,
                    p = {
                        display: "block",
                        position: "fixed",
                        pointerEvents: "none",
                        top: f,
                        left: m,
                        transform: "translate(".concat(d - m, "px, ").concat(b - f, "px)")
                    };
                return a.a.createElement(c.a, {
                    className: l()("ly_drag_move", {
                        error: !u
                    }),
                    style: p
                }, t ? a.a.createElement("span", {
                    className: "drag_item"
                }, t) : a.a.createElement("img", {
                    src: n,
                    alt: ""
                }))
            };
            t.a = m
        },
        1961: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var r = n(85),
                a = n.n(r),
                o = n(42);

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function i(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, s(r.key), r)
                }
            }

            function s(e) {
                var t = function(e, t) {
                    if ("object" != l(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != l(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == l(t) ? t : t + ""
            }

            function u(e, t) {
                return (u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function m(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = d(e);
                    if (t) {
                        var a = d(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return f(this, n)
                }
            }

            function f(e, t) {
                if (t && ("object" == l(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function d(e) {
                return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var b = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                p = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                h = function(e) {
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
                        }), t && u(e, t)
                    }(l, e);
                    var t, n, r, o = m(l);

                    function l() {
                        return c(this, l), o.apply(this, arguments)
                    }
                    return t = l, (n = [{
                        key: "fetchFormList",
                        value: function(e) {
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.get("/v2/managerapi/forms", {
                                                params: Object.assign(Object.assign({}, e), {
                                                    excludeNotProgressed: !1
                                                }),
                                                paramsSerializer: function(e) {
                                                    return a.a.stringify(e)
                                                }
                                            });
                                        case 2:
                                            return n = t.sent, r = n.data, t.abrupt("return", r);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "delegateForm",
                        value: function(e) {
                            return this.post("/v2/managerapi/entrust", e)
                        }
                    }, {
                        key: "getDelegationHistory",
                        value: function(e) {
                            return this.get("/v2/managerapi/entrust/history", {
                                params: e
                            }).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "searchContact",
                        value: function(e) {
                            var t = e.query,
                                n = p(e, ["query"]);
                            return this.get("/v2/managerapi/contact/search?query=".concat(encodeURIComponent(t)), {
                                params: n
                            }).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "createTemplate",
                        value: function() {
                            return this.post("/v2/managerapi/template")
                        }
                    }]) && i(t.prototype, n), r && i(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), l
                }(o.a);
            h.servicePath = "/form";
            var y, v = h;
            ! function(e) {
                e.NONE = "none", e.PARENT = "parent", e.CHILD = "child"
            }(y || (y = {}));
            var g = new v;
            t.b = g
        },
        1984: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return o
            }));
            var r = n(139),
                a = n(44);

            function o() {
                var e = Object(r.a)().t,
                    t = function(t) {
                        var n = e("form.alert.error.fail");
                        switch (t) {
                            case "NOT_EXISTS_FORM":
                            case "NOT_EXISTS_TEMPLATE":
                                n = e("form.alert.error.noform");
                                break;
                            case "NO_PERMISSION_TO_ACCESS_RESOURCES":
                                n = e("form.alert.error.auth");
                                break;
                            case "INVALID_SEARCH_FORM_PARAMETER":
                                n = e("form.alert.error.search");
                                break;
                            case "RESTRICTED_MANAGER_BLOCK_EXTENSION":
                                n = e("form.alert.error.filetype");
                                break;
                            case "RESTRICTED_FREE_PLAN":
                                n = e("form.alert.error.liteplan");
                                break;
                            case "SAME_DELEGATED_USER":
                                n = e("form.alert.error.delegation");
                                break;
                            case "CANNOT_CHANGE_USING_SETTING":
                                n = e("form.alert.error.minimumtemplate");
                                break;
                            case "OVER_MAX_TEMPLATE_COUNT":
                                n = e("form.alert.error.excesstemplate");
                                break;
                            case "NOT_SUPPORTED_FOR_EXT_FORM":
                                n = e("form.alert.error.externalform");
                                break;
                            case "SEARCH_START_DATE_IS_GREATER_THAN_END_DATE":
                                n = e("form.formlist.alert.daterange");
                                break;
                            case "INVALID_SEARCH_FORM_TITLE":
                                n = e("form.formlist.alert.minimum");
                                break;
                            case "NOT_EXISTS_USER":
                                n = e("form.alert.error.notexistuser")
                        }
                        return n
                    };
                return {
                    errorHandler: function(e, n) {
                        var r = e.response,
                            o = (r = void 0 === r ? {} : r).data,
                            l = (o = void 0 === o ? {} : o).code;
                        Object(a.d)(e) || Object(a.c)((function() {
                            return {
                                type: "alert",
                                title: t(l),
                                onConfirm: function() {
                                    n && n(), a.c.close()
                                }
                            }
                        }))
                    }
                }
            }
        },
        2047: function(e, t, n) {
            var r = {
                "./af": 1787,
                "./af.js": 1787,
                "./ar": 1788,
                "./ar-dz": 1789,
                "./ar-dz.js": 1789,
                "./ar-kw": 1790,
                "./ar-kw.js": 1790,
                "./ar-ly": 1791,
                "./ar-ly.js": 1791,
                "./ar-ma": 1792,
                "./ar-ma.js": 1792,
                "./ar-ps": 1793,
                "./ar-ps.js": 1793,
                "./ar-sa": 1794,
                "./ar-sa.js": 1794,
                "./ar-tn": 1795,
                "./ar-tn.js": 1795,
                "./ar.js": 1788,
                "./az": 1796,
                "./az.js": 1796,
                "./be": 1797,
                "./be.js": 1797,
                "./bg": 1798,
                "./bg.js": 1798,
                "./bm": 1799,
                "./bm.js": 1799,
                "./bn": 1800,
                "./bn-bd": 1801,
                "./bn-bd.js": 1801,
                "./bn.js": 1800,
                "./bo": 1802,
                "./bo.js": 1802,
                "./br": 1803,
                "./br.js": 1803,
                "./bs": 1804,
                "./bs.js": 1804,
                "./ca": 1805,
                "./ca.js": 1805,
                "./cs": 1806,
                "./cs.js": 1806,
                "./cv": 1807,
                "./cv.js": 1807,
                "./cy": 1808,
                "./cy.js": 1808,
                "./da": 1809,
                "./da.js": 1809,
                "./de": 1810,
                "./de-at": 1811,
                "./de-at.js": 1811,
                "./de-ch": 1812,
                "./de-ch.js": 1812,
                "./de.js": 1810,
                "./dv": 1813,
                "./dv.js": 1813,
                "./el": 1814,
                "./el.js": 1814,
                "./en-au": 1815,
                "./en-au.js": 1815,
                "./en-ca": 1816,
                "./en-ca.js": 1816,
                "./en-gb": 1817,
                "./en-gb.js": 1817,
                "./en-ie": 1818,
                "./en-ie.js": 1818,
                "./en-il": 1819,
                "./en-il.js": 1819,
                "./en-in": 1820,
                "./en-in.js": 1820,
                "./en-nz": 1821,
                "./en-nz.js": 1821,
                "./en-sg": 1822,
                "./en-sg.js": 1822,
                "./eo": 1823,
                "./eo.js": 1823,
                "./es": 1824,
                "./es-do": 1825,
                "./es-do.js": 1825,
                "./es-mx": 1826,
                "./es-mx.js": 1826,
                "./es-us": 1827,
                "./es-us.js": 1827,
                "./es.js": 1824,
                "./et": 1828,
                "./et.js": 1828,
                "./eu": 1829,
                "./eu.js": 1829,
                "./fa": 1830,
                "./fa.js": 1830,
                "./fi": 1831,
                "./fi.js": 1831,
                "./fil": 1832,
                "./fil.js": 1832,
                "./fo": 1833,
                "./fo.js": 1833,
                "./fr": 1834,
                "./fr-ca": 1835,
                "./fr-ca.js": 1835,
                "./fr-ch": 1836,
                "./fr-ch.js": 1836,
                "./fr.js": 1834,
                "./fy": 1837,
                "./fy.js": 1837,
                "./ga": 1838,
                "./ga.js": 1838,
                "./gd": 1839,
                "./gd.js": 1839,
                "./gl": 1840,
                "./gl.js": 1840,
                "./gom-deva": 1841,
                "./gom-deva.js": 1841,
                "./gom-latn": 1842,
                "./gom-latn.js": 1842,
                "./gu": 1843,
                "./gu.js": 1843,
                "./he": 1844,
                "./he.js": 1844,
                "./hi": 1845,
                "./hi.js": 1845,
                "./hr": 1846,
                "./hr.js": 1846,
                "./hu": 1847,
                "./hu.js": 1847,
                "./hy-am": 1848,
                "./hy-am.js": 1848,
                "./id": 1849,
                "./id.js": 1849,
                "./is": 1850,
                "./is.js": 1850,
                "./it": 1851,
                "./it-ch": 1852,
                "./it-ch.js": 1852,
                "./it.js": 1851,
                "./ja": 1853,
                "./ja.js": 1853,
                "./jv": 1854,
                "./jv.js": 1854,
                "./ka": 1855,
                "./ka.js": 1855,
                "./kk": 1856,
                "./kk.js": 1856,
                "./km": 1857,
                "./km.js": 1857,
                "./kn": 1858,
                "./kn.js": 1858,
                "./ko": 1859,
                "./ko.js": 1859,
                "./ku": 1860,
                "./ku-kmr": 1861,
                "./ku-kmr.js": 1861,
                "./ku.js": 1860,
                "./ky": 1862,
                "./ky.js": 1862,
                "./lb": 1863,
                "./lb.js": 1863,
                "./lo": 1864,
                "./lo.js": 1864,
                "./lt": 1865,
                "./lt.js": 1865,
                "./lv": 1866,
                "./lv.js": 1866,
                "./me": 1867,
                "./me.js": 1867,
                "./mi": 1868,
                "./mi.js": 1868,
                "./mk": 1869,
                "./mk.js": 1869,
                "./ml": 1870,
                "./ml.js": 1870,
                "./mn": 1871,
                "./mn.js": 1871,
                "./mr": 1872,
                "./mr.js": 1872,
                "./ms": 1873,
                "./ms-my": 1874,
                "./ms-my.js": 1874,
                "./ms.js": 1873,
                "./mt": 1875,
                "./mt.js": 1875,
                "./my": 1876,
                "./my.js": 1876,
                "./nb": 1877,
                "./nb.js": 1877,
                "./ne": 1878,
                "./ne.js": 1878,
                "./nl": 1879,
                "./nl-be": 1880,
                "./nl-be.js": 1880,
                "./nl.js": 1879,
                "./nn": 1881,
                "./nn.js": 1881,
                "./oc-lnc": 1882,
                "./oc-lnc.js": 1882,
                "./pa-in": 1883,
                "./pa-in.js": 1883,
                "./pl": 1884,
                "./pl.js": 1884,
                "./pt": 1885,
                "./pt-br": 1886,
                "./pt-br.js": 1886,
                "./pt.js": 1885,
                "./ro": 1887,
                "./ro.js": 1887,
                "./ru": 1888,
                "./ru.js": 1888,
                "./sd": 1889,
                "./sd.js": 1889,
                "./se": 1890,
                "./se.js": 1890,
                "./si": 1891,
                "./si.js": 1891,
                "./sk": 1892,
                "./sk.js": 1892,
                "./sl": 1893,
                "./sl.js": 1893,
                "./sq": 1894,
                "./sq.js": 1894,
                "./sr": 1895,
                "./sr-cyrl": 1896,
                "./sr-cyrl.js": 1896,
                "./sr.js": 1895,
                "./ss": 1897,
                "./ss.js": 1897,
                "./sv": 1898,
                "./sv.js": 1898,
                "./sw": 1899,
                "./sw.js": 1899,
                "./ta": 1900,
                "./ta.js": 1900,
                "./te": 1901,
                "./te.js": 1901,
                "./tet": 1902,
                "./tet.js": 1902,
                "./tg": 1903,
                "./tg.js": 1903,
                "./th": 1904,
                "./th.js": 1904,
                "./tk": 1905,
                "./tk.js": 1905,
                "./tl-ph": 1906,
                "./tl-ph.js": 1906,
                "./tlh": 1907,
                "./tlh.js": 1907,
                "./tr": 1908,
                "./tr.js": 1908,
                "./tzl": 1909,
                "./tzl.js": 1909,
                "./tzm": 1910,
                "./tzm-latn": 1911,
                "./tzm-latn.js": 1911,
                "./tzm.js": 1910,
                "./ug-cn": 1912,
                "./ug-cn.js": 1912,
                "./uk": 1913,
                "./uk.js": 1913,
                "./ur": 1914,
                "./ur.js": 1914,
                "./uz": 1915,
                "./uz-latn": 1916,
                "./uz-latn.js": 1916,
                "./uz.js": 1915,
                "./vi": 1917,
                "./vi.js": 1917,
                "./x-pseudo": 1918,
                "./x-pseudo.js": 1918,
                "./yo": 1919,
                "./yo.js": 1919,
                "./zh-cn": 1920,
                "./zh-cn.js": 1920,
                "./zh-hk": 1921,
                "./zh-hk.js": 1921,
                "./zh-mo": 1922,
                "./zh-mo.js": 1922,
                "./zh-tw": 1923,
                "./zh-tw.js": 1923
            };

            function a(e) {
                var t = o(e);
                return n(t)
            }

            function o(e) {
                if (!n.o(r, e)) {
                    var t = new Error("Cannot find module '" + e + "'");
                    throw t.code = "MODULE_NOT_FOUND", t
                }
                return r[e]
            }
            a.keys = function() {
                return Object.keys(r)
            }, a.resolve = o, e.exports = a, a.id = 2047
        },
        2059: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return o
            })), n.d(t, "a", (function() {
                return l
            })), n.d(t, "c", (function() {
                return f
            })), n.d(t, "d", (function() {
                return E
            }));
            var r = n(10),
                a = function(e, t) {
                    return Object.values(t).find((function(t) {
                        return String(t.value) === String(e)
                    }))
                },
                o = function(e, t) {
                    var n = a(e, t);
                    return n && r.a.t(n.labelKey, n.labelInterpolation)
                },
                l = function(e, t) {
                    if (e === t.none.value) return Number.MAX_SAFE_INTEGER;
                    var n = a(e, t);
                    return null == n ? void 0 : n.days
                };

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function i(e, t, n) {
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

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var m = function(e, t) {
                    switch (t) {
                        case "none":
                            return 0;
                        case "month":
                            return 30 * e;
                        case "year":
                            return 365 * e;
                        default:
                            return
                    }
                },
                f = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m;
                    return e.reduce((function(e, n) {
                        var r = s(n, 2),
                            a = r[0],
                            o = r[1];
                        switch (o) {
                            case "none":
                                return Object.assign(Object.assign({}, e), {
                                    none: {
                                        labelKey: "mobilesecurity.restriction.storeperiod.opn.none",
                                        value: t(a, o),
                                        days: m(a, o)
                                    }
                                });
                            case "month":
                                return Object.assign(Object.assign({}, e), i({}, "month_".concat(a), {
                                    labelKey: "pay.paymentcomplete.months",
                                    labelInterpolation: {
                                        N: a
                                    },
                                    value: t(a, o),
                                    days: m(a, o)
                                }));
                            case "year":
                                return Object.assign(Object.assign({}, e), i({}, "year_".concat(a), {
                                    labelKey: "archive.policy.years",
                                    labelInterpolation: {
                                        n: a
                                    },
                                    value: t(a, o),
                                    days: m(a, o)
                                }));
                            default:
                                return e
                        }
                    }), {})
                },
                d = n(0),
                b = n.n(d),
                p = n(139),
                h = n(44);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var g = function(e) {
                var t = e.onClose,
                    n = e.onConfirm,
                    r = e.dataPeriod,
                    a = e.alertMsgList,
                    o = e.descMsg,
                    l = e.checkMsg,
                    c = Object(p.a)().t,
                    i = y(Object(d.useState)(!1), 2),
                    s = i[0],
                    u = i[1];
                return b.a.createElement(b.a.Fragment, null, b.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: c("common.retentionperiod.deletealert.desc1", {
                            N: ' <strong class="point">'.concat(r, "</strong>")
                        })
                    }
                }), null == a ? void 0 : a.map((function(e) {
                    return b.a.createElement("p", {
                        className: "alert_text"
                    }, e)
                })), o && b.a.createElement("p", {
                    className: "desc"
                }, o), b.a.createElement("div", {
                    className: "check_contents"
                }, b.a.createElement("span", {
                    className: "check_cover"
                }, b.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "alertCheck",
                    onChange: function(e) {
                        u(e.target.checked)
                    },
                    checked: s
                }), b.a.createElement("label", {
                    htmlFor: "alertCheck"
                }, l))), b.a.createElement("div", {
                    className: "btn_box"
                }, b.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    disabled: !s,
                    onClick: t
                }, c("common.cancel")), b.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !s,
                    onClick: n
                }, c("common.confirm"))))
            };

            function E() {
                return function(e) {
                    var t = e.dataPeriod,
                        n = e.alertMsgList,
                        r = e.titleMsg,
                        a = e.descMsg,
                        o = e.checkMsg,
                        l = e.handleConfirm;
                    Object(h.c)({
                        type: "alert",
                        title: r,
                        children: b.a.createElement(g, {
                            onClose: h.c.close,
                            onConfirm: function() {
                                h.c.close(), l()
                            },
                            dataPeriod: t,
                            alertMsgList: n,
                            descMsg: a,
                            checkMsg: o
                        }),
                        onClose: h.c.close
                    })
                }
            }
        },
        2086: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            }));
            var r = n(1696);

            function a() {
                var e = Object(r.c)();
                return {
                    fetchSettings: function() {
                        return e.get("/form/v2/managerapi/settings").then((function(e) {
                            return e.data
                        }))
                    },
                    updateSettings: function(t) {
                        return e.put("/form/v2/managerapi/settings", t)
                    },
                    fetchTemplates: function() {
                        return e.get("/form/v3/managerapi/templates").then((function(e) {
                            return e.data
                        }))
                    },
                    createTemplate: function() {
                        return e.post("/form/v3/managerapi/templates").then((function(e) {
                            return e.data
                        }))
                    },
                    editTemplate: function(t) {
                        return e.post("/form/v3/managerapi/templates/".concat(t)).then((function(e) {
                            return e.data
                        }))
                    },
                    deleteTemplates: function(t) {
                        return e.delete("/form/v3/managerapi/templates", {
                            data: t
                        })
                    },
                    updateUsingTemplateSettings: function(t) {
                        return e.put("/form/v3/managerapi/templates/using-settings", t)
                    },
                    updateTemplateOrders: function(t) {
                        return e.put("/form/v3/managerapi/templates/orders", t)
                    },
                    deleteForms: function(t) {
                        return e.delete("/form/v2/managerapi/forms", {
                            data: t
                        })
                    }
                }
            }
        },
        2143: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                c = n(12),
                i = n.n(c),
                s = n(139),
                u = n(215),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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

            function b(e) {
                var t = e.editing,
                    n = e.title,
                    o = e.tooltipMessage,
                    c = e.children,
                    i = e.editable,
                    d = void 0 === i || i,
                    b = Object(s.a)().t,
                    p = f(Object(r.useState)(!1), 2),
                    h = p[0],
                    y = p[1],
                    v = f(Object(r.useState)(!1), 2),
                    g = v[0],
                    E = v[1];
                return Object(r.useEffect)((function() {
                    t || E(!1)
                }), [t]), a.a.createElement("div", {
                    className: l()("option", {
                        being_setup: g
                    }),
                    onClick: function() {
                        return E((function(e) {
                            return !e
                        }))
                    }
                }, a.a.createElement("div", {
                    className: "hd"
                }, a.a.createElement("em", {
                    className: "title"
                }, n), o && a.a.createElement("div", {
                    className: "help_box",
                    onClick: function(e) {
                        e.stopPropagation(), e.preventDefault()
                    }
                }, a.a.createElement("a", {
                    href: "#",
                    className: "ico_help",
                    onClick: Object(m.a)((function() {
                        return y(!0)
                    }))
                }, b("common.help")), h && a.a.createElement(u.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return y(!1)
                    }
                }, a.a.createElement("p", {
                    className: "msg"
                }, o.split("\n").map((function(e) {
                    return a.a.createElement(a.a.Fragment, null, e, a.a.createElement("br", null))
                }))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return y(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, b("common.tooltip.close")))))), d && a.a.createElement("button", {
                    type: "button",
                    className: "btn_setup"
                }, b("common.set.btn")), c)
            }
            b.propTypes = {
                editing: i.a.bool.isRequired,
                title: i.a.string.isRequired,
                tooltipMessage: i.a.string,
                children: i.a.node,
                editable: i.a.bool
            }
        },
        2260: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return l
            }));
            var r, a = n(1695),
                o = n.n(a);
            ! function(e) {
                e[e.NOT_STARTED = 0] = "NOT_STARTED", e[e.STARTED = 1] = "STARTED", e[e.FINISHED = 2] = "FINISHED"
            }(r || (r = {}));
            var l = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
                if (!e) return r.NOT_STARTED;
                var t = e.startTimestamp,
                    n = e.endTimestamp,
                    a = o()(),
                    l = a.isBetween(t, n);
                return l ? r.STARTED : a.isBefore(o()(t)) ? r.NOT_STARTED : r.FINISHED
            }
        },
        2283: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                l = n(21),
                c = n.n(l),
                i = n(139),
                s = n(1961),
                u = n(1699),
                m = n(215),
                f = n(44),
                d = n(1693),
                b = n(1751),
                p = n(1697),
                h = n(1716),
                y = n(2295),
                v = n(1694),
                g = n(1727),
                E = n(1939),
                j = n(1984),
                O = n(10),
                _ = n(1695),
                w = n.n(_),
                N = n(25),
                S = function(e) {
                    var t = e.history,
                        n = Object(i.a)().t,
                        r = E.e[N.a],
                        o = t.no,
                        l = t.formTitle,
                        c = t.targetUser,
                        s = c.name,
                        u = c.organization,
                        m = t.processDate,
                        f = t.processStatus;
                    return a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td no"
                    }, o), a.a.createElement("div", {
                        className: "lw_td survey"
                    }, a.a.createElement("strong", null, l[r] || l[Object.keys(l)[0]])), a.a.createElement("div", {
                        className: "lw_td name",
                        title: n("form.delegatewriter.history.lbl.delegated")
                    }, a.a.createElement("p", {
                        className: "name_box"
                    }, s), a.a.createElement("p", {
                        className: "team"
                    }, u)), a.a.createElement("div", {
                        className: "lw_td date",
                        title: n("form.delegatewriter.history.lbl.date1")
                    }, w()(m).format("YYYY.MM.DD")), a.a.createElement("div", {
                        className: "lw_td success",
                        title: n("form.delegatewriter.history.lbl.status")
                    }, function(e) {
                        switch (e) {
                            case "success":
                                return O.a.t("form.delegatewriter.history.lbl.comp");
                            case "failed":
                                return O.a.t("form.delegatewriter.history.lbl.fail");
                            default:
                                return e
                        }
                    }(f)))
                };

            function k(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var T = function(e) {
                var t = e.onClose,
                    n = Object(i.a)().t,
                    l = Object(j.a)().errorHandler,
                    c = k(Object(r.useState)(1), 2),
                    u = c[0],
                    m = c[1],
                    f = k(Object(r.useState)(0), 2),
                    d = f[0],
                    b = f[1],
                    p = k(Object(r.useState)([]), 2),
                    h = p[0],
                    y = p[1],
                    O = Object(r.useMemo)((function() {
                        return 0 === h.length ? a.a.createElement(o.h, {
                            icon: "data",
                            desc: n("form.delegatewriter.transferhistory.none")
                        }) : h.map((function(e) {
                            return a.a.createElement(S, {
                                key: e.no,
                                history: e
                            })
                        }))
                    }), [h]);
                return Object(r.useEffect)((function() {
                    var e = (u - 1) * E.b;
                    s.b.getDelegationHistory({
                        startIndex: e,
                        rowCount: E.b
                    }).then((function(t) {
                        var n = t.entrustFormHistories,
                            r = t.totalCount;
                        y(n.map((function(t, n) {
                            return Object.assign(Object.assign({}, t), {
                                no: e + n + 1
                            })
                        }))), b(r)
                    })).catch(l)
                }), [u]), a.a.createElement(v.a, {
                    className: "layer_container"
                }, a.a.createElement("div", {
                    className: "ly_wrap dimmed"
                }, a.a.createElement("div", {
                    className: "ly_common ly_page ly_filehistory"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, n("form.delegatewriter.bottomtxt.link")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th no"
                }, n("form.delegatewriter.history.lbl.no")), a.a.createElement("div", {
                    className: "lw_th survey"
                }, n("form.delegatewriter.history.lbl.tit")), a.a.createElement("div", {
                    className: "lw_th name"
                }, n("form.delegatewriter.history.lbl.delegated")), a.a.createElement("div", {
                    className: "lw_th date"
                }, n("form.delegatewriter.history.lbl.date")), a.a.createElement("div", {
                    className: "lw_th success"
                }, n("form.delegatewriter.history.lbl.status")))), a.a.createElement("div", {
                    className: "lw_table_scroll"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, O)), h.length > 0 && a.a.createElement(g.c, {
                    page: u,
                    itemMaxCountPerPage: E.b,
                    itemTotal: d,
                    onChangePage: function(e) {
                        return m(e)
                    }
                })), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, n("common.close")))))
            };

            function x(e) {
                return function(e) {
                    if (Array.isArray(e)) return R(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || A(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || A(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                if (e) {
                    if ("string" == typeof e) return R(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                }
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var P = {
                    forms: [],
                    total: 0,
                    totalLoadedCount: 0,
                    query: {
                        startIndex: 0,
                        rowCount: 0
                    }
                },
                D = function(e, t) {
                    var n = e.startIndex,
                        r = e.rowCount;
                    return n + r > t ? t : n + r
                },
                M = function() {
                    var e = I(Object(r.useState)(P), 2),
                        t = e[0],
                        n = e[1];
                    return Object(r.useMemo)((function() {
                        var e = function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                t = e.startIndex,
                                r = void 0 === t ? 0 : t,
                                a = e.rowCount,
                                o = void 0 === a ? 30 : a,
                                l = e.searchUserId,
                                c = {
                                    startIndex: r,
                                    rowCount: o,
                                    searchUserId: l,
                                    excludeRecurFormType: s.a.CHILD
                                };
                            return s.b.fetchFormList(Object.assign({}, c)).then((function(e) {
                                var t = e.formInfos,
                                    r = e.totalCount;
                                n({
                                    forms: t,
                                    total: r,
                                    totalLoadedCount: D(c, r),
                                    query: c
                                })
                            }))
                        };
                        return {
                            state: t,
                            actions: {
                                load: e,
                                loadMore: function(e) {
                                    var r = t.query,
                                        a = r.startIndex,
                                        o = r.rowCount,
                                        l = t.total,
                                        c = a + o;
                                    if (c >= l) return Promise.resolve();
                                    var i = Object.assign(Object.assign({}, t.query), {
                                        startIndex: c,
                                        rowCount: c + e > l ? l - c : e,
                                        excludeRecurFormType: s.a.CHILD
                                    });
                                    return s.b.fetchFormList(Object.assign({}, i)).then((function(e) {
                                        var t = e.formInfos,
                                            r = e.totalCount;
                                        n((function(e) {
                                            return {
                                                forms: [].concat(x(e.forms), x(t)),
                                                total: r,
                                                totalLoadedCount: D(i, r),
                                                query: i
                                            }
                                        }))
                                    }))
                                },
                                reload: function() {
                                    var n = t.forms,
                                        r = t.query;
                                    return e(Object.assign(Object.assign({}, r), {
                                        startIndex: 0,
                                        rowCount: n.length
                                    }))
                                },
                                clear: function() {
                                    return n(P)
                                }
                            }
                        }
                    }), [t])
                },
                L = n(2488),
                F = n.n(L),
                U = function(e) {
                    var t = e.active,
                        n = void 0 === t || t,
                        r = e.onLoadMore,
                        o = void 0 === r ? function() {} : r,
                        l = Object(i.a)().t;
                    return a.a.createElement(F.a, {
                        active: n,
                        partialVisibility: !0,
                        onChange: function(e) {
                            e && n && o()
                        }
                    }, a.a.createElement("div", {
                        className: "lw_tr loading_box"
                    }, a.a.createElement("span", {
                        className: "loading"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, l("form.alert.error.loading")))))
                },
                z = n(2260),
                q = function(e) {
                    var t = e.form,
                        n = e.checked,
                        r = e.onCheckedChange,
                        o = Object(i.a)().t,
                        l = t.formId,
                        u = t.formTitle,
                        m = t.settings,
                        f = m.expiry,
                        d = m.published,
                        b = m.recurInfo,
                        p = b.cycleRule,
                        h = b.recurFormType,
                        y = b.termination,
                        v = m.serviceType,
                        g = t.replyCount,
                        j = t.respondentsCount,
                        O = E.e[N.a],
                        _ = h === s.a.PARENT ? function(e, t) {
                            if (!e) return z.a.FINISHED;
                            var n = t.terminationDate,
                                r = t.terminationType,
                                a = w()();
                            return "infinity" === r || a.isBefore(n) ? z.a.STARTED : z.a.FINISHED
                        }(p, y) : Object(z.b)(f),
                        S = _ === z.a.FINISHED,
                        k = _ === z.a.NOT_STARTED;
                    return a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td check"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_".concat(l),
                        checked: n,
                        onChange: function(e) {
                            var n = e.currentTarget.checked;
                            return r(t, n)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "check_".concat(l)
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, o("common.select")))), a.a.createElement("div", {
                        className: "lw_td name"
                    }, a.a.createElement("p", null, a.a.createElement("strong", null, u[O] || u[Object.keys(u)[0]])), h === s.a.NONE && f && a.a.createElement("p", null, "".concat(w()(f.startTimestamp).format("YYYY.MM.DD"), "~").concat(w()(f.endTimestamp).format("YYYY.MM.DD"))), h === s.a.PARENT && a.a.createElement("p", null, function() {
                        if (!p) return o("form.label.repeat.off");
                        var e = y.terminationDate;
                        return "infinity" === y.terminationType ? o("form.label.repeat.endless") : o("form.message.end.date", {
                            datetime: w()(e).format("YYYY.MM.DD")
                        })
                    }())), a.a.createElement("div", {
                        className: "lw_td status"
                    }, a.a.createElement("em", {
                        className: c()("ic_state", {
                            expire: S,
                            standby: k
                        })
                    }, o(S ? "form.formlist.status.finished" : k ? "form.formlist.status.draft" : "form.formlist.status.ongoing"))), a.a.createElement("div", {
                        className: "lw_td member"
                    }, h === s.a.NONE && a.a.createElement("p", null, d ? g : "".concat(g, "/").concat(j)), "line" === v ? a.a.createElement("p", null, a.a.createElement("i", {
                        className: "ico_line"
                    }, "line"), o("form.formlist.respondent.line")) : "worksat" === v ? a.a.createElement("p", null, a.a.createElement("i", {
                        className: "ico_works"
                    }, "works"), o("form.formlist.respondent.ext")) : a.a.createElement("p", null, o("form.delegatewriter.searchresult.internal"))))
                };

            function Y(e) {
                return function(e) {
                    if (Array.isArray(e)) return X(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || B(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function H(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || B(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                if (e) {
                    if ("string" == typeof e) return X(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? X(e, t) : void 0
                }
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var V = function(e) {
                var t = e.selectedForms,
                    n = e.searchUserId,
                    o = e.onConfirm,
                    l = e.onClose,
                    c = Object(i.a)().t,
                    s = M(),
                    u = s.state,
                    m = u.forms,
                    f = u.total,
                    d = u.totalLoadedCount,
                    b = s.actions,
                    p = b.load,
                    h = b.loadMore,
                    y = Object(j.a)().errorHandler,
                    g = H(Object(r.useState)(t), 2),
                    E = g[0],
                    O = g[1],
                    _ = H(Object(r.useState)(t.map((function(e) {
                        return e.formId
                    }))), 2),
                    w = _[0],
                    N = _[1],
                    S = m.length > 0 && m.every((function(e) {
                        var t = e.formId;
                        return w.includes(t)
                    })),
                    k = function(e, t) {
                        var n = e.formId;
                        O(t ? [].concat(Y(E), [e]) : E.filter((function(e) {
                            return e.formId !== n
                        })))
                    },
                    C = function(e) {
                        var t = e.currentTarget.checked;
                        O(t ? m : [])
                    },
                    T = Object(r.useMemo)((function() {
                        return m.map((function(e) {
                            return a.a.createElement(q, {
                                key: e.formId,
                                form: e,
                                checked: w.includes(e.formId),
                                onCheckedChange: k
                            })
                        }))
                    }), [m, w]);
                return Object(r.useEffect)((function() {
                    p({
                        searchUserId: n
                    }).catch(y)
                }), []), Object(r.useEffect)((function() {
                    N(E.map((function(e) {
                        return e.formId
                    })))
                }), [E]), a.a.createElement(v.a, {
                    className: "layer_container"
                }, a.a.createElement("div", {
                    className: "ly_wrap dimmed"
                }, a.a.createElement("div", {
                    className: "ly_common ly_page ly_formlist"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, c("form.delegatewriter.searchresult.lyrtit")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    disabled: 0 === m.length,
                    onClick: l
                }, c("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: 0 === m.length,
                    onClick: function() {
                        o(E), l()
                    }
                }, c("common.save"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "result"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all",
                    checked: S,
                    onChange: C
                }), a.a.createElement("label", {
                    htmlFor: "check_all"
                }, a.a.createElement("i", {
                    className: "blind"
                }, c("form.template.blind.selectall"))), a.a.createElement("span", {
                    className: "item"
                }, c("form.delegatewriter.searchresult.lbl.total"), a.a.createElement("em", null, f)), a.a.createElement("span", {
                    className: "item"
                }, c("common.select"), a.a.createElement("em", null, w.length))), a.a.createElement("div", {
                    className: "list_box"
                }, a.a.createElement("div", {
                    className: "list_hd"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all",
                    checked: S,
                    onChange: C
                }), a.a.createElement("label", {
                    htmlFor: "check_all"
                }, a.a.createElement("i", {
                    className: "blind"
                }, c("form.template.blind.selectall")))), a.a.createElement("div", {
                    className: "lw_th name"
                }, c("form.delegatewriter.searchresult.lbl.form")), a.a.createElement("div", {
                    className: "lw_th status"
                }, c("form.delegatewriter.searchresult.lbl.status")), a.a.createElement("div", {
                    className: "lw_th member"
                }, c("form.delegatewriter.searchresult.lbl.response")))), a.a.createElement("div", {
                    className: "scrl"
                }, a.a.createElement("div", {
                    className: "list_body"
                }, T, 0 !== m.length && d < f && a.a.createElement(U, {
                    onLoadMore: function() {
                        return h(30).catch(y)
                    }
                }))), 0 === m.length && a.a.createElement("div", {
                    className: "empty_list"
                }, a.a.createElement("p", {
                    className: "msg"
                }, c("form.formlist.alert.noresult"))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: l
                }, c("common.close")))))
            };

            function $(e) {
                return function(e) {
                    if (Array.isArray(e)) return G(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || K(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || K(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                if (e) {
                    if ("string" == typeof e) return G(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? G(e, t) : void 0
                }
            }

            function G(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function() {
                var e = Object(i.a)().t,
                    t = Object(h.a)().isFreePlan,
                    n = Object(b.d)().isMobilePopup,
                    l = Object(j.a)().errorHandler,
                    v = W(Object(r.useState)(!1), 2),
                    g = v[0],
                    O = v[1],
                    _ = W(Object(r.useState)(void 0), 2),
                    w = _[0],
                    N = _[1],
                    S = W(Object(r.useState)(void 0), 2),
                    k = S[0],
                    C = S[1],
                    x = W(Object(r.useState)([]), 2),
                    I = x[0],
                    A = x[1],
                    R = W(Object(r.useState)(!1), 2),
                    P = R[0],
                    D = R[1],
                    M = W(Object(r.useState)(!1), 2),
                    L = M[0],
                    F = M[1],
                    U = W(Object(r.useState)(!1), 2),
                    z = U[0],
                    q = U[1],
                    Y = W(Object(r.useState)(!1), 2),
                    H = Y[0],
                    B = Y[1],
                    X = W(Object(r.useState)(!1), 2),
                    K = X[0],
                    G = X[1],
                    J = W(Object(r.useState)(!0), 2),
                    Q = J[0],
                    Z = J[1],
                    ee = W(Object(r.useState)(!1), 2),
                    te = ee[0],
                    ne = ee[1],
                    re = !w || 0 === I.length,
                    ae = function() {
                        s.b.delegateForm({
                            formIds: I.map((function(e) {
                                return e.formId
                            })),
                            sourceUserId: (null == w ? void 0 : w.id) || "",
                            targetUserId: (null == k ? void 0 : k.id) || ""
                        }).then((function() {
                            return Object(p.a)(e("form.delegatewriter.toast.complete"))
                        })).then((function() {
                            O(!0), N(void 0), C(void 0), A([]), Z(!0), ne(!1), O(!1)
                        })).catch(l)
                    };
                return Object(r.useEffect)((function() {
                    A([])
                }), [w]), Object(r.useEffect)((function() {
                    D(I.some((function(e) {
                        return "works" !== e.settings.serviceType
                    })))
                }), [I]), a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }],
                    banners: $(t("form") ? [u.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(d.b, {
                    className: "service",
                    title: e("common.service.form"),
                    guide: "/adm-svcfm-delegate-qm",
                    tabs: n ? E.g : E.d,
                    sticky: !0
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement("ol", {
                    className: "lw_step_box form"
                }, a.a.createElement("li", {
                    className: c()("item", {
                        ui_freeplus: t("form"),
                        fold: !Q,
                        hover: L
                    })
                }, a.a.createElement("div", {
                    className: "tit"
                }, a.a.createElement("h4", {
                    className: ""
                }, e("form.delegatewriter.from.header")), a.a.createElement("div", {
                    className: c()("has_tooltip", {
                        show: L
                    })
                }, a.a.createElement(o.b, {
                    className: "ico_help",
                    onClick: function() {
                        return F(!0)
                    }
                }, e("common.help")), L && a.a.createElement(m.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return F(!1)
                    }
                }, a.a.createElement("p", {
                    className: "msg"
                }, e("form.delegatewriter.from.tooltip")), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return F(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.tooltip.close")))))), w && a.a.createElement("span", {
                    className: "selected_option",
                    dangerouslySetInnerHTML: {
                        __html: e("form.delegatewriter.lbl.count", {
                            name: w.name,
                            N: I.length
                        })
                    }
                }), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: function() {
                        return Z(!Q)
                    }
                }, a.a.createElement("i", null, e("common.opn.open"))), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("div", {
                    className: "file_relocation"
                }, a.a.createElement("p", {
                    className: "heading_txt"
                }, e("form.delegatewriter.from.desc1")), a.a.createElement("p", null, e("form.delegatewriter.from.desc2")), a.a.createElement(y.a, {
                    keywordReset: g,
                    onSelect: function(e) {
                        return N(e)
                    }
                })), (null == w ? void 0 : w.name) ? 0 === I.length ? a.a.createElement("p", {
                    className: "result"
                }, e("form.delegatewriter.from.confirm", {
                    name: w.name
                })) : a.a.createElement("p", {
                    className: "result",
                    dangerouslySetInnerHTML: {
                        __html: e("form.delegatewriter.to.confirm", {
                            name: w.name,
                            N: I.length
                        })
                    }
                }) : null, a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    disabled: !w,
                    onClick: function() {
                        return G(!0)
                    }
                }, e("form.delegatewriter.from.search.btn")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: 0 === I.length,
                    onClick: function() {
                        Z(!1), ne(!0)
                    }
                }, e("form.delegatewriter.from.btn.next"))))), a.a.createElement("li", {
                    className: c()("item ", {
                        ui_freeplus: t("form"),
                        fold: !te,
                        disactive: re,
                        hover: z
                    })
                }, a.a.createElement("div", {
                    className: "tit"
                }, a.a.createElement("h4", {
                    className: ""
                }, e("form.delegatewriter.to.header")), a.a.createElement("div", {
                    className: c()("has_tooltip", {
                        show: z
                    })
                }, a.a.createElement(o.b, {
                    className: "ico_help",
                    onClick: function() {
                        return q(!0)
                    }
                }, e("common.help")), z && a.a.createElement(m.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return q(!1)
                    }
                }, a.a.createElement("p", {
                    className: "msg"
                }, e("form.delegatewriter.to.tooltip")), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return q(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.tooltip.close")))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: function() {
                        return ne(!te)
                    },
                    disabled: re
                }, a.a.createElement("i", null, e("common.opn.fold"))), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("div", {
                    className: "file_relocation"
                }, a.a.createElement("p", {
                    className: "heading_txt"
                }, e("form.delegatewriter.to.desc1")), a.a.createElement("p", {
                    dangerouslySetInnerHTML: {
                        __html: e("form.delegatewriter.to.confirm", {
                            name: null == w ? void 0 : w.name,
                            N: I.length
                        })
                    }
                }), a.a.createElement("div", {
                    className: "progress"
                }, a.a.createElement("div", {
                    className: "asis"
                }, a.a.createElement("input", {
                    disabled: !0,
                    type: "text",
                    defaultValue: null == w ? void 0 : w.name
                })), a.a.createElement(y.a, {
                    keywordReset: g,
                    onSelect: function(e) {
                        return C(e)
                    }
                }))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return k ? P ? Object(f.c)({
                            type: "alert",
                            title: e("form.alert.error.externalform"),
                            onConfirm: f.c.close
                        }) : void Object(f.c)((function(t, n) {
                            return {
                                title: e("form.delegatewriter.alert.confirmdelegate.tit"),
                                description: e("form.delegatewriter.alert.confirmdelegate.desc"),
                                onConfirm: t,
                                onCancel: n
                            }
                        })).then(ae).catch((function() {})) : Object(f.c)({
                            type: "alert",
                            title: e("form.delegatewriter.alert.nommbr"),
                            onConfirm: f.c.close
                        })
                    }
                }, e("form.delegatewriter.to.btn.delegate")))))), a.a.createElement("p", {
                    className: c()("lw_note", {
                        ui_freeplus: t("form")
                    })
                }, e("form.delegatewriter.bottomtxt.desc1"), " ", a.a.createElement(o.b, {
                    className: "link_line",
                    onClick: function() {
                        return B(!0)
                    }
                }, e("form.delegatewriter.bottomtxt.link")))), K && a.a.createElement(V, {
                    selectedForms: I,
                    searchUserId: (null == w ? void 0 : w.id) || "",
                    onConfirm: function(e) {
                        return A(e)
                    },
                    onClose: function() {
                        return G(!1)
                    }
                }), H && a.a.createElement(T, {
                    onClose: function() {
                        return B(!1)
                    }
                })))
            }
        },
        2286: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return U
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                l = n(21),
                c = n.n(l),
                i = n(1695),
                s = n.n(i),
                u = n(139),
                m = n(1961),
                f = n(44),
                d = n(1693),
                b = n(1751),
                p = n(1727),
                h = n(1726),
                y = n(1716),
                v = n(2295),
                g = n(12),
                E = n.n(g),
                j = n(142),
                O = n(1708);

            function _(e) {
                var t = e.align,
                    n = void 0 === t ? "left" : t,
                    o = e.direction,
                    l = void 0 === o ? "top" : o,
                    c = e.opened,
                    i = e.setOpened,
                    s = Object(r.useRef)(),
                    u = Object(j.d)((function(e) {
                        var t = e.target;
                        s.current.contains(t) || i(!1)
                    }));
                return c && a.a.createElement("div", {
                    className: "tooltip_cover",
                    ref: s
                }, a.a.createElement(O.c, {
                    align: n,
                    direction: l,
                    layerRef: u
                }))
            }
            _.propTypes = {
                align: E.a.oneOf(["left", "center", "right"]),
                direction: E.a.oneOf(["top", "bottom"]),
                opened: E.a.bool.isRequired,
                setOpened: E.a.func.isRequired
            };
            var w = n(25),
                N = n(1939),
                S = n(2260);

            function k(e) {
                var t = e.form,
                    n = e.checked,
                    r = e.onCheckedChange,
                    o = Object(u.a)().t,
                    l = t.no,
                    i = t.formId,
                    m = t.formTitle,
                    f = t.settings,
                    d = f.allowShared,
                    b = f.published,
                    p = f.expiry,
                    h = f.publishResult,
                    y = f.automaticNameCollecting,
                    v = f.serviceType,
                    g = t.userId,
                    E = t.userName,
                    j = t.userEmail,
                    O = t.createDate,
                    _ = t.replyCount,
                    k = t.respondentsCount,
                    C = N.e[w.a],
                    T = Object(S.b)(p),
                    x = T === S.a.FINISHED,
                    I = T === S.a.NOT_STARTED;
                return a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_td check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_".concat(l),
                    checked: n,
                    onChange: function(e) {
                        var t = e.currentTarget.checked;
                        return r({
                            formId: i,
                            userId: g
                        }, t)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "check_".concat(l)
                }, a.a.createElement("i", {
                    className: "blind"
                }, o("common.select")))), a.a.createElement("div", {
                    className: "lw_td survey"
                }, a.a.createElement("p", null, a.a.createElement("strong", null, m[C] || m[Object.keys(m)[0]])), a.a.createElement("p", null, s()(O).format("YYYY.MM.DD"))), a.a.createElement("div", {
                    className: "lw_td status"
                }, a.a.createElement("em", {
                    className: c()("ic_state", {
                        expire: x,
                        standby: I
                    })
                }, o(x ? "form.formlist.status.finished" : I ? "form.formlist.status.draft" : "form.formlist.status.ongoing"))), a.a.createElement("div", {
                    className: "lw_td name",
                    title: o("form.formlist.delegate")
                }, E ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                    className: "name"
                }, E), a.a.createElement("p", {
                    className: "email"
                }, j)) : a.a.createElement("p", {
                    className: "name"
                }, o("form.formlist.lbl.deletemember"))), a.a.createElement("div", {
                    className: "lw_td member",
                    title: o("form.formlist.lbl.respondent")
                }, a.a.createElement("p", null, b ? _ : "".concat(_, "/").concat(k)), "line" === v ? a.a.createElement("p", null, a.a.createElement("i", {
                    className: "ico_line"
                }, "line"), o("form.formlist.respondent.line")) : "worksat" === v ? a.a.createElement("p", null, a.a.createElement("i", {
                    className: "ico_works"
                }, "works"), o("form.formlist.respondent.ext")) : a.a.createElement("p", null, o("form.delegatewriter.searchresult.internal"))), a.a.createElement("div", {
                    className: "lw_td co_manage",
                    title: o("form.formlist.lbl.collabo")
                }, d ? a.a.createElement("strong", null, o("common.use")) : o("common.notuse")), a.a.createElement("div", {
                    className: "lw_td result",
                    title: o("form.formlist.lbl.shareresult")
                }, h ? a.a.createElement("strong", null, o("common.use")) : o("common.notuse")), a.a.createElement("div", {
                    className: "lw_td public",
                    title: o("form.formlist.lbl.name")
                }, o(y ? "form.formlist.name.showname" : "form.formlist.name.hidename")))
            }
            k.propTypes = {
                form: E.a.shape({
                    no: E.a.number.isRequired,
                    formId: E.a.string.isRequired,
                    formTitle: E.a.object.isRequired,
                    userId: E.a.string.isRequired,
                    userName: E.a.string,
                    userEmail: E.a.string,
                    createDate: E.a.number.isRequired,
                    replyCount: E.a.number.isRequired,
                    respondentsCount: E.a.number.isRequired,
                    settings: E.a.shape({
                        allowShared: E.a.bool.isRequired,
                        expiry: E.a.object.isRequired,
                        published: E.a.bool.isRequired,
                        publishResult: E.a.bool.isRequired,
                        automaticNameCollecting: E.a.bool.isRequired,
                        serviceType: E.a.string.isRequired
                    })
                }),
                checked: E.a.bool.isRequired,
                onCheckedChange: E.a.func.isRequired
            };
            var C = n(2086),
                T = n(1984);

            function x(e) {
                return (x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e) {
                return function(e) {
                    if (Array.isArray(e)) return L(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || M(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function R(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? A(Object(n), !0).forEach((function(t) {
                        P(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : A(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function P(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != x(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != x(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == x(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function D(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || M(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                if (e) {
                    if ("string" == typeof e) return L(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? L(e, t) : void 0
                }
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function F(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    n = s()(e, "YYYY. MM. DD").startOf("day");
                return t && n.endOf("day"), n.valueOf()
            }

            function U() {
                var e = Object(u.a)().t,
                    t = Object(y.a)().isFreePlan,
                    n = Object(b.d)().isMobilePopup,
                    l = Object(C.a)().deleteForms,
                    i = Object(T.a)().errorHandler,
                    g = D(Object(r.useState)(!1), 2),
                    E = g[0],
                    j = g[1],
                    O = D(Object(r.useState)(!1), 2),
                    w = O[0],
                    S = O[1],
                    x = D(Object(r.useState)(!1), 2),
                    A = x[0],
                    P = x[1],
                    M = D(Object(r.useState)(1), 2),
                    L = M[0],
                    U = M[1],
                    z = D(Object(r.useState)([]), 2),
                    q = z[0],
                    Y = z[1],
                    H = D(Object(r.useState)(0), 2),
                    B = H[0],
                    X = H[1],
                    V = D(Object(r.useState)([]), 2),
                    $ = V[0],
                    W = V[1],
                    K = D(Object(r.useState)(!1), 2),
                    G = K[0],
                    J = K[1],
                    Q = D(Object(r.useState)("all"), 2),
                    Z = Q[0],
                    ee = Q[1],
                    te = D(Object(r.useState)({}), 2),
                    ne = te[0],
                    re = te[1],
                    ae = D(Object(r.useState)(""), 2),
                    oe = ae[0],
                    le = ae[1],
                    ce = D(Object(r.useState)(""), 2),
                    ie = ce[0],
                    se = ce[1],
                    ue = D(Object(r.useState)(s()().subtract(1, "day").format("YYYY. MM. DD")), 2),
                    me = ue[0],
                    fe = ue[1],
                    de = D(Object(r.useState)(s()().format("YYYY. MM. DD")), 2),
                    be = de[0],
                    pe = de[1],
                    he = $.length > 0;
                Object(r.useEffect)((function() {
                    var e = document.querySelector(".wrap");
                    e && e.classList.toggle("noscroll", G)
                }), [G]);
                var ye = function() {
                    var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
                        n = (L - 1) * N.f;
                    P(!1), m.b.fetchFormList(R(R({}, ne), {}, {
                        startIndex: n,
                        rowCount: N.f,
                        excludeRecurFormType: m.a.PARENT
                    })).then((function(r) {
                        var a = r.formInfos,
                            o = r.totalCount;
                        W([]), Y(a.map((function(e, t) {
                            return R(R({}, e), {}, {
                                no: n + t + 1
                            })
                        }))), X(o), 0 === a.length && (U(1), t && Object(f.c)((function() {
                            return {
                                type: "alert",
                                title: e("form.formlist.alert.noresult"),
                                onConfirm: f.c.close
                            }
                        })))
                    })).catch((function(e) {
                        U(1), Y([]), X(0), i(e)
                    })).then((function() {
                        return P(!0)
                    }))
                };
                Object(r.useEffect)((function() {
                    ye()
                }), [L, ne]);
                var ve = function(e, t) {
                        J(!1), W(t ? [].concat(I($), [e]) : $.filter((function(t) {
                            return t.formId !== e.formId
                        })))
                    },
                    ge = Object(r.useMemo)((function() {
                        if (A) return 0 === q.length ? oe ? a.a.createElement(o.h, {
                            icon: "search",
                            desc: e("form.formlist.alert.noresult")
                        }) : a.a.createElement(o.h, {
                            icon: "data",
                            desc: e("form.formlist.alert.noresult2")
                        }) : q.map((function(e) {
                            return a.a.createElement(k, {
                                key: e.formId,
                                form: e,
                                checked: $.some((function(t) {
                                    return t.formId === e.formId
                                })),
                                onCheckedChange: ve
                            })
                        }))
                    }), [A, q, $]);
                return a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, a.a.createElement(d.b, {
                    headless: he || G,
                    className: "service fix_layout",
                    title: e("common.service.form"),
                    guide: "/adm-svcfm-list-qm",
                    tabs: n ? N.g : N.d
                }, a.a.createElement("section", {
                    className: c()("fix_contents form_list", {
                        edit_mode: he
                    })
                }, a.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: he ? "block" : "none"
                    }
                }, a.a.createElement(_, {
                    opened: w,
                    setOpened: S
                }), a.a.createElement("button", {
                    type: "button",
                    className: c()("btn_delete", {
                        ui_freeplus: t("form")
                    }),
                    onClick: t("form") ? function() {
                        return S(!0)
                    } : function() {
                        Object(f.c)((function(t, n) {
                            return {
                                type: "alert",
                                title: e("form.formlist.alert.confirmdelete.1"),
                                description: e("form.formlist.alert.confirmdelete.2"),
                                onConfirm: t,
                                onCancel: n
                            }
                        })).then((function() {
                            l($).then((function() {
                                return ye(!1)
                            })).catch((function(e) {
                                return Promise.reject(e)
                            }))
                        })).catch(i)
                    },
                    onMouseEnter: t("form") ? function() {
                        return S(!0)
                    } : void 0
                }, e("form.formlist.selected.delete"))), a.a.createElement("div", {
                    className: "search_cover",
                    style: {
                        display: G ? "block" : "none"
                    }
                }, a.a.createElement("span", {
                    className: "lw_search open_option"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option",
                    onClick: function() {
                        return J(!1)
                    }
                }, e("form.formlist.lbl.detail")), a.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        return J(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("form.formlist.lbl.previous")))), a.a.createElement("div", {
                    className: c()("search_option", {
                        ui_freeplus: t("form")
                    }),
                    style: {
                        display: G ? "block" : "none"
                    },
                    onMouseEnter: t("form") ? function() {
                        return j(!0)
                    } : void 0,
                    onClick: t("form") ? function() {
                        return j(!0)
                    } : void 0
                }, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement("span", {
                    className: "item_label"
                }, e("form.formlist.search.lbl.form")), a.a.createElement("div", {
                    className: "multi"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, e("title" === Z ? "form.formlist.search.opn.tit" : "author" === Z ? "form.formlist.search.opn.writer" : "form.formlist.search.opn.all")), a.a.createElement("select", {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    value: Z,
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        le(""), ee(t)
                    }
                }, a.a.createElement("option", {
                    value: "all"
                }, e("form.formlist.search.opn.all")), a.a.createElement("option", {
                    value: "title"
                }, e("form.formlist.search.opn.tit")), a.a.createElement("option", {
                    value: "author"
                }, e("form.formlist.search.opn.writer")))), "author" === Z ? a.a.createElement(v.a, {
                    showRemoveButton: !1,
                    onSelect: function(e) {
                        return se(e ? e.id : "")
                    }
                }) : a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    disabled: "all" === Z,
                    value: oe,
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        return le(t)
                    }
                }))), a.a.createElement("li", null, a.a.createElement("span", {
                    className: "item_label"
                }, e("form.formlist.search.opn.period")), a.a.createElement("div", {
                    className: "multi"
                }, a.a.createElement(h.b, {
                    name: "searchStartDate",
                    value: me,
                    containerClosestSelector: ".container",
                    onChange: function(e) {
                        var t = e.target.value;
                        return fe(t)
                    }
                }), a.a.createElement("span", {
                    className: "dash"
                }, "-"), a.a.createElement(h.b, {
                    name: "searchEndDate",
                    value: be,
                    containerClosestSelector: ".container",
                    onChange: function(e) {
                        var t = e.target.value;
                        return pe(t)
                    }
                })))), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement(_, {
                    align: "right",
                    opened: E,
                    setOpened: j
                }), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return J(!1)
                    }
                }, e("common.close")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        U(1), J(!1), re(R(R({
                            createDateStart: F(me),
                            createDateEnd: F(be, !0)
                        }, "title" === Z && {
                            searchFormTitle: oe
                        }), "author" === Z && {
                            searchUserId: ie
                        }))
                    }
                }, e("form.fomrlist.search.btn.search"))))), a.a.createElement("div", {
                    className: "fix_head"
                }, a.a.createElement("div", {
                    className: "list_head"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all01",
                    checked: 0 !== q.length && q.length === $.length,
                    onChange: function(e) {
                        var t = e.target.checked;
                        if (J(!1), t) return W(q);
                        W([])
                    }
                }), a.a.createElement("label", {
                    htmlFor: "check_all01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("form.formlist.lbl.allselect"))), a.a.createElement("h1", null, a.a.createElement("span", {
                    className: "group_name"
                }, e("form.formlist.search.opn.all")), a.a.createElement("em", {
                    className: "cnt"
                }, B)), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    disabled: t("form"),
                    onClick: function() {
                        return J(!0)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("form.delegatewriter.from.search.btn")))))), a.a.createElement("div", {
                    className: "fix_body"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all01",
                    checked: 0 !== q.length && q.length === $.length,
                    onChange: function(e) {
                        var t = e.target.checked;
                        if (J(!1), t) return W(q);
                        W([])
                    }
                }), a.a.createElement("label", {
                    htmlFor: "check_all01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("form.formlist.lbl.allselect")))), a.a.createElement("div", {
                    className: "lw_th survey"
                }, e("form.formlist.lbl.titdate")), a.a.createElement("div", {
                    className: "lw_th status"
                }, e("form.formlist.lbl.status")), a.a.createElement("div", {
                    className: "lw_th name"
                }, e("form.formlist.delegate")), a.a.createElement("div", {
                    className: "lw_th member"
                }, e("form.formlist.lbl.respondent")), a.a.createElement("div", {
                    className: "lw_th co_manage"
                }, e("form.formlist.lbl.collabo")), a.a.createElement("div", {
                    className: "lw_th result"
                }, e("form.formlist.lbl.shareresult")), a.a.createElement("div", {
                    className: "lw_th public"
                }, e("form.formlist.lbl.name")))), a.a.createElement("div", {
                    className: "lw_table_scoll"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, ge)))), B > 0 && a.a.createElement(p.c, {
                    page: L,
                    itemTotal: B,
                    itemMaxCountPerPage: N.f,
                    onChangePage: function(e) {
                        return U(e)
                    }
                })))
            }
        },
        2291: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return U
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                c = n(10),
                i = n(7),
                s = n.n(i),
                u = n(139),
                m = n(1692),
                f = n(1699),
                d = n(2059),
                b = n(44),
                p = n(6),
                h = n(1966),
                y = n(1693),
                v = n(1751),
                g = n(1697),
                E = n(1698),
                j = n(37),
                O = n(1716),
                _ = n(2143),
                w = function(e) {
                    var t = e.title,
                        n = e.children,
                        r = Object(O.a)().isFreePlan;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", {
                        className: "h_tit"
                    }, t), a.a.createElement("div", {
                        className: l()("mail", "svc_option", {
                            ui_freeplus: r("form")
                        })
                    }, n))
                },
                N = n(1939),
                S = n(2086),
                k = n(1984);

            function C(e) {
                return (C = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function T(e, t, n, r, a, o, l) {
                try {
                    var c = e[o](l),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(r, a)
            }

            function x(e) {
                return function(e) {
                    if (Array.isArray(e)) return M(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || D(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function A(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? I(Object(n), !0).forEach((function(t) {
                        R(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : I(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function R(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != C(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != C(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == C(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function P(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || D(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function D(e, t) {
                if (e) {
                    if ("string" == typeof e) return M(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                }
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = Object(j.b)(),
                F = [{
                    value: "realname_default_anonymity",
                    label: c.a.t("form.general.respondentinfo.opn.nolimit")
                }, {
                    value: "realname_anonymity_default",
                    label: c.a.t("form.general.respondentinfo.opn.nolimit2")
                }, {
                    value: "realname",
                    label: c.a.t("form.general.respondentinfo.opn.showname")
                }, {
                    value: "anonymity",
                    label: c.a.t("form.general.respondentinfo.opn.hidename")
                }];

            function U() {
                var e, t, n, o, c = Object(u.a)().t,
                    i = Object(O.a)().isFreePlan,
                    j = Object(v.d)().isMobilePopup,
                    C = Object(S.a)(),
                    I = C.fetchSettings,
                    R = C.updateSettings,
                    D = Object(k.a)().errorHandler,
                    M = Object(r.useRef)(),
                    U = P(Object(r.useState)({}), 2),
                    z = U[0],
                    q = U[1],
                    Y = P(Object(r.useState)(!1), 2),
                    H = Y[0],
                    B = Y[1],
                    X = P(Object(r.useState)(!1), 2),
                    V = X[0],
                    $ = X[1],
                    W = p.g,
                    K = Object(d.d)();
                Object(r.useEffect)((function() {
                    I().then((function(e) {
                        M.current = e, q(e), B(e.publishResult)
                    })).catch(D)
                }), []), Object(r.useEffect)((function() {
                    s.a.isEmpty(z) || z === M.current || $(!0)
                }), [z]);
                var G = c("form.general.recipient.opn.".concat("all" === z.managerPublishType ? "nolimit" : "public" === z.managerPublishType ? "all" : "mmbr")),
                    J = null !== (e = null === (t = F.find((function(e) {
                        return e.value === z.managerNameCollectingType
                    }))) || void 0 === t ? void 0 : t.label) && void 0 !== e ? e : "",
                    Q = c("form.general.shareresult.opn.".concat("anonymity" === z.managerNameCollectingType || z.publishResult && !z.publishDetailResult ? "summaryonly" : "sharedetail")),
                    Z = null == z || null === (n = z.managerPublishResult) || void 0 === n ? void 0 : n.includes("url"),
                    ee = null == z || null === (o = z.managerPublishResult) || void 0 === o ? void 0 : o.includes("csv"),
                    te = z.limitPublishResult || !Z && !ee,
                    ne = c("form.general.resultscreen.opn.".concat(Z && ee ? "linkcsv" : Z ? "link" : ee ? "csv" : "linkcsv")),
                    re = function(e) {
                        Object(b.c)((function() {
                            return {
                                title: c("form.alert.error.DetailResult.ByAnonymous"),
                                onConfirm: function() {
                                    q(e), b.c.close()
                                }
                            }
                        }))
                    },
                    ae = function(e) {
                        B(!0), "all" === e && "anonymity" === z.managerNameCollectingType && re(A(A({}, z), {}, {
                            publishDetailResult: !1
                        })), q(A(A({}, z), {}, {
                            publishResult: !0,
                            publishDetailResult: "all" === e
                        }))
                    },
                    oe = function() {
                        q(M.current), B(M.current.publishResult), $(!1)
                    },
                    le = function() {
                        M.current = z, R(z).then(oe).then((function() {
                            return Object(g.a)(c("common.toast.saved"))
                        })).catch(D)
                    },
                    ce = function() {
                        Object(b.c)((function(e, t) {
                            return {
                                title: c("common.alert.confirmsave.tit"),
                                description: c("common.alert.confirmsave.desc.ten"),
                                onConfirm: e,
                                onCancel: t
                            }
                        })).then(le).catch((function() {}))
                    };
                return a.a.createElement(y.c, {
                    breadcrumbs: [{
                        label: c("gnb.service")
                    }],
                    banners: x(i("form") ? [f.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(y.b, {
                    className: "service",
                    taskClassName: l()({
                        ui_freeplus: i("form")
                    }),
                    title: c("common.service.form"),
                    guide: "/adm-svcfm-general-qm",
                    tabs: j ? N.g : N.d,
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        disabled: !V,
                        onClick: function() {
                            Object(E.a)().then(oe).catch((function() {}))
                        }
                    }, c("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: !V,
                        onClick: function() {
                            W && Object(d.a)(z.managerExpirationPeriodType, N.c) < Object(d.a)(M.current.managerExpirationPeriodType, N.c) ? K({
                                dataPeriod: Object(d.b)(z.managerExpirationPeriodType, N.c),
                                alertMsgList: [a.a.createElement(m.a, {
                                    key: "common.retentionperiod.deletealert.desc2",
                                    i18nKey: "common.retentionperiod.deletealert.desc2"
                                })],
                                titleMsg: c("form.general.retentionperiod.alert_title"),
                                checkMsg: c("form.general.retentionperiod.alert_check"),
                                handleConfirm: ce
                            }) : ce()
                        }
                    }, c("common.save"))),
                    sticky: !0,
                    onLeave: function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!V) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(E.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var o = e.apply(t, n);

                                function l(e) {
                                    T(o, r, a, l, c, "next", e)
                                }

                                function c(e) {
                                    T(o, r, a, l, c, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }()
                }, a.a.createElement(w, {
                    title: c("message.general.function.header")
                }, a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.recipient.lbl"),
                    tooltipMessage: c("form.general.recipient.tooltip")
                }, a.a.createElement("div", {
                    className: "set"
                }, G), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, G), a.a.createElement("select", {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        q(A(A({}, z), {}, {
                            managerPublishType: t
                        }))
                    },
                    onClick: L,
                    value: z.managerPublishType
                }, a.a.createElement("option", {
                    value: "all"
                }, c("form.general.recipient.opn.nolimit")), a.a.createElement("option", {
                    value: "public"
                }, c("form.general.recipient.opn.all")), a.a.createElement("option", {
                    value: "private"
                }, c("form.general.recipient.opn.mmbr")))))), a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.respondentinfo.lbl"),
                    tooltipMessage: c("form.general.respondentinfo.tooltip")
                }, a.a.createElement("div", {
                    className: "set"
                }, J), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id02",
                    className: "lw_selectbox_label"
                }, J), a.a.createElement("select", {
                    id: "selectbox_id02",
                    className: "lw_selectbox_source",
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        "anonymity" === t && z.publishDetailResult && re(A(A({}, z), {}, {
                            managerNameCollectingType: t,
                            publishDetailResult: !1
                        })), q(A(A({}, z), {}, {
                            managerNameCollectingType: t
                        }))
                    },
                    onClick: L,
                    value: z.managerNameCollectingType
                }, a.a.createElement("option", {
                    value: "realname_default_anonymity"
                }, c("form.general.respondentinfo.opn.nolimit")), a.a.createElement("option", {
                    value: "realname_anonymity_default"
                }, c("form.general.respondentinfo.opn.nolimit2")), a.a.createElement("option", {
                    value: "realname"
                }, c("form.general.respondentinfo.opn.showname")), a.a.createElement("option", {
                    value: "anonymity"
                }, c("form.general.respondentinfo.opn.hidename")))))), a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.shareresult.lbl"),
                    tooltipMessage: c("form.general.shareresult.tooltip")
                }, a.a.createElement("div", {
                    className: "set"
                }, H ? Q : c("common.opn.notallow")), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "fm"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "form3",
                    name: "form3",
                    checked: H,
                    onClick: L,
                    onChange: function(e) {
                        var t = e.currentTarget.checked;
                        B(t), q(A(A({}, z), {}, {
                            publishResult: t,
                            publishDetailResult: t && "anonymity" !== z.managerNameCollectingType
                        }))
                    }
                }), a.a.createElement("label", {
                    htmlFor: "form3",
                    onClick: L
                }, c("common.select"))), a.a.createElement("p", {
                    className: "fm_chk"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "form3_1",
                    name: "form3",
                    checked: H && z.publishResult && z.publishDetailResult,
                    onClick: L,
                    onChange: function() {
                        return ae("all")
                    }
                }), a.a.createElement("label", {
                    htmlFor: "form3_1",
                    onClick: L
                }, c("form.general.shareresult.opn.sharedetail"))), a.a.createElement("p", {
                    className: "fm_chk"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "form3_2",
                    name: "form3",
                    checked: H && z.publishResult && !z.publishDetailResult,
                    onClick: L,
                    onChange: function() {
                        return ae("summary")
                    }
                }), a.a.createElement("label", {
                    htmlFor: "form3_2",
                    onClick: L
                }, c("form.general.shareresult.opn.summaryonly"))))), a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.multipleresponse.lbl"),
                    tooltipMessage: c("form.general.multipleresponse.tooltip")
                }, a.a.createElement("div", {
                    className: "set"
                }, z.multipleResponse ? c("common.opn.allow") : c("common.opn.notallow")), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "fm"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "form4",
                    name: "form4",
                    checked: !!z.multipleResponse,
                    onClick: L,
                    onChange: function(e) {
                        var t = e.currentTarget.checked;
                        return q(A(A({}, z), {}, {
                            multipleResponse: t
                        }))
                    }
                }), a.a.createElement("label", {
                    htmlFor: "form4",
                    onClick: L
                }, c("common.select"))))), a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.editresponse.lbl"),
                    tooltipMessage: c("form.general.editresponse.tooltip")
                }, a.a.createElement("div", {
                    className: "set"
                }, z.revisable ? c("common.opn.allow") : c("common.opn.notallow")), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "fm"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "form5",
                    name: "form5",
                    checked: !!z.revisable,
                    onClick: L,
                    onChange: function(e) {
                        var t = e.currentTarget.checked;
                        return q(A(A({}, z), {}, {
                            revisable: t
                        }))
                    }
                }), a.a.createElement("label", {
                    htmlFor: "form5",
                    onClick: L
                }, c("common.select"))))), a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.resultscreen.lbl"),
                    tooltipMessage: c("form.general.resultscreen.tooltip")
                }, a.a.createElement("div", {
                    className: "set"
                }, z.limitPublishResult || !Z && !ee ? c("common.opn.notallow") : ne), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "fm"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "form6",
                    name: "form6",
                    checked: !te,
                    onClick: L,
                    onChange: function(e) {
                        var t = e.currentTarget.checked;
                        return q(A(A({}, z), {}, {
                            limitPublishResult: !t,
                            managerPublishResult: t ? ["url", "csv"] : []
                        }))
                    }
                }), a.a.createElement("label", {
                    htmlFor: "form6",
                    onClick: L
                }, c("common.select"))), a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id06",
                    className: l()("lw_selectbox_label", {
                        disabled: te
                    }),
                    onClick: L
                }, te ? "" : ne), a.a.createElement("select", {
                    id: "selectbox_id06",
                    className: "lw_selectbox_source",
                    onClick: L,
                    onChange: function(e) {
                        var t = e.currentTarget.value,
                            n = x("all" === t ? ["url", "csv"] : "csv" === t ? ["csv"] : ["url"]);
                        q(A(A({}, z), {}, {
                            limitPublishResult: !1,
                            managerPublishResult: n
                        }))
                    },
                    disabled: te,
                    value: Z && ee ? "all" : !Z && ee ? "csv" : Z && !ee ? "url" : ""
                }, a.a.createElement("option", {
                    value: "all"
                }, c("form.general.resultscreen.opn.linkcsv")), a.a.createElement("option", {
                    value: "url"
                }, c("form.general.resultscreen.opn.link")), a.a.createElement("option", {
                    value: "csv"
                }, c("form.general.resultscreen.opn.csv")))))), a.a.createElement(_.a, {
                    editing: V,
                    title: c("form.general.imgsize.max.title")
                }, a.a.createElement("div", {
                    className: "set"
                }, "".concat(z.allowableImageMaxSize, "MB")), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label",
                    onClick: L
                }, "".concat(z.allowableImageMaxSize, "MB")), a.a.createElement("select", {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    onClick: L,
                    value: z.allowableImageMaxSize,
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        q(A(A({}, z), {}, {
                            allowableImageMaxSize: t
                        }))
                    },
                    disabled: i("form")
                }, a.a.createElement("option", {
                    value: "2"
                }, "2MB"), a.a.createElement("option", {
                    value: "5"
                }, "5MB"), a.a.createElement("option", {
                    value: "10"
                }, "10MB"), a.a.createElement("option", {
                    value: "15"
                }, "15MB"))), a.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.a.createElement("li", null, c("form.general.imgsize.max.desc")))))), W && z.managerExpirationPeriodType && a.a.createElement(w, {
                    title: c("common.retentionperiod.title")
                }, a.a.createElement(_.a, {
                    title: c("form.general.retentionperiod.title"),
                    editing: V
                }, a.a.createElement("div", {
                    className: "set"
                }, Object(d.b)(z.managerExpirationPeriodType, N.c)), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement(h.a, {
                    name: "formExpireDate",
                    value: String(z.managerExpirationPeriodType),
                    options: Object.values(N.c).map((function(e) {
                        return A(A({}, e), {}, {
                            value: String(e.value)
                        })
                    })),
                    onChange: function(e) {
                        var t = e.target.value;
                        q(A(A({}, z), {}, {
                            managerExpirationPeriodType: t
                        }))
                    },
                    onClick: L
                }), a.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.a.createElement("li", null, a.a.createElement(m.a, {
                    i18nKey: "form.general.retentionperiod.desc"
                }))))))))
            }
        },
        2292: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return H
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                c = n(7),
                i = n.n(c),
                s = n(45),
                u = n(139),
                m = n(1699),
                f = n(28),
                d = n(44),
                b = n(1714),
                p = n(6),
                h = n(15),
                y = n(1693),
                v = n(1751),
                g = n(84),
                E = n(1698),
                j = n(1716),
                O = n(12),
                _ = n.n(O),
                w = n(1947),
                N = n(25),
                S = n(37),
                k = n(2086);

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            I.propTypes = {
                index: _.a.number.isRequired,
                template: _.a.shape({
                    domainId: _.a.string.isRequired,
                    formId: _.a.string.isRequired,
                    formTitle: _.a.object.isRequired,
                    templateId: _.a.string.isRequired,
                    templateType: _.a.string.isRequired,
                    thumbUrl: _.a.string.isRequired,
                    using: _.a.bool.isRequired,
                    category: _.a.string.isRequired
                }),
                errorHandler: _.a.func.isRequired,
                selected: _.a.bool.isRequired,
                onSelectChange: _.a.func.isRequired,
                onUsingChange: _.a.func.isRequired,
                onPopupClose: _.a.func.isRequired,
                onDragStart: _.a.func.isRequired,
                onDragEnd: _.a.func.isRequired,
                dragId: _.a.string.isRequired
            };
            var x = {
                ko_KR: "ko",
                ja_JP: "ja",
                en_US: "en",
                zh_CN: "zh_CN",
                zh_TW: "zh_TW"
            };

            function I(e) {
                var t = e.index,
                    n = e.template,
                    o = e.selected,
                    c = e.errorHandler,
                    i = e.onSelectChange,
                    m = e.onUsingChange,
                    h = e.onPopupClose,
                    y = e.onDragStart,
                    v = e.onDragEnd,
                    E = e.dragId,
                    j = Object(u.a)().t,
                    O = n.formTitle,
                    _ = n.templateId,
                    T = n.templateType,
                    I = n.thumbUrl,
                    A = n.using,
                    R = n.category,
                    P = Object(k.a)().editTemplate,
                    D = Object(g.b)(),
                    M = x[N.a],
                    L = C(Object(b.e)(), 1)[0],
                    F = C(Object(r.useState)(!1), 2),
                    U = F[0],
                    z = F[1],
                    q = C(Object(r.useState)(!1), 2),
                    Y = q[0],
                    H = q[1],
                    B = C(Object(r.useState)(""), 2),
                    X = B[0],
                    V = B[1],
                    $ = {
                        item: {
                            position: "relative"
                        },
                        upperDrop: {
                            position: "absolute",
                            height: "50%",
                            left: 0,
                            right: 0,
                            top: 0,
                            zIndex: L ? 10 : "unset"
                        },
                        underDrop: {
                            position: "absolute",
                            height: "50%",
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: L ? 10 : "unset"
                        }
                    };
                Object(r.useEffect)((function() {
                    L || z(!1)
                }), [!!L]);
                return a.a.createElement(b.d, {
                    tag: "div",
                    className: l()("lw_tr", {
                        selected: o,
                        dragging: U,
                        drop_top: Y && "top" === X,
                        drop: Y && "bottom" === X
                    }),
                    style: $.item,
                    onDragDrop: function() {
                        z(!1), H(!1), v(t, X)
                    },
                    onDragEnter: function() {
                        return H(!0)
                    },
                    onDragLeave: function() {
                        return H(!1)
                    },
                    id: E
                }, Y && a.a.createElement(a.a.Fragment, null, a.a.createElement(b.d, {
                    id: E,
                    tag: "span",
                    style: $.upperDrop,
                    onDragEnter: function() {
                        return V("top")
                    }
                }), a.a.createElement(b.d, {
                    id: E,
                    tag: "span",
                    style: $.underDrop,
                    onDragEnter: function() {
                        return V("bottom")
                    }
                })), a.a.createElement("div", {
                    className: "lw_td check"
                }, a.a.createElement(b.c, {
                    tag: "button",
                    className: "btn_drag",
                    onDragStart: function() {
                        z(!0), y(t, n, R)
                    },
                    id: E
                }, a.a.createElement("i", {
                    className: "blind"
                }, j("common.move")), !s.isMobile && a.a.createElement("span", {
                    className: "cst_tooltip"
                }, j("common.grabber.tooltip"))), a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_".concat(_),
                    value: _,
                    checked: o,
                    onChange: i,
                    disabled: "common" === T
                }), a.a.createElement("label", {
                    htmlFor: "check_".concat(_)
                }, a.a.createElement("i", {
                    className: "blind"
                }, j("common.select")))), a.a.createElement("div", {
                    className: "lw_td tit"
                }, a.a.createElement("span", {
                    className: "thumb"
                }, a.a.createElement("img", {
                    src: I,
                    width: "28",
                    height: "28",
                    alt: ""
                })), a.a.createElement("a", {
                    href: "#",
                    onClick: Object(S.a)((function() {
                        "common" !== T ? P(_).then((function(e) {
                            var t = e.formId,
                                n = e.templateId,
                                r = "".concat(p.a.FORM_URL, "/admin/templates/").concat(t, "/").concat(n);
                            f.a ? location.href = "".concat(r, "#w_inlink") : D.open(r, "Admin").onClose(h)
                        })).catch(c) : Object(d.c)((function(e) {
                            return {
                                type: "alert",
                                title: j("form.template.layer.defaulttemplate"),
                                onConfirm: e
                            }
                        })).then((function() {})).catch((function() {}))
                    }))
                }, O[M] || O[Object.keys(O)[0]] || j("form.template.blind.goback"))), a.a.createElement("div", {
                    className: "lw_td use"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "toggle_".concat(_),
                    checked: A,
                    onChange: m
                }), a.a.createElement("label", {
                    htmlFor: "toggle_".concat(_)
                }, j("template.usage.opn.use"))), U && a.a.createElement(w.a, {
                    name: O[M] || O[Object.keys(O)[0]] || j("form.template.blind.goback")
                }))
            }
            var A = n(1939),
                R = n(1984);

            function P(e) {
                return (P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function D(e, t, n, r, a, o, l) {
                try {
                    var c = e[o](l),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(r, a)
            }

            function M(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function L(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? M(Object(n), !0).forEach((function(t) {
                        F(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : M(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function F(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != P(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != P(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == P(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function U(e) {
                return function(e) {
                    if (Array.isArray(e)) return Y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || q(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || q(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                if (e) {
                    if ("string" == typeof e) return Y(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                }
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function H() {
                var e, t = Object(u.a)().t,
                    n = Object(h.e)().data.companyName,
                    o = Object(j.a)().isFreePlan,
                    c = Object(v.d)().isMobilePopup,
                    O = Object(k.a)(),
                    _ = O.fetchTemplates,
                    w = O.createTemplate,
                    N = O.deleteTemplates,
                    S = O.updateUsingTemplateSettings,
                    C = O.updateTemplateOrders,
                    T = Object(R.a)().errorHandler,
                    x = Object(g.b)(),
                    P = z(Object(b.e)(), 1)[0],
                    M = z(Object(r.useState)(window.innerWidth <= 767), 2),
                    q = M[0],
                    Y = M[1],
                    H = z(Object(r.useState)([]), 2),
                    B = H[0],
                    X = H[1],
                    V = z(Object(r.useState)([]), 2),
                    $ = V[0],
                    W = V[1],
                    K = z(Object(r.useState)(!1), 2),
                    G = K[0],
                    J = K[1],
                    Q = z(Object(r.useState)(!1), 2),
                    Z = Q[0],
                    ee = Q[1],
                    te = z(Object(r.useState)(!1), 2),
                    ne = te[0],
                    re = te[1],
                    ae = z(Object(r.useState)(-1), 2),
                    oe = ae[0],
                    le = ae[1],
                    ce = z(Object(r.useState)(""), 2),
                    ie = ce[0],
                    se = ce[1],
                    ue = z(Object(r.useState)({}), 2),
                    me = ue[0],
                    fe = ue[1],
                    de = z(Object(r.useState)([]), 2),
                    be = de[0],
                    pe = de[1],
                    he = z(Object(r.useState)([]), 2),
                    ye = he[0],
                    ve = he[1],
                    ge = z(Object(r.useState)({}), 2),
                    Ee = ge[0],
                    je = ge[1],
                    Oe = Object(r.useRef)(),
                    _e = Object(r.useRef)(),
                    we = Object(r.useRef)(null),
                    Ne = !!$.length,
                    Se = ((null === (e = Oe.current) || void 0 === e ? void 0 : e.flatMap((function(e) {
                        return e.value
                    }))) || []).filter((function(e) {
                        return "common" !== e.templateType
                    })),
                    ke = 0 !== $.length && $.length === Se.length,
                    Ce = function(e) {
                        var t = q ? window.scrollY : we.current.scrollTop;
                        q ? window.scrollTo(0, t + e) : we.current.scrollTop = t + e
                    };
                Object(r.useEffect)((function() {
                    var e = function() {
                        return Y(window.innerWidth <= 767)
                    };
                    return window.addEventListener("resize", e), window.addEventListener("orientationchange", e),
                        function() {
                            window.removeEventListener("resize", e), window.removeEventListener("orientationchange", e)
                        }
                }), []), Object(r.useEffect)((function() {
                    if (P) {
                        var e = we.current.getBoundingClientRect(),
                            t = q ? we.current.offsetTop : e.top,
                            n = q ? window.innerHeight : e.bottom;
                        P.currY < t + 50 ? Ce(-10) : P.currY > n - 50 && Ce(10)
                    }
                }), [P]);
                var Te = function() {
                        J(!1), ee(!1), re(!1), X(Oe.current), ve([]), W([])
                    },
                    xe = function() {
                        return _().then((function(e) {
                            var t = e.templates,
                                n = e.totalCount,
                                r = Object.keys(t).map((function(e) {
                                    return {
                                        category: e,
                                        value: t[e]
                                    }
                                }));
                            Oe.current = r, _e.current = n, X(r)
                        })).catch(T)
                    };
                Object(r.useEffect)((function() {
                    window.refreshFormTemplateList = xe
                }), []), Object(r.useEffect)((function() {
                    window.refreshFormTemplateList = xe
                }), []);
                var Ie = function(e) {
                    if (!Object(d.d)(e)) {
                        var t = e.response,
                            n = (t = void 0 === t ? {} : t).data;
                        "NOT_EXISTS_TEMPLATE" === (n = void 0 === n ? {} : n).code ? T(e, (function() {
                            Te(), xe()
                        })) : T(e)
                    }
                };
                Object(r.useEffect)((function() {
                    xe()
                }), []);
                var Ae = function(e) {
                        if (e.target.checked) return W(Se.map((function(e) {
                            return e.templateId
                        })));
                        W([])
                    },
                    Re = function(e, t, n) {
                        var r = i.a.cloneDeep(B.find((function(e) {
                            return e.category === n
                        })).value);
                        r.splice(e, 1), fe(t), le(e), se(n), pe(r)
                    },
                    Pe = function(e, t) {
                        var n = U(be),
                            r = "top" === t ? e < oe ? e : e - 1 : e < oe ? e + 1 : e;
                        n.splice(r, 0, me);
                        var a = B.findIndex((function(e) {
                                return e.category === ie
                            })),
                            o = i.a.cloneDeep(B);
                        o[a].value = n, X(o);
                        var l = n.map((function(e) {
                            return e.templateId
                        }));
                        je(L(L({}, Ee), {}, F({}, ie, l))), re(!0)
                    },
                    De = Object(r.useMemo)((function() {
                        return a.a.createElement(a.a.Fragment, null, B.map((function(e, r) {
                            if (0 !== e.value.length) return a.a.createElement(a.a.Fragment, {
                                key: r
                            }, a.a.createElement("div", {
                                className: "lw_tr"
                            }, a.a.createElement("div", {
                                className: "lw_td"
                            }, a.a.createElement("strong", {
                                className: "title"
                            }, function(e, n) {
                                switch (e) {
                                    case "domain":
                                        return t("form.template.lbl.category.domain", {
                                            domain: n
                                        });
                                    case "edu":
                                        return t("form.template.lbl.category.edu");
                                    case "option":
                                        return t("form.template.lbl.category.opinion");
                                    case "report":
                                        return t("form.template.lbl.category.report");
                                    case "safetycheck":
                                        return t("form.template.lbl.category.safetycheack");
                                    case "schedule":
                                        return t("form.template.lbl.category.schedule")
                                }
                            }(e.category, n)))), e.value.map((function(t, n) {
                                var r = t.templateId;
                                return a.a.createElement(I, {
                                    key: r,
                                    index: n,
                                    template: t,
                                    selected: $.includes(r),
                                    errorHandler: Ie,
                                    onSelectChange: function(e) {
                                        var t = e.target,
                                            n = t.checked,
                                            r = t.value;
                                        W(n ? [].concat(U($), [r]) : $.filter((function(e) {
                                            return e !== r
                                        })))
                                    },
                                    onUsingChange: function(e) {
                                        var t = e.target.checked;
                                        G || J(!0);
                                        var n = B.map((function(e) {
                                            var n = e.value.map((function(e) {
                                                return e.templateId === r ? L(L({}, e), {}, {
                                                    using: t
                                                }) : e
                                            }));
                                            return L(L({}, e), {}, {
                                                value: n
                                            })
                                        }));
                                        X(n), ye.find((function(e) {
                                            return e.templateId === r
                                        })) ? ve(ye.filter((function(e) {
                                            return e.templateId !== r
                                        }))) : ve([].concat(U(ye), [{
                                            templateId: r,
                                            using: t
                                        }]))
                                    },
                                    onPopupClose: xe,
                                    onDragStart: Re,
                                    onDragEnd: Pe,
                                    dragId: e.category
                                })
                            })))
                        })))
                    }), [B, $, G, me]);
                return a.a.createElement(y.c, {
                    breadcrumbs: [{
                        label: t("gnb.service")
                    }],
                    banners: U(o("form") ? [m.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(y.b, {
                    className: "service fix_layout",
                    taskClassName: l()({
                        headless: Ne || Z,
                        ui_freeplus: o("form")
                    }),
                    title: t("common.service.form"),
                    guide: "/adm-svcfm-tpl-qm",
                    tabs: c ? A.g : A.d,
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            function e() {
                                Te(), xe()
                            }
                            s.isFirefox ? x.open("/public/form-template/new", "Admin").onClose(e) : w().then((function(t) {
                                var n = t.formId,
                                    r = "".concat(p.a.FORM_URL, "/admin/templates/").concat(n, "/new");
                                f.a ? location.href = "".concat(r, "#w_inlink") : x.open(r, "Admin").onClose(e)
                            })).catch(Ie)
                        }
                    }, t("form.template.btn.addtemplate")),
                    sticky: !0,
                    stickyClassName: l()({
                        headless: Ne || Z
                    }),
                    headless: Ne || Z,
                    onLeave: function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!(G || ne || Ne)) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(E.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var o = e.apply(t, n);

                                function l(e) {
                                    D(o, r, a, l, c, "next", e)
                                }

                                function c(e) {
                                    D(o, r, a, l, c, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }()
                }, a.a.createElement("section", {
                    className: l()("fix_contents form_template ", {
                        edit_mode: Ne || G,
                        drag_mode: Z,
                        ui_freeplus: o("form")
                    })
                }, a.a.createElement("div", {
                    className: "editing_bar",
                    style: Ne || G || Z ? {
                        display: "block"
                    } : {}
                }, (G || Z) && a.a.createElement("button", {
                    type: "button",
                    className: "btn_save",
                    onClick: function() {
                        Object(d.c)((function(e) {
                            return {
                                title: t("common.alert.confirmsave.tit"),
                                description: t("common.alert.confirmsave.desc.ten"),
                                onConfirm: e,
                                onCancel: d.c.close
                            }
                        })).then((function() {
                            return 0 !== ye.length ? S(ye) : Promise.resolve()
                        })).then((function() {
                            return Ee ? C(Ee) : Promise.resolve()
                        })).then((function() {
                            Oe.current = B, Te()
                        })).catch(Ie)
                    }
                }, t("common.save")), Ne && a.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        var e = Oe.current.flatMap((function(e) {
                                return e.value
                            })),
                            n = $.filter((function(t) {
                                return e.find((function(e) {
                                    var n = e.templateId,
                                        r = e.using;
                                    return n === t && !0 === r
                                }))
                            })).length,
                            r = !!e.filter((function(e) {
                                var t = e.templateId;
                                return !0 === e.using && !$.find((function(e) {
                                    return e === t
                                }))
                            })).length;
                        if ($.length === e.length || !r) return Object(d.c)((function() {
                            return {
                                type: "alert",
                                title: t("form.alert.error.minimumtemplate"),
                                onConfirm: d.c.close
                            }
                        }));
                        var a = n === $.length,
                            o = !!n && n < $.length;
                        Object(d.c)((function(e, n) {
                            return {
                                type: "alert",
                                title: a ? "".concat(t("form.alert.error.usetemplate"), " ").concat(t("form.template.layer.inuse.confirmdelete.2")) : "".concat(o ? "".concat(t("form.template.layer.inuse.confirmdelete.1"), " ") : "").concat(t("form.template.layer.inuse.confirmdelete.2")),
                                description: t("form.template.layer.confirmdelete.desc"),
                                onConfirm: e,
                                onCancel: n
                            }
                        })).then((function() {
                            N($).then((function() {
                                xe(), W([])
                            })).catch(Ie)
                        })).catch((function() {}))
                    }
                }, t("form.template.selected.delete")), (G || Z || Ne) && a.a.createElement("button", {
                    type: "button",
                    className: "btn_cancel",
                    onClick: function() {
                        Object(E.a)().then(Te).catch((function() {}))
                    }
                }, t("common.cancel"))), a.a.createElement("div", {
                    className: "fix_head"
                }, a.a.createElement("div", {
                    className: "list_head"
                }, q && a.a.createElement(a.a.Fragment, null, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all01",
                    checked: ke,
                    onChange: Ae,
                    disabled: 0 === Se.length
                }), a.a.createElement("label", {
                    htmlFor: "check_all01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, t("form.formlist.lbl.allselect")))), a.a.createElement("h1", null, a.a.createElement("span", {
                    className: "group_name"
                }, t("form.template.lbl.total")), a.a.createElement("em", {
                    className: "cnt"
                }, _e.current)), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_move",
                    onClick: function() {
                        return ee(!0)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, t("form.template.blind.move")))))), a.a.createElement("div", {
                    className: "fix_body"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_form_head"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all01",
                    checked: ke,
                    onChange: Ae,
                    disabled: 0 === Se.length
                }), a.a.createElement("label", {
                    htmlFor: "check_all01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, t("form.template.blind.selectall")))), a.a.createElement("div", {
                    className: "lw_th tit"
                }, t("form.template.lbl.template")), a.a.createElement("div", {
                    className: "lw_th use"
                }, t("form.template.lbl.usage")))), a.a.createElement("div", {
                    className: "lw_table_scoll",
                    ref: we
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_form"
                }, De))))))
            }
        },
        2295: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                c = n(7),
                i = n.n(c),
                s = n(45),
                u = n(139),
                m = n(1961),
                f = n(1939),
                d = n(1984),
                b = function(e) {
                    var t = e.contact,
                        n = e.onSelect,
                        r = t.contactNo,
                        o = t.name,
                        l = t.nickName,
                        c = t.i18nName,
                        i = t.organization,
                        s = t.domainName,
                        u = t.email,
                        m = t.levelName,
                        f = t.positionName,
                        d = t.executive,
                        b = f && m ? "".concat(f, "/").concat(m) : f || m || "",
                        p = d ? a.a.createElement("em", null, b) : b;
                    return a.a.createElement("li", {
                        className: "has_txt",
                        onMouseDown: function() {
                            return n({
                                id: r,
                                name: o
                            })
                        }
                    }, a.a.createElement("div", {
                        className: "infor"
                    }, a.a.createElement("div", {
                        className: "name_box"
                    }, a.a.createElement("strong", {
                        className: "name"
                    }, o), a.a.createElement("span", {
                        lang: "en",
                        className: "lang"
                    }, c), a.a.createElement("span", {
                        className: "nick"
                    }, l && "[".concat(l, "]"))), a.a.createElement("div", {
                        className: "txt"
                    }, a.a.createElement("strong", {
                        className: "position"
                    }, p), a.a.createElement("span", {
                        className: "team"
                    }, i), a.a.createElement("span", {
                        className: "corp"
                    }, s), a.a.createElement("span", {
                        className: "email"
                    }, u))))
                };

            function p(e) {
                return function(e) {
                    if (Array.isArray(e)) return v(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || y(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || y(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                if (e) {
                    if ("string" == typeof e) return v(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                }
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.keywordReset,
                    n = e.showRemoveButton,
                    o = void 0 === n || n,
                    c = e.onSelect,
                    y = Object(u.a)().t,
                    v = Object(d.a)().errorHandler,
                    g = Object(r.useRef)(null),
                    E = h(Object(r.useState)(""), 2),
                    j = E[0],
                    O = E[1],
                    _ = h(Object(r.useState)(!1), 2),
                    w = _[0],
                    N = _[1],
                    S = h(Object(r.useState)(!1), 2),
                    k = S[0],
                    C = S[1],
                    T = h(Object(r.useState)(!1), 2),
                    x = T[0],
                    I = T[1],
                    A = h(Object(r.useState)([]), 2),
                    R = A[0],
                    P = A[1],
                    D = h(Object(r.useState)(0), 2),
                    M = D[0],
                    L = D[1],
                    F = h(Object(r.useState)(0), 2),
                    U = F[0],
                    z = F[1],
                    q = h(Object(r.useState)(!1), 2),
                    Y = q[0],
                    H = q[1],
                    B = function() {
                        P([]), L(0), z(0)
                    },
                    X = function(e, t) {
                        return e ? (I(!0), m.b.searchContact({
                            query: e,
                            startIndex: t,
                            rowCount: f.a
                        }).then((function(e) {
                            var n = e.contactUsers,
                                r = e.totalCount;
                            I(!1), P((function(e) {
                                return 0 === t ? n : [].concat(p(e), p(n))
                            })), L(r), z(t + f.a)
                        })).catch(v)) : Promise.resolve(B())
                    },
                    V = Object(r.useCallback)(i.a.debounce(X, 300), []),
                    $ = Object(r.useMemo)((function() {
                        return R.map((function(e) {
                            return a.a.createElement(b, {
                                key: e.contactNo,
                                contact: e,
                                onSelect: function(e) {
                                    O(e.name), c(e)
                                }
                            })
                        }))
                    }), [R]);
                return Object(r.useEffect)((function() {
                    t && O("")
                }), [t]), Object(r.useEffect)((function() {
                    return x || U > M ? C(!1) : void(k && X(j, U).then((function() {
                        return C(!1)
                    })))
                }), [k]), Object(r.useEffect)((function() {
                    B(), w && V(j, 0)
                }), [j]), a.a.createElement("div", {
                    className: "srch_member"
                }, a.a.createElement("div", {
                    className: l()("task", {
                        is_typing: w
                    }),
                    onScroll: function(e) {
                        var t = e.target;
                        t.offsetHeight + t.scrollTop >= t.scrollHeight && C(!0)
                    }
                }, a.a.createElement("input", {
                    type: "text",
                    ref: g,
                    placeholder: y("form.delegatewriter.from.mmbr.plhd"),
                    value: j,
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        O(t), c(void 0)
                    },
                    onFocus: function() {
                        return N(!0)
                    },
                    onBlur: function() {
                        var e;
                        Y ? null === (e = g.current) || void 0 === e || e.focus() : N(!1), H(!1)
                    }
                }), o && j && a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        O(""), c(void 0)
                    }
                }, y("form.alert.error.delete")), w && M > 0 && a.a.createElement("ul", {
                    className: "member_list",
                    onMouseDown: s.isIE ? function(e) {
                        return H(e.target === e.currentTarget)
                    } : void 0
                }, $)))
            }
        },
        2488: function(e, t, n) {
            var r;
            r = function(e, t) {
                return function(e) {
                    var t = {};

                    function n(r) {
                        if (t[r]) return t[r].exports;
                        var a = t[r] = {
                            i: r,
                            l: !1,
                            exports: {}
                        };
                        return e[r].call(a.exports, a, a.exports, n), a.l = !0, a.exports
                    }
                    return n.m = e, n.c = t, n.d = function(e, t, r) {
                        n.o(e, t) || Object.defineProperty(e, t, {
                            enumerable: !0,
                            get: r
                        })
                    }, n.r = function(e) {
                        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                            value: "Module"
                        }), Object.defineProperty(e, "__esModule", {
                            value: !0
                        })
                    }, n.t = function(e, t) {
                        if (1 & t && (e = n(e)), 8 & t) return e;
                        if (4 & t && "object" == typeof e && e && e.__esModule) return e;
                        var r = Object.create(null);
                        if (n.r(r), Object.defineProperty(r, "default", {
                                enumerable: !0,
                                value: e
                            }), 2 & t && "string" != typeof e)
                            for (var a in e) n.d(r, a, function(t) {
                                return e[t]
                            }.bind(null, a));
                        return r
                    }, n.n = function(e) {
                        var t = e && e.__esModule ? function() {
                            return e.default
                        } : function() {
                            return e
                        };
                        return n.d(t, "a", t), t
                    }, n.o = function(e, t) {
                        return Object.prototype.hasOwnProperty.call(e, t)
                    }, n.p = "", n(n.s = 0)
                }([function(e, t, n) {
                    "use strict";
                    Object.defineProperty(t, "__esModule", {
                        value: !0
                    });
                    var r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                            return typeof e
                        } : function(e) {
                            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                        },
                        a = function() {
                            function e(e, t) {
                                for (var n = 0; n < t.length; n++) {
                                    var r = t[n];
                                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
                                }
                            }
                            return function(t, n, r) {
                                return n && e(t.prototype, n), r && e(t, r), t
                            }
                        }(),
                        o = s(n(1)),
                        l = s(n(2)),
                        c = s(n(3)),
                        i = s(n(6));

                    function s(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        }
                    }
                    var u = function(e) {
                        function t(e) {
                            ! function(e, t) {
                                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                            }(this, t);
                            var n = function(e, t) {
                                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                                return !t || "object" != typeof t && "function" != typeof t ? e : t
                            }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e));
                            return n.getContainer = function() {
                                return n.props.containment || window
                            }, n.addEventListener = function(e, t, r, a) {
                                n.debounceCheck || (n.debounceCheck = {});
                                var o = void 0,
                                    l = function() {
                                        o = null, n.check()
                                    },
                                    c = {
                                        target: e,
                                        fn: a > -1 ? function() {
                                            o || (o = setTimeout(l, a || 0))
                                        } : function() {
                                            clearTimeout(o), o = setTimeout(l, r || 0)
                                        },
                                        getLastTimeout: function() {
                                            return o
                                        }
                                    };
                                e.addEventListener(t, c.fn), n.debounceCheck[t] = c
                            }, n.startWatching = function() {
                                n.debounceCheck || n.interval || (n.props.intervalCheck && (n.interval = setInterval(n.check, n.props.intervalDelay)), n.props.scrollCheck && n.addEventListener(n.getContainer(), "scroll", n.props.scrollDelay, n.props.scrollThrottle), n.props.resizeCheck && n.addEventListener(window, "resize", n.props.resizeDelay, n.props.resizeThrottle), !n.props.delayedCall && n.check())
                            }, n.stopWatching = function() {
                                if (n.debounceCheck)
                                    for (var e in n.debounceCheck)
                                        if (n.debounceCheck.hasOwnProperty(e)) {
                                            var t = n.debounceCheck[e];
                                            clearTimeout(t.getLastTimeout()), t.target.removeEventListener(e, t.fn), n.debounceCheck[e] = null
                                        } n.debounceCheck = null, n.interval && (n.interval = clearInterval(n.interval))
                            }, n.check = function() {
                                var e, t = n.node,
                                    a = void 0;
                                if (!t) return n.state;
                                if (e = function(e) {
                                        return void 0 === e.width && (e.width = e.right - e.left), void 0 === e.height && (e.height = e.bottom - e.top), e
                                    }(n.roundRectDown(t.getBoundingClientRect())), n.props.containment) {
                                    var o = n.props.containment.getBoundingClientRect();
                                    a = {
                                        top: o.top,
                                        left: o.left,
                                        bottom: o.bottom,
                                        right: o.right
                                    }
                                } else a = {
                                    top: 0,
                                    left: 0,
                                    bottom: window.innerHeight || document.documentElement.clientHeight,
                                    right: window.innerWidth || document.documentElement.clientWidth
                                };
                                var l = n.props.offset || {};
                                "object" === (void 0 === l ? "undefined" : r(l)) && (a.top += l.top || 0, a.left += l.left || 0, a.bottom -= l.bottom || 0, a.right -= l.right || 0);
                                var c = {
                                        top: e.top >= a.top,
                                        left: e.left >= a.left,
                                        bottom: e.bottom <= a.bottom,
                                        right: e.right <= a.right
                                    },
                                    s = e.height > 0 && e.width > 0,
                                    u = s && c.top && c.left && c.bottom && c.right;
                                if (s && n.props.partialVisibility) {
                                    var m = e.top <= a.bottom && e.bottom >= a.top && e.left <= a.right && e.right >= a.left;
                                    "string" == typeof n.props.partialVisibility && (m = c[n.props.partialVisibility]), u = n.props.minTopValue ? m && e.top <= a.bottom - n.props.minTopValue : m
                                }
                                "string" == typeof l.direction && "number" == typeof l.value && (console.warn("[notice] offset.direction and offset.value have been deprecated. They still work for now, but will be removed in next major version. Please upgrade to the new syntax: { %s: %d }", l.direction, l.value), u = (0, i.default)(l, e, a));
                                var f = n.state;
                                return n.state.isVisible !== u && (f = {
                                    isVisible: u,
                                    visibilityRect: c
                                }, n.setState(f), n.props.onChange && n.props.onChange(u)), f
                            }, n.state = {
                                isVisible: null,
                                visibilityRect: {}
                            }, n
                        }
                        return function(e, t) {
                            if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                            e.prototype = Object.create(t && t.prototype, {
                                constructor: {
                                    value: e,
                                    enumerable: !1,
                                    writable: !0,
                                    configurable: !0
                                }
                            }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                        }(t, e), a(t, [{
                            key: "componentDidMount",
                            value: function() {
                                this.node = l.default.findDOMNode(this), this.props.active && this.startWatching()
                            }
                        }, {
                            key: "componentWillUnmount",
                            value: function() {
                                this.stopWatching()
                            }
                        }, {
                            key: "componentDidUpdate",
                            value: function(e) {
                                this.node = l.default.findDOMNode(this), this.props.active && !e.active ? (this.setState({
                                    isVisible: null,
                                    visibilityRect: {}
                                }), this.startWatching()) : this.props.active || this.stopWatching()
                            }
                        }, {
                            key: "roundRectDown",
                            value: function(e) {
                                return {
                                    top: Math.floor(e.top),
                                    left: Math.floor(e.left),
                                    bottom: Math.floor(e.bottom),
                                    right: Math.floor(e.right)
                                }
                            }
                        }, {
                            key: "render",
                            value: function() {
                                return this.props.children instanceof Function ? this.props.children({
                                    isVisible: this.state.isVisible,
                                    visibilityRect: this.state.visibilityRect
                                }) : o.default.Children.only(this.props.children)
                            }
                        }]), t
                    }(o.default.Component);
                    u.defaultProps = {
                        active: !0,
                        partialVisibility: !1,
                        minTopValue: 0,
                        scrollCheck: !1,
                        scrollDelay: 250,
                        scrollThrottle: -1,
                        resizeCheck: !1,
                        resizeDelay: 250,
                        resizeThrottle: -1,
                        intervalCheck: !0,
                        intervalDelay: 100,
                        delayedCall: !1,
                        offset: {},
                        containment: null,
                        children: o.default.createElement("span", null)
                    }, u.propTypes = {
                        onChange: c.default.func,
                        active: c.default.bool,
                        partialVisibility: c.default.oneOfType([c.default.bool, c.default.oneOf(["top", "right", "bottom", "left"])]),
                        delayedCall: c.default.bool,
                        offset: c.default.oneOfType([c.default.shape({
                            top: c.default.number,
                            left: c.default.number,
                            bottom: c.default.number,
                            right: c.default.number
                        }), c.default.shape({
                            direction: c.default.oneOf(["top", "right", "bottom", "left"]),
                            value: c.default.number
                        })]),
                        scrollCheck: c.default.bool,
                        scrollDelay: c.default.number,
                        scrollThrottle: c.default.number,
                        resizeCheck: c.default.bool,
                        resizeDelay: c.default.number,
                        resizeThrottle: c.default.number,
                        intervalCheck: c.default.bool,
                        intervalDelay: c.default.number,
                        containment: "undefined" != typeof window ? c.default.instanceOf(window.Element) : c.default.any,
                        children: c.default.oneOfType([c.default.element, c.default.func]),
                        minTopValue: c.default.number
                    }, t.default = u
                }, function(t, n) {
                    t.exports = e
                }, function(e, n) {
                    e.exports = t
                }, function(e, t, n) {
                    e.exports = n(4)()
                }, function(e, t, n) {
                    "use strict";
                    var r = n(5);

                    function a() {}
                    e.exports = function() {
                        function e(e, t, n, a, o, l) {
                            if (l !== r) {
                                var c = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                                throw c.name = "Invariant Violation", c
                            }
                        }

                        function t() {
                            return e
                        }
                        e.isRequired = e;
                        var n = {
                            array: e,
                            bool: e,
                            func: e,
                            number: e,
                            object: e,
                            string: e,
                            symbol: e,
                            any: e,
                            arrayOf: t,
                            element: e,
                            instanceOf: t,
                            node: e,
                            objectOf: t,
                            oneOf: t,
                            oneOfType: t,
                            shape: t,
                            exact: t
                        };
                        return n.checkPropTypes = a, n.PropTypes = n, n
                    }
                }, function(e, t, n) {
                    "use strict";
                    e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
                }, function(e, t, n) {
                    "use strict";
                    e.exports = function(e, t, n) {
                        var r = e.direction,
                            a = e.value;
                        switch (r) {
                            case "top":
                                return n.top + a < t.top && n.bottom > t.bottom && n.left < t.left && n.right > t.right;
                            case "left":
                                return n.left + a < t.left && n.bottom > t.bottom && n.top < t.top && n.right > t.right;
                            case "bottom":
                                return n.bottom - a > t.bottom && n.left < t.left && n.right > t.right && n.top < t.top;
                            case "right":
                                return n.right - a > t.right && n.left < t.left && n.top < t.top && n.bottom > t.bottom
                        }
                    }
                }])
            }, e.exports = r(n(0), n(64))
        }
    }
]);
//# sourceMappingURL=26.26f9b9d656e68dc6acea.js.map