(window.webpackJsonp = window.webpackJsonp || []).push([
    [1216], {
        1709: function(t, e, r) {
            "use strict";
            r.d(e, "a", (function() {
                return n
            })), r.d(e, "g", (function() {
                return o
            })), r.d(e, "c", (function() {
                return i
            })), r.d(e, "b", (function() {
                return u
            })), r.d(e, "d", (function() {
                return c
            })), r.d(e, "f", (function() {
                return s
            })), r.d(e, "e", (function() {
                return f
            }));
            var a = r(140),
                n = ["byte", "KB", "MB", "GB", "TB"];

            function o(t, e) {
                var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof t) return t;
                var o = n.findIndex((function(t) {
                        return t === r
                    })),
                    i = n.findIndex((function(t) {
                        return t === e
                    }));
                return (t / Math.pow(1024, i - o)).toFixed(a)
            }

            function i(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof t ? t : u(l(e, t), r)
            }

            function l(t, e) {
                return "KB" === t ? 1024 * e : "MB" === t ? 1024 * e * 1024 : "GB" === t ? 1024 * e * 1024 * 1024 : e
            }

            function u(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return t > Math.pow(1024, 4) ? "".concat((t / Math.pow(1024, 4)).toFixed(r)).concat(e, "TB") : t >= Math.pow(1024, 3) ? "".concat((t / Math.pow(1024, 3)).toFixed(r)).concat(e, "GB") : t >= Math.pow(1024, 2) ? "".concat((t / Math.pow(1024, 2)).toFixed(r)).concat(e, "MB") : "".concat((t / 1024).toFixed(r)).concat(e, "KB")
            }

            function c(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    r = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof t) return t;
                var n = Object.assign({}, r ? {
                    zone: r
                } : {});
                return a.DateTime.fromMillis(t, n).toFormat(e)
            }

            function s(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return t ? a.DateTime.fromISO(t).toFormat(e) : ""
            }

            function f(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(t) || 0).toFixed(e)
            }
        },
        1712: function(t, e, r) {
            "use strict";
            r.d(e, "a", (function() {
                return m
            }));
            var a = r(0),
                n = r(7),
                o = r.n(n),
                i = r(1696),
                l = r(175);

            function u(t) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function c(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, a)
                }
                return r
            }

            function s(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? c(Object(r), !0).forEach((function(e) {
                        f(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : c(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function f(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != u(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var a = r.call(t, e || "default");
                            if ("object" != u(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == u(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function d(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return b(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? b(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function m(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(t) {
                        return t
                    },
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(t) {
                        return t
                    },
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    u = Object(i.c)(n),
                    c = Object(a.useState)(null),
                    f = d(c, 2),
                    b = f[0],
                    m = f[1],
                    y = Object(a.useState)(null),
                    p = d(y, 2),
                    v = p[0],
                    h = p[1],
                    g = Object(a.useRef)(b),
                    O = Object(a.useRef)(b),
                    j = Object(a.useRef)(t),
                    E = Object(a.useRef)(r),
                    S = Object(a.useRef)(e);
                Object(a.useLayoutEffect)((function() {
                    n.disableInitialLoad || N()
                }), []), Object(a.useEffect)((function() {
                    O.current = b
                }), [b]);
                var w = function(t) {
                        if (o.a.isString(t)) return u.get(t);
                        if (o.a.isPlainObject(t)) return u(t);
                        if (o.a.isFunction(t)) return Promise.resolve(t());
                        if (Array.isArray(t)) {
                            var e = t.map((function(t) {
                                if (o.a.isString(t)) return u.get(t);
                                if (o.a.isPlainObject(t)) return u(t);
                                if (o.a.isFunction(t)) return Promise.resolve(t());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(e)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    N = function(t, e, r) {
                        return t && (j.current = t), e && (S.current = e), r && (E.current = r), n.useLoading && l.a.show(), w(j.current).then((function(t) {
                            var e = S.current(t);
                            return g.current = e, O.current = e, m(e), h(null), e
                        })).catch((function(t) {
                            var e = E.current(t);
                            h(e)
                        })).finally((function() {
                            n.useLoading && l.a.hide()
                        }))
                    },
                    A = function(t, e) {
                        m((function(r) {
                            var a = function t(e, r) {
                                if (!o.a.isPlainObject(e) || !o.a.isPlainObject(r)) return e;
                                var a = s({}, e);
                                for (var n in r) a[n] = Object.prototype.hasOwnProperty.call(e, n) ? t(e[n], r[n]) : r[n];
                                return a
                            }(o.a.isFunction(t) ? t(r) : t, r);
                            return O.current = a, e && Q(), a
                        }))
                    },
                    C = function() {
                        m(g.current)
                    },
                    Q = function() {
                        g.current = O.current
                    },
                    P = !o.a.isEqual(g.current, O.current),
                    D = function() {
                        return !o.a.isEqual(g.current, O.current)
                    },
                    M = function() {
                        return g.current
                    };
                return {
                    data: b,
                    errorData: v,
                    setData: function(t, e) {
                        var r;
                        return m((function(a) {
                            return r = o.a.isFunction(t) ? t(a) : t, O.current = r, e && Q(), r
                        })), r
                    },
                    mergeData: A,
                    reloadData: N,
                    resetData: C,
                    commitData: Q,
                    dataChanged: P,
                    isDataChanged: D,
                    getOriginalData: M
                }
            }
        },
        1928: function(t, e, r) {
            "use strict";
            var a;
            r.d(e, "a", (function() {
                    return a
                })), r.d(e, "c", (function() {
                    return n
                })), r.d(e, "e", (function() {
                    return i
                })), r.d(e, "d", (function() {
                    return o
                })), r.d(e, "b", (function() {
                    return b
                })),
                function(t) {
                    t.NORMAL = "#22d357", t.LACK = "#f0d60c", t.EXCESS = "#fd472b", t.REST = "#515265"
                }(a || (a = {}));
            var n = {
                    responsive: !1,
                    cutout: "80%",
                    plugins: {
                        legend: {
                            display: !1
                        },
                        tooltip: {
                            enabled: !1
                        }
                    }
                },
                o = function(t) {
                    return t ? t.isExcess ? a.EXCESS : t.isLack ? a.LACK : a.NORMAL : a.NORMAL
                },
                i = function(t) {
                    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return (Number.isNaN(t) ? 0 : 100 * t).toFixed(e)
                },
                l = r(0),
                u = r.n(l),
                c = r(139),
                s = r(1765);

            function f(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return d(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function b(t) {
                var e = t.data,
                    r = t.backgroundColor,
                    a = t.doughnutOptions,
                    o = void 0 === a ? {} : a,
                    d = t.width,
                    b = void 0 === d ? 125 : d,
                    m = t.height,
                    y = void 0 === m ? 125 : m,
                    p = t.hoverOptions,
                    v = t.children,
                    h = Object(c.a)().t,
                    g = f(Object(l.useState)(0), 2),
                    O = g[0],
                    j = g[1],
                    E = Object(l.useMemo)((function() {
                        return e.reduce((function(t, e) {
                            return t + e
                        }), 0)
                    }), [e]),
                    S = Object(l.useMemo)((function() {
                        return {
                            datasets: [{
                                borderWidth: 1,
                                data: e,
                                backgroundColor: r,
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            }]
                        }
                    }), [r, e]);
                return Object(l.useEffect)((function() {
                    var t = document.querySelector("canvas.chartjs-render-monitor");
                    t && (t.style.transform = "scale(1.04)")
                }), []), u.a.createElement("div", {
                    className: "graph"
                }, u.a.createElement(s.a, {
                    data: S,
                    width: b,
                    height: y,
                    options: Object.assign(Object.assign(Object.assign({}, n), o), {
                        onHover: function(t, e) {
                            var r;
                            p && e[0] && j(null === (r = e[0]) || void 0 === r ? void 0 : r.index)
                        }
                    })
                }), u.a.createElement("div", {
                    className: "capacity"
                }, v ? u.a.createElement(u.a.Fragment, null, v) : u.a.createElement(u.a.Fragment, null, u.a.createElement("span", {
                    className: "data"
                }, u.a.createElement("strong", null, i(function(t, e) {
                    return 0 === e || 0 === t || Number.isNaN(t) || Number.isNaN(e) ? 0 : t > e ? 1 : t / e
                }(S.datasets[0].data[O], E))), "%"), u.a.createElement("span", {
                    className: "tit"
                }, p ? p.label[O] : h("stat.drive.usage.inuse.lbl")))))
            }
        },
        1983: function(t, e, r) {
            "use strict";
            r.d(e, "a", (function() {
                return v
            })), r.d(e, "b", (function() {
                return h
            }));
            var a = r(0),
                n = r.n(a),
                o = r(10),
                i = r(12),
                l = r.n(i),
                u = r(37);

            function c(t) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }
            var s = ["Tag", "className", "desc", "shouldShow", "iconClassName", "iconDesc", "children", "style"];

            function f(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, a)
                }
                return r
            }

            function d(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != c(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var a = r.call(t, e || "default");
                            if ("object" != c(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == c(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function b(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return m(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? m(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function y() {
                return (y = Object.assign ? Object.assign.bind() : function(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var r = arguments[e];
                        for (var a in r)({}).hasOwnProperty.call(r, a) && (t[a] = r[a])
                    }
                    return t
                }).apply(null, arguments)
            }

            function p(t) {
                var e = t.children,
                    r = t.className;
                return n.a.createElement("div", {
                    className: r
                }, e)
            }

            function v(t) {
                var e = t.Tag,
                    r = t.className,
                    i = t.desc,
                    l = t.shouldShow,
                    c = t.iconClassName,
                    f = t.iconDesc,
                    d = t.children,
                    b = t.style,
                    m = function(t, e) {
                        if (null == t) return {};
                        var r, a, n = function(t, e) {
                            if (null == t) return {};
                            var r = {};
                            for (var a in t)
                                if ({}.hasOwnProperty.call(t, a)) {
                                    if (-1 !== e.indexOf(a)) continue;
                                    r[a] = t[a]
                                } return r
                        }(t, e);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(t);
                            for (a = 0; a < o.length; a++) r = o[a], -1 === e.indexOf(r) && {}.propertyIsEnumerable.call(t, r) && (n[r] = t[r])
                        }
                        return n
                    }(t, s),
                    p = Object(a.useRef)(null),
                    v = n.a.Fragment === e ? {} : {
                        className: r
                    };
                return Object(a.useEffect)((function() {
                    if (l) {
                        var t = function(t) {
                            p.current && p.current.contains(t.target) || m.onClose()
                        };
                        return document.body.addEventListener("click", t), document.addEventListener("touchstart", t),
                            function() {
                                document.body.removeEventListener("click", t), document.removeEventListener("touchstart", t)
                            }
                    }
                }), [l]), n.a.createElement(e, v, n.a.createElement("a", y({
                    href: "#",
                    className: c
                }, m), f), d, l && n.a.createElement("div", {
                    ref: p,
                    className: "ly_tooltip",
                    style: b,
                    onClick: Object(u.b)()
                }, n.a.createElement("div", {
                    className: "msg"
                }, i), n.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: m.onClose
                }, n.a.createElement("i", {
                    className: "blind"
                }, o.a.t("common.tooltip.close")))))
            }

            function h() {
                var t = b(Object(a.useState)(!1), 2),
                    e = t[0],
                    r = t[1],
                    n = Object(a.useRef)(!1),
                    o = function() {
                        n.current = !0, r(!0)
                    },
                    i = function() {
                        n.current = !1, window.setTimeout((function() {
                            n.current || r(!1)
                        }), 100)
                    };
                return function(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var r = null != arguments[e] ? arguments[e] : {};
                        e % 2 ? f(Object(r), !0).forEach((function(e) {
                            d(t, e, r[e])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : f(Object(r)).forEach((function(e) {
                            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                        }))
                    }
                    return t
                }({
                    shouldShow: e
                }, {
                    onClose: function(t) {
                        t && (t.preventDefault(), t.stopPropagation()), i()
                    },
                    onClick: function(t) {
                        t.preventDefault(), t.stopPropagation(), o(), e ? i() : o()
                    }
                })
            }
            p.propTypes = {
                children: l.a.node.isRequired,
                className: l.a.string
            }, v.propTypes = {
                Tag: l.a.oneOfType([l.a.symbol, l.a.elementType]),
                desc: l.a.node.isRequired,
                onClose: l.a.func.isRequired,
                onMouseEnter: l.a.func,
                onMouseLeave: l.a.func,
                onClick: l.a.func,
                shouldShow: l.a.bool,
                className: l.a.string,
                iconClassName: l.a.string,
                iconDesc: l.a.node,
                children: l.a.node,
                style: l.a.object
            }, v.defaultProps = {
                Tag: p,
                shouldShow: !1,
                className: "help_box",
                iconClassName: "ico_help",
                iconDesc: o.a.t("common.help"),
                style: {}
            }
        },
        2191: function(t, e, r) {
            "use strict";

            function a(t) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function n(t, e) {
                if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
            }

            function o(t, e) {
                for (var r = 0; r < e.length; r++) {
                    var a = e[r];
                    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(t, i(a.key), a)
                }
            }

            function i(t) {
                var e = function(t, e) {
                    if ("object" != a(t) || !t) return t;
                    var r = t[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(t, e || "default");
                        if ("object" != a(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === e ? String : Number)(t)
                }(t, "string");
                return "symbol" == a(e) ? e : e + ""
            }

            function l(t, e) {
                return (l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
                    return t.__proto__ = e, t
                })(t, e)
            }

            function u(t) {
                var e = function() {
                    try {
                        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (t) {}
                    return function() {
                        return !!t
                    }()
                }();
                return function() {
                    var r, a = s(t);
                    if (e) {
                        var n = s(this).constructor;
                        r = Reflect.construct(a, arguments, n)
                    } else r = a.apply(this, arguments);
                    return c(this, r)
                }
            }

            function c(t, e) {
                if (e && ("object" == a(e) || "function" == typeof e)) return e;
                if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
                return function(t) {
                    if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return t
                }(t)
            }

            function s(t) {
                return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
                    return t.__proto__ || Object.getPrototypeOf(t)
                })(t)
            }
            var f = function(t) {
                ! function(t, e) {
                    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
                    t.prototype = Object.create(e && e.prototype, {
                        constructor: {
                            value: t,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), e && l(t, e)
                }(c, t);
                var e, r, a, i = u(c);

                function c() {
                    return n(this, c), i.apply(this, arguments)
                }
                return e = c, (r = [{
                    key: "getSharedStorage",
                    value: function() {
                        return this.get("/s/v1/shared-storage/quota")
                    }
                }, {
                    key: "getSharedStorageStatisticData",
                    value: function(t) {
                        return this.get("/s/v1/shared-storage/statistics", {
                            params: t
                        })
                    }
                }]) && o(e.prototype, r), a && o(e, a), Object.defineProperty(e, "prototype", {
                    writable: !1
                }), c
            }(r(42).a);
            f.servicePath = "/storage";
            var d = new f;
            e.a = d
        },
        2611: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return pt
            }));
            var a = r(0),
                n = r.n(a),
                o = r(140),
                i = r(45),
                l = r(139),
                u = r(1692),
                c = r(31),
                s = r(1699),
                f = r(29),
                d = r(6),
                b = r(15),
                m = r(1693),
                y = r(4),
                p = r(1748),
                v = r(21),
                h = r.n(v),
                g = r(12),
                O = r.n(g),
                j = r(1712),
                E = r(1765),
                S = r(1928),
                w = r(1983),
                N = r(1709),
                A = r(176);

            function C(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return Q(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Q(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function P(t) {
                var e = C(Object(N.c)(t, "byte", " ").split(" "), 2);
                return {
                    size: e[0],
                    unit: e[1]
                }
            }

            function D(t) {
                var e = N.a.findIndex((function(e) {
                    return e === t
                }));
                return N.a[Math.max(e - 1, 0)]
            }

            function M(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return k(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? k(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function _(t) {
                var e = t.title,
                    r = t.quota,
                    a = t.className,
                    o = P(r).unit,
                    i = D(o);
                return n.a.createElement("div", {
                    className: "capacity"
                }, n.a.createElement("span", {
                    className: "tit"
                }, e), n.a.createElement("span", {
                    className: h()("data", a)
                }, n.a.createElement("strong", null, Object(N.g)(r, o)), o), n.a.createElement("span", {
                    className: "data low_unit"
                }, n.a.createElement("strong", null, Object(N.g)(r, i)), i))
            }

            function T(t) {
                var e = t.totalUsedQuota,
                    r = t.totalUnusedQuota,
                    o = Object(l.a)().t,
                    i = M(Object(a.useState)(), 2),
                    u = i[0],
                    c = i[1];
                return Object(a.useEffect)((function() {
                    A.c.getSharedStorage().then((function(t) {
                        var e = t.data;
                        c(e)
                    }))
                }), []), u ? n.a.createElement("div", {
                    className: "detail"
                }, n.a.createElement("div", {
                    className: "total"
                }, n.a.createElement(_, {
                    title: o("stat.sharedstorage.lbl.total"),
                    quota: u.totalQuota || 0
                })), n.a.createElement("div", {
                    className: "status_box"
                }, n.a.createElement("div", {
                    className: "item usage"
                }, n.a.createElement(_, {
                    title: o("stat.sharedstorage.lbl.inuse"),
                    quota: e,
                    className: "used"
                }), n.a.createElement(_, {
                    title: o("stat.sharedstorage.usage.available.lbl"),
                    quota: r
                })), n.a.createElement("div", {
                    className: "item volume"
                }, n.a.createElement(_, {
                    title: o("stat.sharedstorage.detail.default.lbl"),
                    quota: u.baseQuota || 0
                }), n.a.createElement(_, {
                    title: o("stat.sharedstorage.detail.mmbrstorage"),
                    quota: u.totalUserQuota
                }), u.addItemQuota ? n.a.createElement(_, {
                    title: o("stat.sharedstorage.detail.optiostorage"),
                    quota: u.addItemQuota
                }) : null))) : null
            }
            _.propTypes = {
                title: O.a.string.isRequired,
                quota: O.a.number.isRequired,
                className: O.a.string
            }, _.defaultPrpps = {
                className: ""
            }, T.propTypes = {
                totalUnusedQuota: O.a.number.isRequired,
                totalUsedQuota: O.a.number.isRequired
            };
            var I = {
                serviceCd: "SHARED_STORAGE"
            };

            function x(t) {
                return (x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function L(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, a)
                }
                return r
            }

            function R(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? L(Object(r), !0).forEach((function(e) {
                        F(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : L(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function F(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != x(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var a = r.call(t, e || "default");
                            if ("object" != x(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == x(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function B() {
                return (B = Object.assign ? Object.assign.bind() : function(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var r = arguments[e];
                        for (var a in r)({}).hasOwnProperty.call(r, a) && (t[a] = r[a])
                    }
                    return t
                }).apply(null, arguments)
            }

            function q(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return U(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? U(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function H(t) {
                var e = t.title,
                    r = t.quota,
                    a = t.className,
                    o = Object(N.c)(r, "byte", " ").split(" ")[1],
                    i = Object(N.g)(r, o);
                return n.a.createElement("div", {
                    className: "capacity"
                }, n.a.createElement("span", {
                    className: "tit"
                }, e), n.a.createElement("span", {
                    className: h()("data", a)
                }, n.a.createElement("strong", null, i), o))
            }
            H.propTypes = {
                title: O.a.string.isRequired,
                quota: O.a.number.isRequired,
                className: O.a.string
            }, H.defaultProps = {
                className: ""
            };
            var W = "#22d357",
                $ = "#f0d60c",
                G = "#fd472b";

            function K() {
                var t = Object(l.a)().t,
                    e = [t("stat.sharedstorage.lbl.inuse"), t("stat.sharedstorage.usage.available.lbl")],
                    r = Object(w.b)(),
                    o = Object(j.a)({
                        url: "/storage/s/v1/shared-storage/quota",
                        method: "get",
                        params: I
                    }, (function(t) {
                        return t.data
                    })).data,
                    i = o || {},
                    u = i.totalUsedQuota,
                    c = void 0 === u ? 0 : u,
                    s = i.totalUnusedQuota,
                    f = void 0 === s ? 1 : s,
                    m = i.totalQuota,
                    y = void 0 === m ? 1 : m,
                    p = Object(a.useCallback)((function(t) {
                        return Math.round(t / y * 100)
                    }), [y]),
                    v = Object(a.useMemo)((function() {
                        return [c, Math.max(y - c, 0)]
                    }), [y, c]),
                    g = y <= c,
                    O = c / y > .8 && !g,
                    N = Object(a.useMemo)((function() {
                        return {
                            lack: O,
                            excess: g
                        }
                    }), [O, g]),
                    A = Object(a.useMemo)((function() {
                        return g ? G : O ? $ : W
                    }), [O, g]),
                    C = q(Object(a.useState)(0), 2),
                    Q = C[0],
                    P = C[1],
                    D = {
                        labels: e,
                        datasets: [{
                            borderWidth: 1,
                            data: v,
                            backgroundColor: [A, "#515265"],
                            hoberBorderColor: "grey",
                            hoverBorderWidth: 2
                        }]
                    },
                    M = Object(b.e)().data.product,
                    k = q(Object(a.useState)(!1), 2),
                    _ = k[0],
                    x = k[1],
                    L = Object(a.useCallback)((function() {
                        x((function(t) {
                            return !t
                        }))
                    }), []);
                return n.a.createElement(n.a.Fragment, null, n.a.createElement("div", {
                    className: h()("capacity_cover", {
                        show_detail: _
                    })
                }, n.a.createElement("div", {
                    className: "summary"
                }, n.a.createElement("div", {
                    className: h()("status", N)
                }, n.a.createElement(H, {
                    title: t("stat.sharedstorage.lbl.inuse"),
                    quota: c,
                    className: "used"
                }), n.a.createElement(H, {
                    title: t("stat.sharedstorage.usage.available.lbl"),
                    quota: f
                }), n.a.createElement(H, {
                    title: t("stat.sharedstorage.lbl.total"),
                    quota: y
                }), g && n.a.createElement(w.a, B({}, r, {
                    className: "infor",
                    iconClassName: "ico_warning",
                    iconDesc: n.a.createElement("i", {
                        className: "blind"
                    }, t("cal_admin_resource_reservation_delete_alert")),
                    desc: n.a.createElement("div", {
                        dangerouslySetInnerHTML: {
                            __html: function(e) {
                                return e.isFree || e.isLite ? t("stat.sharedstorage.alert.exceed.frlite") : e.isBasic ? t("stat.sharedstorage.alert.exceed.basic") : t("stat.sharedstorage.alert.exceed.prem")
                            }(M)
                        }
                    })
                }), n.a.createElement("em", null, t("stat.sharedstorage.status.exceed")))), n.a.createElement("div", {
                    className: "graph"
                }, n.a.createElement(E.a, {
                    data: D,
                    width: 125,
                    height: 125,
                    options: R(R({}, S.c), {}, {
                        onHover: function(t, e) {
                            var r;
                            e[0] && P(null === (r = e[0]) || void 0 === r ? void 0 : r.index)
                        }
                    })
                }), n.a.createElement("div", {
                    className: "capacity"
                }, n.a.createElement("span", {
                    className: "data"
                }, n.a.createElement("strong", null, p(v[Q])), "%"), n.a.createElement("span", {
                    className: "tit"
                }, e[Q]))), d.f && n.a.createElement("button", {
                    type: "button",
                    className: "toggle_detail",
                    onClick: L
                }, t(_ ? "stat.sharedstorage.detail.close" : "stat.sharedstorage.detail.view"))), o && _ && n.a.createElement(T, {
                    totalUsedQuota: c,
                    totalUnusedQuota: f
                })))
            }
            var z = r(1695),
                V = r.n(z),
                J = r(2191);

            function X(t) {
                return function(t) {
                    if (Array.isArray(t)) return tt(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || Z(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || Z(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Z(t, e) {
                if (t) {
                    if ("string" == typeof t) return tt(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? tt(t, e) : void 0
                }
            }

            function tt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }
            var et = function(t, e) {
                    var r = o.DateTime.fromFormat(t, "yyyy-LL-dd"),
                        a = o.DateTime.fromFormat(e[0].date, "yyyy-LL-dd");
                    return o.Interval.fromDateTimes(r, a).splitBy({
                        day: 1
                    }).map((function(t) {
                        var e;
                        return null === (e = t.start) || void 0 === e ? void 0 : e.toFormat("yyyy-LL-dd")
                    })).map((function(t) {
                        return {
                            date: t,
                            serviceQuota: {},
                            storageQuota: {}
                        }
                    }))
                },
                rt = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(t) {
                            return t.data
                        },
                        r = Object(a.useState)(),
                        n = Y(r, 2),
                        o = n[0],
                        i = n[1],
                        l = function(t) {
                            return J.a.getSharedStorageStatisticData(t).then((function(r) {
                                var a = r.data.items;
                                if (a.length) {
                                    var n = et(t.startDate, a),
                                        o = Object.assign(Object.assign({}, r.data), {
                                            items: [].concat(X(n), X(a))
                                        });
                                    i(e({
                                        data: o
                                    }))
                                } else i(e(r))
                            }))
                        };
                    return Object(a.useEffect)((function() {
                        l(t)
                    }), []), {
                        data: o,
                        reloadDataWithParams: l
                    }
                };

            function at(t) {
                return function(t) {
                    if (Array.isArray(t)) return it(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || ot(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function nt(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || ot(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ot(t, e) {
                if (t) {
                    if ("string" == typeof t) return it(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? it(t, e) : void 0
                }
            }

            function it(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }
            var lt = function(t) {
                var e, r = t.id,
                    o = t.title,
                    u = t.isVisibleTotalBtn,
                    c = t.serviceCd,
                    s = t.service,
                    f = t.onCallBackDataMapper,
                    d = t.getChartData,
                    m = t.getChartOption,
                    y = t.onSubmitCallback,
                    v = Object(l.a)().t,
                    g = Object(p.k)().isFreePlan,
                    O = Object(b.e)().ui.view,
                    j = rt({
                        startDate: V()(p.c.toMillis()).format(p.e),
                        endDate: V()(p.b.toMillis()).format(p.e),
                        serviceCd: c
                    }, f),
                    S = j.data,
                    w = j.reloadDataWithParams,
                    A = nt(Object(a.useState)(), 2),
                    C = A[0],
                    Q = A[1],
                    D = nt(Object(a.useState)(u), 2),
                    M = D[0],
                    k = D[1],
                    _ = nt(Object(a.useState)(), 2),
                    T = _[0],
                    I = _[1],
                    x = Object(a.useRef)(null),
                    L = Object(a.useRef)(null),
                    R = function(t) {
                        var e = P(t).unit,
                            r = Object(N.g)(t, e);
                        return "".concat(r).concat(e || "%")
                    },
                    F = S ? function(t) {
                        var e, r, a, n = V()(((null == C ? void 0 : C.startDate) || p.c).toMillis()),
                            o = V()(((null == C ? void 0 : C.endDate) || p.b).toMillis()).diff(n, "days") > 30 ? 0 : 3;
                        return M && (null === (e = t.datasets) || void 0 === e || e.push({
                            label: v("bot.info.auth.opn.all"),
                            data: null !== (r = null == S ? void 0 : S.datasets.total) && void 0 !== r ? r : [],
                            fill: M,
                            pointRadius: o,
                            borderColor: "#c4c4c4"
                        })), Object.assign(Object.assign({}, t), {
                            datasets: null === (a = t.datasets) || void 0 === a ? void 0 : a.map((function(t) {
                                return Object.assign(Object.assign({}, t), {
                                    hidden: !1,
                                    pointRadius: o,
                                    borderColor: i.isSafari || i.isIOS ? [t.borderColor] : t.borderColor
                                })
                            }))
                        })
                    }(d(S, M)) : null,
                    B = (null == F ? void 0 : F.labels) && F.labels.length <= 0,
                    q = S && m(S, x, T || F, L, R, {
                        yAxesCallBack: function(t) {
                            return t < 1024 ? t : R(t)
                        }
                    });
                return Object(a.useEffect)((function() {
                    F && I(Object.assign({}, F))
                }), [S, M]), n.a.createElement("div", {
                    className: "graph_cover"
                }, n.a.createElement("div", {
                    className: "sub_header"
                }, n.a.createElement("h4", {
                    className: "sub_title"
                }, o), u && n.a.createElement("div", {
                    className: "task"
                }, n.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "".concat(r, "checkbox_total"),
                    checked: M,
                    onChange: function(t) {
                        var e, r = null === (e = t.target) || void 0 === e ? void 0 : e.checked;
                        "boolean" == typeof r && k(r)
                    },
                    disabled: g("shared-storage")
                }), n.a.createElement("label", {
                    htmlFor: "".concat(r, "checkbox_total")
                }, v("bot.info.auth.opn.all")))), n.a.createElement(p.a, {
                    id: "".concat(r, "_datePickerForm"),
                    service: s,
                    onSubmit: function(t) {
                        w({
                            startDate: V()(t.startDate.toMillis()).format(p.e),
                            endDate: V()(t.endDate.toMillis()).format(p.e)
                        }), y(r, {
                            startEpochMs: t.startDate.toMillis(),
                            endEpochMs: t.endDate.toMillis()
                        }), Q(t)
                    }
                }), F && (B ? n.a.createElement("div", {
                    className: "empty"
                }, n.a.createElement("p", {
                    className: "msg"
                }, v("stat.no_data"))) : n.a.createElement(n.a.Fragment, null, T && n.a.createElement("div", {
                    className: "graph"
                }, n.a.createElement("div", {
                    className: "legend_area toggle_graph"
                }, n.a.createElement("ul", {
                    className: "legend"
                }, null === (e = T.datasets) || void 0 === e ? void 0 : e.map((function(t, e) {
                    return n.a.createElement("li", {
                        className: "legend_item",
                        key: e
                    }, n.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            return t = e, r = ((null == T ? void 0 : T.datasets) ? at(T.datasets) : []).map((function(e, r) {
                                return t === r ? Object.assign(Object.assign({}, e), {
                                    hidden: !e.hidden
                                }) : e
                            })), void I(Object.assign(Object.assign({}, T), {
                                datasets: r
                            }));
                            var t, r
                        },
                        className: h()({
                            disabled: t.hidden
                        })
                    }, n.a.createElement("span", {
                        className: "legend_title"
                    }, n.a.createElement("em", {
                        className: "legend_icon",
                        style: {
                            backgroundColor: t.borderColor
                        }
                    }), t.label)))
                })))), n.a.createElement(E.b, {
                    data: T,
                    options: q
                })), O === b.d.SMALL && n.a.createElement("div", {
                    className: "legend_area daily_data",
                    style: {
                        opacity: 0
                    },
                    ref: x
                }), n.a.createElement("div", {
                    className: "tooltip_area",
                    id: "chartjs-tooltip",
                    ref: L
                }))))
            };

            function ut(t) {
                return (ut = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function ct(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, a)
                }
                return r
            }

            function st(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? ct(Object(r), !0).forEach((function(e) {
                        ft(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : ct(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function ft(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != ut(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var a = r.call(t, e || "default");
                            if ("object" != ut(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == ut(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function dt(t) {
                return function(t) {
                    if (Array.isArray(t)) return yt(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || mt(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function bt(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, n, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (a = o.call(r)).done) && (l.push(a.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, n = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw n
                            }
                        }
                        return l
                    }
                }(t, e) || mt(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function mt(t, e) {
                if (t) {
                    if ("string" == typeof t) return yt(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? yt(t, e) : void 0
                }
            }

            function yt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }

            function pt() {
                var t = Object(l.a)().t,
                    e = Object(p.k)().isFreePlan,
                    r = Object(b.e)().data,
                    v = r.isGsaas,
                    h = r.gsaasProducts,
                    g = r.product,
                    O = r.services,
                    j = bt(Object(a.useState)({
                        startEpochMs: p.c.toMillis(),
                        endEpochMs: p.b.toMillis()
                    }), 2),
                    E = j[0],
                    S = j[1],
                    w = bt(Object(a.useState)({
                        startEpochMs: p.c.toMillis(),
                        endEpochMs: p.b.toMillis()
                    }), 2),
                    N = w[0],
                    A = w[1],
                    C = bt(Object(a.useState)([]), 2),
                    Q = C[0],
                    P = C[1],
                    D = function(t) {
                        switch (t) {
                            case "homeQuota":
                            case "templateQuota":
                                return O.has("home");
                            case "messageQuota":
                            case "calendarQuota":
                            case "formQuota":
                            case "toDoQuota":
                                return f.a.GOV || h.has([y.e.CORE, y.e.WORKS]);
                            case "driveQuota":
                                return O.has("drive");
                            case "workplaceQuota":
                                return h.hasSupport;
                            case "worksAiQuota":
                                return O.has("worksai");
                            default:
                                return !1
                        }
                    },
                    M = Object(c.h)();
                return n.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: dt(e("shared-storage") ? [s.b.BLOCK_FREE_PLAN] : [])
                }, n.a.createElement(m.b, {
                    className: "statistics",
                    title: t("lnb.stat.sharedstorage"),
                    guide: "/adm-sttsstorage-qm",
                    task: n.a.createElement(n.a.Fragment, null, !d.g && !g.isOld && !e("shared-storage") && !i.isMobile && n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            var t = v ? "/billing/apply-product" : "/pay/options";
                            M.push(t)
                        }
                    }, t("stat.sharedstorage.buyoption.btn")), !f.a.ENT_LINE_TAIWAN && n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            var t = E.endEpochMs - E.startEpochMs,
                                e = N.endEpochMs - N.startEpochMs,
                                r = Math.max(t, e) === t ? E : N,
                                a = new URLSearchParams({
                                    startDate: o.DateTime.fromMillis(r.startEpochMs).toFormat("yyyy-LL-dd"),
                                    endDate: o.DateTime.fromMillis(r.endEpochMs).toFormat("yyyy-LL-dd")
                                }).toString();
                            Q.length > 0 && Q.forEach((function(t) {
                                window.location.href = "".concat(t.href, "?").concat(a, "&serviceCd=").concat("SHARED_STORAGE", "#w_download")
                            }))
                        },
                        disabled: e("shared-storage")
                    }, t("stat.btn.download")))
                }, n.a.createElement("div", {
                    className: "statistics_cover shared_capacity"
                }, n.a.createElement("div", {
                    className: "sub_header"
                }, n.a.createElement("h4", {
                    className: "sub_title"
                }, t("stat.sharedstorage.lbl.asof"))), n.a.createElement(K, null), !f.a.ENT_LINE_TAIWAN && n.a.createElement(n.a.Fragment, null, n.a.createElement(lt, {
                    service: "shared-storage",
                    id: "chartByStorageQuota",
                    title: t("stat.sharedstorage.usage.header"),
                    isVisibleTotalBtn: !1,
                    onCallBackDataMapper: function(t) {
                        var e = t.data,
                            r = e.items,
                            a = e._links;
                        P(a);
                        var n = r.reduce((function(t, e) {
                                var r = e.storageQuota,
                                    a = r.unusedQuota,
                                    n = r.usedQuota;
                                return Math.max(t, n || 0, a || 0)
                            }), 0),
                            o = {
                                percent: r.map((function(t) {
                                    var e = t.storageQuota;
                                    return parseFloat((e.totalUsedQuota / e.totalQuota * 100).toFixed(2))
                                })),
                                unusedQuota: r.map((function(t) {
                                    var e = t.storageQuota;
                                    return Math.max(e.totalUnusedQuota, 0)
                                })),
                                usedQuota: r.map((function(t) {
                                    return t.storageQuota.totalUsedQuota
                                }))
                            };
                        return {
                            labels: r.map((function(t) {
                                return t.date
                            })),
                            datasets: o,
                            maxSize: n
                        }
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.sharedstorage.usage.percentage.lbl"),
                                data: e.datasets.percent,
                                fill: !1,
                                borderColor: "#ead621",
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return "".concat(t, "%")
                                }
                            }, {
                                label: t("stat.sharedstorage.usage.available.lbl2"),
                                data: e.datasets.unusedQuota,
                                fill: !1,
                                borderColor: "#00bdce"
                            }, {
                                label: t("stat.sharedstorage.usage.inuse.lbl"),
                                data: e.datasets.usedQuota,
                                fill: !1,
                                borderColor: "#00c73c"
                            }]
                        }
                    },
                    serviceCd: "SHARED_STORAGE",
                    getChartOption: p.g,
                    onSubmitCallback: function(t, e) {
                        S((function(t) {
                            return st(st({}, t), e)
                        }))
                    }
                }), n.a.createElement(lt, {
                    service: "shared-storage",
                    id: "chartByServiceQuota",
                    title: t("stat.sharedstorage.byservice.header"),
                    isVisibleTotalBtn: !0,
                    onCallBackDataMapper: function(t) {
                        var e = t.data,
                            r = e.items,
                            a = e._links;
                        P(a);
                        var n = r.reduce((function(t, e) {
                                var r = e.serviceQuota;
                                return Math.max.apply(Math, [t].concat(dt(Object.entries(r).map((function(t) {
                                    var e = bt(t, 2),
                                        r = e[0],
                                        a = e[1];
                                    return D(r) && a || 0
                                })))))
                            }), 0),
                            o = {
                                total: r.map((function(t) {
                                    var e = t.serviceQuota;
                                    return Object.entries(e).reduce((function(t, e) {
                                        var r = bt(e, 2),
                                            a = r[0],
                                            n = r[1];
                                        return t + (D(a) && n || 0)
                                    }), 0)
                                })),
                                messageQuota: r.map((function(t) {
                                    return t.serviceQuota.messageQuota
                                })),
                                driveQuota: r.map((function(t) {
                                    return t.serviceQuota.driveQuota
                                })),
                                homeQuota: r.map((function(t) {
                                    return t.serviceQuota.homeQuota
                                })),
                                formQuota: r.map((function(t) {
                                    return t.serviceQuota.formQuota
                                })),
                                calendarQuota: r.map((function(t) {
                                    return t.serviceQuota.calendarQuota
                                })),
                                toDoQuota: r.map((function(t) {
                                    return t.serviceQuota.toDoQuota
                                })),
                                templateQuota: r.map((function(t) {
                                    return t.serviceQuota.templateQuota
                                })),
                                workplaceQuota: r.map((function(t) {
                                    return t.serviceQuota.workplaceQuota
                                })),
                                worksAiQuota: r.map((function(t) {
                                    return t.serviceQuota.worksAiQuota
                                }))
                            };
                        return {
                            labels: r.map((function(t) {
                                return t.date
                            })),
                            datasets: o,
                            maxSize: n
                        }
                    },
                    getChartData: function(e) {
                        var r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                            a = [{
                                field: "homeQuota",
                                label: t("stat.sharedstorage.byservice.home.lbl"),
                                data: e.datasets.homeQuota,
                                fill: r,
                                borderColor: "#ead621",
                                backgroundColor: r && ["rgba(234, 214, 33, 0.2)"]
                            }, {
                                field: "messageQuota",
                                label: t("stat.sharedstorage.byservice.message.lbl"),
                                data: e.datasets.messageQuota,
                                fill: r,
                                borderColor: "#00bdce",
                                backgroundColor: r && ["rgba(0, 189, 206, 0.2)"]
                            }, {
                                field: "calendarQuota",
                                label: t("stat.sharedstorage.byservice.calendar.lbl"),
                                data: e.datasets.calendarQuota,
                                fill: r,
                                borderColor: "#00c73c",
                                backgroundColor: r && ["rgba(0, 199, 60, 0.2)"]
                            }, {
                                field: "formQuota",
                                label: t("stat.sharedstorage.byservice.form.lbl"),
                                data: e.datasets.formQuota,
                                fill: r,
                                borderColor: "#ff514e",
                                backgroundColor: r && ["rgba(255, 81, 78, 0.2)"]
                            }, {
                                field: "driveQuota",
                                label: t("stat.sharedstorage.byservice.drive.lbl"),
                                data: e.datasets.driveQuota,
                                fill: r,
                                borderColor: "#a4a4a4",
                                backgroundColor: r && ["rgba(164, 164, 164, 0.2)"]
                            }, {
                                field: "templateQuota",
                                label: t("stat.sharedstorage.byservice.template.lbl"),
                                data: e.datasets.templateQuota,
                                fill: r,
                                borderColor: "#ffc0cb",
                                backgroundColor: r && ["#ffc0cb33"]
                            }, {
                                field: "toDoQuota",
                                label: t("stat.sharedstorage.byservice.todo.lbl"),
                                data: e.datasets.toDoQuota,
                                fill: r,
                                borderColor: "#4682b4",
                                backgroundColor: r && ["#4682b433"]
                            }, {
                                field: "workplaceQuota",
                                label: t("stat.sharedstorage.byservice.support.lbl"),
                                data: e.datasets.workplaceQuota,
                                fill: r,
                                borderColor: "#786dd8",
                                backgroundColor: r && ["#786dd833"]
                            }, {
                                field: "worksAiQuota",
                                label: t("common.service.aistudio"),
                                data: e.datasets.worksAiQuota,
                                fill: r,
                                borderColor: " #bd67fa",
                                backgroundColor: r && [" #bd67fa33"]
                            }];
                        return {
                            labels: e.labels,
                            datasets: a.filter((function(t) {
                                var e = t.field;
                                return D(e)
                            }))
                        }
                    },
                    getChartOption: p.g,
                    onSubmitCallback: function(t, e) {
                        A((function(t) {
                            return st(st({}, t), e)
                        }))
                    }
                }), O.has("drive") && n.a.createElement("p", {
                    className: "lw_note"
                }, n.a.createElement(u.a, {
                    i18nKey: "stat.drive.usage.desc",
                    components: [n.a.createElement("a", {
                        href: "/statistics/drive/usage",
                        className: "link",
                        key: "0"
                    })]
                }))))))
            }
        }
    }
]);
//# sourceMappingURL=1216.51fdc1d65635f7852200.js.map