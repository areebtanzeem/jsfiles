(window.webpackJsonp = window.webpackJsonp || []).push([
    [1204], {
        1700: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return p
            })), r.d(t, "c", (function() {
                return g
            })), r.d(t, "e", (function() {
                return N
            })), r.d(t, "d", (function() {
                return w.a
            })), r.d(t, "b", (function() {
                return _.a
            }));
            var n = r(0),
                a = r.n(n),
                o = r(214),
                i = r(21),
                c = r.n(i),
                l = r(45),
                u = r(139),
                s = r(1692),
                f = r(1699),
                m = r(142);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var p = function(e) {
                    var t = e.type,
                        r = e.isHoverEnabled,
                        i = e.direction,
                        b = e.message,
                        p = e.children,
                        v = Object(u.a)().t,
                        y = Object(f.c)(),
                        g = d(Object(n.useState)(!1), 2),
                        h = g[0],
                        O = g[1],
                        E = Object(n.useRef)(null),
                        j = Object(n.useRef)(!1),
                        S = function() {
                            j.current = !1, setTimeout((function() {
                                j.current || O(!1)
                            }), 100)
                        },
                        N = l.isMobile ? {
                            onClick: function() {
                                O((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                j.current = !0, O(!0)
                            },
                            onMouseLeave: S
                        };
                    return Object(m.e)(E, S), r ? a.a.createElement("div", Object.assign({
                        ref: E,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, N), p, h && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(i)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(o.b, {
                        onClick: y
                    }, v("tooltip.fr02"))) : b && a.a.createElement("p", {
                        className: "msg"
                    }, b))) : a.a.createElement(a.a.Fragment, null, p)
                },
                v = function(e, t) {
                    var r = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (n = Object.getOwnPropertySymbols(e); a < n.length; a++) t.indexOf(n[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[a]) && (r[n[a]] = e[n[a]])
                    }
                    return r
                },
                y = function(e) {
                    var t = e.children,
                        r = e.className;
                    return a.a.createElement("div", {
                        className: r
                    }, t)
                },
                g = function(e) {
                    var t = e.children,
                        r = e.open,
                        o = e.desc,
                        i = e.close,
                        c = e.Tag,
                        l = void 0 === c ? y : c,
                        s = e.className,
                        f = void 0 === s ? "help_box" : s,
                        m = e.shouldShow,
                        d = void 0 !== m && m,
                        b = e.iconClassName,
                        p = void 0 === b ? "ico_help" : b,
                        g = e.iconDesc,
                        h = void 0 === g ? "help" : g,
                        O = e.style,
                        E = void 0 === O ? {} : O,
                        j = v(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        S = Object(u.a)().t,
                        N = n.Fragment === l ? {} : {
                            className: f
                        },
                        w = Object(n.useRef)(null),
                        _ = Object(n.useRef)(null),
                        A = Object(n.useCallback)((function(e) {
                            w.current && w.current.contains(e.target) || _.current && _.current.contains(e.target) || i()
                        }), []);
                    return Object(n.useEffect)((function() {
                        return document.body.addEventListener("click", A),
                            function() {
                                document.body.removeEventListener("click", A)
                            }
                    }), []), a.a.createElement(l, Object.assign({}, N), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, j, {
                        ref: w
                    }), h), t, d && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: E,
                        ref: _
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: r
                    }, o), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: j.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, S("common.closetooltip.label.btn")))))
                };

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function O(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function E(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != h(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? S(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function N() {
                var e = j(Object(n.useState)(!1), 2),
                    t = e[0],
                    r = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? O(Object(r), !0).forEach((function(t) {
                            E(e, t, r[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : O(Object(r)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                        }))
                    }
                    return e
                }({
                    shouldShow: t
                }, {
                    onClose: function(e) {
                        e.preventDefault(), r(!1)
                    },
                    open: function() {
                        r(!0)
                    },
                    close: function() {
                        r(!1)
                    },
                    onClick: function(e) {
                        e.preventDefault(), r((function(e) {
                            return !e
                        }))
                    }
                })
            }
            var w = r(1701),
                _ = r(1705)
        },
        1701: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return b
            }));
            var n = r(0),
                a = r.n(n),
                o = r(21),
                i = r.n(o),
                c = r(12),
                l = r.n(c),
                u = r(139),
                s = r(142),
                f = r(37);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function b(e) {
                var t = e.children,
                    r = e.direction,
                    o = e.useCloseButton,
                    c = void 0 !== o && o,
                    l = e.className,
                    d = void 0 === l ? "" : l,
                    b = e.isDisabled,
                    p = void 0 !== b && b,
                    v = e.initialOpened,
                    y = void 0 !== v && v,
                    g = e.onToggle,
                    h = void 0 === g ? function() {} : g,
                    O = Object(u.a)().t,
                    E = m(Object(n.useState)(y), 2),
                    j = E[0],
                    S = E[1],
                    N = Object(n.useRef)(),
                    w = Object(s.d)((function(e) {
                        var t = e.target;
                        N.current.contains(t) || S(!1)
                    }));
                return Object(n.useEffect)((function() {
                    h(j)
                }), [j]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: j
                    }, d),
                    onClick: Object(f.a)((function(e) {
                        e.stopPropagation(), !p && S((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: N
                }, a.a.createElement("i", {
                    className: "blind"
                }, O("common.help"))), j && a.a.createElement("div", {
                    className: i()("ly_tooltip", {
                        direction_top: "top" === r,
                        arr_right_top: "right_top" === r,
                        arr_right_bottom: "right_bottom" === r,
                        arr_left_bottom: "bottom" === r
                    }),
                    ref: w,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, c && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return S(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, O("common.closetooltip.label.btn")))))
            }
            b.propTypes = {
                children: l.a.node.isRequired,
                direction: l.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: l.a.bool,
                className: l.a.any,
                isDisabled: l.a.bool,
                initialOpened: l.a.bool,
                onToggle: l.a.func
            }
        },
        1709: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return a
            })), r.d(t, "g", (function() {
                return o
            })), r.d(t, "c", (function() {
                return i
            })), r.d(t, "b", (function() {
                return l
            })), r.d(t, "d", (function() {
                return u
            })), r.d(t, "f", (function() {
                return s
            })), r.d(t, "e", (function() {
                return f
            }));
            var n = r(140),
                a = ["byte", "KB", "MB", "GB", "TB"];

            function o(e, t) {
                var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var o = a.findIndex((function(e) {
                        return e === r
                    })),
                    i = a.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, i - o)).toFixed(n)
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : l(c(t, e), r)
            }

            function c(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(r)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(r)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(r)).concat(t, "MB") : "".concat((e / 1024).toFixed(r)).concat(t, "KB")
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    r = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var a = Object.assign({}, r ? {
                    zone: r
                } : {});
                return n.DateTime.fromMillis(e, a).toFormat(t)
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? n.DateTime.fromISO(e).toFormat(t) : ""
            }

            function f(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1765: function(e, t, r) {
            "use strict";
            var n = r(2102),
                a = r(1934);
            r.d(t, "b", (function() {
                return a.b
            })), r.d(t, "a", (function() {
                return a.a
            })), n.e.register(n.i, n.j, n.k, n.m, n.a, n.d, n.q, n.r, n.h, n.g)
        },
        1928: function(e, t, r) {
            "use strict";
            var n;
            r.d(t, "a", (function() {
                    return n
                })), r.d(t, "c", (function() {
                    return a
                })), r.d(t, "e", (function() {
                    return i
                })), r.d(t, "d", (function() {
                    return o
                })), r.d(t, "b", (function() {
                    return d
                })),
                function(e) {
                    e.NORMAL = "#22d357", e.LACK = "#f0d60c", e.EXCESS = "#fd472b", e.REST = "#515265"
                }(n || (n = {}));
            var a = {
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
                o = function(e) {
                    return e ? e.isExcess ? n.EXCESS : e.isLack ? n.LACK : n.NORMAL : n.NORMAL
                },
                i = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return (Number.isNaN(e) ? 0 : 100 * e).toFixed(t)
                },
                c = r(0),
                l = r.n(c),
                u = r(139),
                s = r(1765);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function d(e) {
                var t = e.data,
                    r = e.backgroundColor,
                    n = e.doughnutOptions,
                    o = void 0 === n ? {} : n,
                    m = e.width,
                    d = void 0 === m ? 125 : m,
                    b = e.height,
                    p = void 0 === b ? 125 : b,
                    v = e.hoverOptions,
                    y = e.children,
                    g = Object(u.a)().t,
                    h = f(Object(c.useState)(0), 2),
                    O = h[0],
                    E = h[1],
                    j = Object(c.useMemo)((function() {
                        return t.reduce((function(e, t) {
                            return e + t
                        }), 0)
                    }), [t]),
                    S = Object(c.useMemo)((function() {
                        return {
                            datasets: [{
                                borderWidth: 1,
                                data: t,
                                backgroundColor: r,
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            }]
                        }
                    }), [r, t]);
                return Object(c.useEffect)((function() {
                    var e = document.querySelector("canvas.chartjs-render-monitor");
                    e && (e.style.transform = "scale(1.04)")
                }), []), l.a.createElement("div", {
                    className: "graph"
                }, l.a.createElement(s.a, {
                    data: S,
                    width: d,
                    height: p,
                    options: Object.assign(Object.assign(Object.assign({}, a), o), {
                        onHover: function(e, t) {
                            var r;
                            v && t[0] && E(null === (r = t[0]) || void 0 === r ? void 0 : r.index)
                        }
                    })
                }), l.a.createElement("div", {
                    className: "capacity"
                }, y ? l.a.createElement(l.a.Fragment, null, y) : l.a.createElement(l.a.Fragment, null, l.a.createElement("span", {
                    className: "data"
                }, l.a.createElement("strong", null, i(function(e, t) {
                    return 0 === t || 0 === e || Number.isNaN(e) || Number.isNaN(t) ? 0 : e > t ? 1 : e / t
                }(S.datasets[0].data[O], j))), "%"), l.a.createElement("span", {
                    className: "tit"
                }, v ? v.label[O] : g("stat.drive.usage.inuse.lbl")))))
            }
        },
        1937: function(e, t, r) {
            "use strict";
            var n = r(15),
                a = r(4),
                o = r(218),
                i = {
                    "message-folder": {
                        visibleProducts: [a.e.CORE, a.e.WORKS]
                    }
                },
                c = {
                    "file-request": {
                        productIds: [a.f.COR_STD, a.f.COR_STD_P, a.f.COR_T, a.f.DRV_STD, a.f.DRV_STD_P, a.f.DRV_T, a.f.WORKS_ADVANCED, a.f.WORKS_ADVANCED_TRIAL],
                        optionProductIds: [a.d.DRIVE]
                    }
                };
            t.a = function() {
                var e = Object(n.e)().data,
                    t = e.gsaasProducts,
                    r = e.optionProducts,
                    a = Object(o.c)({
                        visibleInfo: i
                    }).isVisible;
                return {
                    isVisible: function(e) {
                        if ("file-request" === e) {
                            var n = c[e],
                                o = n.productIds,
                                i = n.optionProductIds;
                            return t.has(o) || r.some((function(e) {
                                var t = e.optionProductId;
                                return i.includes(t)
                            }))
                        }
                        return a(e)
                    }
                }
            }
        },
        2052: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return c
            })), r.d(t, "b", (function() {
                return l
            }));
            var n = r(1737),
                a = r(145),
                o = r(216),
                i = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                c = [{
                    label: Object(a.b)("stat.drive.updownload.tabtitle"),
                    link: "/statistics/drive/updownload"
                }, {
                    label: Object(a.b)("stat.sharedstorage.usage.header"),
                    link: "/statistics/drive/usage"
                }, {
                    label: Object(a.b)("stat.drive.personalstat.lbl"),
                    link: "/statistics/drive/personal-folder-status"
                }];

            function l() {
                var e = this;
                return Object(o.c)((function() {
                    return i(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0, e.next = 3, n.a.getPersonalFolderConfig();
                                case 3:
                                    return t = e.sent, r = t.data, e.abrupt("return", r.usePersonalFolder);
                                case 8:
                                    return e.prev = 8, e.t0 = e.catch(0), console.log(e.t0), e.abrupt("return", !1);
                                case 12:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [0, 8]
                        ])
                    })))
                })) ? c : c.slice(0, 2)
            }
        },
        2623: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return L
            }));
            var n = r(0),
                a = r.n(n),
                o = r(214),
                i = r(139),
                c = r(1737),
                l = r(1693),
                u = r(2052),
                s = r(1704),
                f = r(1709);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function b(e) {
                var t = m(Object(f.b)(e, " ", 1).split(" "), 2);
                return {
                    size: t[0],
                    unit: t[1]
                }
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? v(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var y = function(e) {
                    var t = e.totalUsedQuota,
                        r = e.totalFileCount,
                        n = e.date,
                        o = Object(i.a)().t,
                        c = b(t);
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, o("stat.drive.usage.file.lbl")), a.a.createElement("em", {
                        className: "date"
                    }, function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                            t = arguments.length > 1 ? arguments[1] : void 0,
                            r = e.split("-"),
                            n = p(r, 3),
                            a = n[0],
                            o = void 0 === a ? 0 : a,
                            i = n[1],
                            c = void 0 === i ? 0 : i,
                            l = n[2],
                            u = void 0 === l ? 0 : l;
                        return t("stat.drive.usage.lbl.asof", {
                            YYYY: o,
                            MM: c,
                            DD: u
                        })
                    }(n, o))), a.a.createElement("div", {
                        className: "summary"
                    }, a.a.createElement("div", {
                        className: "status_box"
                    }, a.a.createElement("div", {
                        className: "status"
                    }, a.a.createElement("div", {
                        className: "item"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, o("stat.sharedstorage.usage.inuse.lbl")), a.a.createElement("span", {
                        className: "data"
                    }, a.a.createElement("strong", null, c.size), c.unit)), a.a.createElement("div", {
                        className: "item"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, o("stat.sharedstorage.usage.filecount.lbl")), a.a.createElement("span", {
                        className: "data"
                    }, a.a.createElement("strong", null, Object(s.a)(r)), o("archive.read.num")))))))
                },
                g = r(10),
                h = r(7),
                O = r.n(h),
                E = r(1765),
                j = r(1928);

            function S(e) {
                return (S = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function N(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function w(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? N(Object(r), !0).forEach((function(t) {
                        _(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : N(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function _(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != S(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != S(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == S(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var P = function(e) {
                    var t = e.fileStatistics,
                        r = Object(i.a)().t,
                        o = function() {
                            var e = A(Object(n.useState)(0), 2),
                                t = e[0],
                                r = e[1];
                            return {
                                options: Object(n.useMemo)((function() {
                                    return w(w({}, j.c), {}, {
                                        onHover: function(e, t) {
                                            var n;
                                            t[0] && r(null === (n = t[0]) || void 0 === n ? void 0 : n.index)
                                        }
                                    })
                                }), []),
                                hoverId: t
                            }
                        }(),
                        c = o.options,
                        l = o.hoverId,
                        u = function(e) {
                            var t = [{
                                label: g.a.t("stat.drive.usage.document.lbl"),
                                color: "#00c73c",
                                quota: e.docQuota,
                                count: e.docCount
                            }, {
                                label: g.a.t("stat.drive.usage.image.lbl"),
                                color: "#00bdce",
                                quota: e.imageQuota,
                                count: e.imageCount
                            }, {
                                label: g.a.t("stat.drive.usage.video.lbl"),
                                color: "#ff514e",
                                quota: e.videoQuota,
                                count: e.videoCount
                            }, {
                                label: g.a.t("stat.drive.usage.music.lbl"),
                                color: "#515265",
                                quota: e.audioQuota,
                                count: e.audioCount
                            }, {
                                label: g.a.t("stat.drive.usage.compressed.lbl"),
                                color: "#ead621",
                                quota: e.zipQuota,
                                count: e.zipCount
                            }, {
                                label: g.a.t("stat.drive.usage.exe.lbl"),
                                color: "#1573e6",
                                quota: e.exeQuota,
                                count: e.exeCount
                            }, {
                                label: g.a.t("stat.drive.usage.other.lbl"),
                                color: "#a4a4a4",
                                quota: e.etcQuota,
                                count: e.etcCount
                            }];
                            return {
                                labels: t.map((function(e) {
                                    return e.label
                                })),
                                colors: t.map((function(e) {
                                    return e.color
                                })),
                                quotas: t.map((function(e) {
                                    return e.quota
                                })),
                                counts: t.map((function(e) {
                                    return e.count
                                }))
                            }
                        }(t),
                        m = u.labels,
                        d = u.colors,
                        b = u.quotas,
                        p = u.counts,
                        v = O.a.sum(b),
                        y = 0 === v,
                        h = {
                            label: m,
                            datasets: [{
                                borderWidth: 1,
                                data: b,
                                backgroundColor: d,
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            }]
                        },
                        S = function(e) {
                            return (e / (v || 1) * 100).toFixed(0)
                        };
                    return a.a.createElement("div", {
                        className: "detail"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, r("stat.drive.usage.bytype.lbl"))), a.a.createElement("div", {
                        className: "usage_cover"
                    }, a.a.createElement("div", {
                        className: "usage_box file_type"
                    }, a.a.createElement("div", {
                        className: "graph_wrap"
                    }, a.a.createElement("div", {
                        className: "graph"
                    }, a.a.createElement(E.a, {
                        width: 125,
                        height: 125,
                        data: h,
                        options: c
                    }), a.a.createElement("div", {
                        className: "capacity"
                    }, y ? a.a.createElement("span", {
                        className: "tit"
                    }, r("stat.drive.usage.no_data")) : a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: "data"
                    }, a.a.createElement("strong", null, S(b[l])), "%"), a.a.createElement("span", {
                        className: "tit"
                    }, r("stat.sharedstorage.lbl.inuse")))))), a.a.createElement("div", {
                        className: "legend_area",
                        id: "chartjs-legend-04"
                    }, a.a.createElement("ul", {
                        className: "legend"
                    }, p.map((function(e, t) {
                        return a.a.createElement("li", {
                            key: t.toString(),
                            className: "legend_item"
                        }, a.a.createElement("span", {
                            className: "legend_title"
                        }, a.a.createElement("em", {
                            className: "legend_icon",
                            style: {
                                backgroundColor: d[t]
                            }
                        }), m[t]), a.a.createElement("strong", {
                            className: "ratio"
                        }, a.a.createElement("em", null, S(b[t])), " %"), a.a.createElement("span", {
                            className: "data volume"
                        }, Object(f.b)(b[t], "", 1)), a.a.createElement("span", {
                            className: "count"
                        }, Object(s.a)(e), r("stat.drive.usage.filecount")))
                    })))))))
                },
                I = r(1692),
                x = r(15),
                D = r(1700),
                M = r(1937),
                k = function(e) {
                    var t = e.title,
                        r = e.quota,
                        n = r.used,
                        o = r.resource,
                        i = r.version,
                        c = r.recycle,
                        l = b(n),
                        u = l.size,
                        s = l.unit;
                    return a.a.createElement("div", {
                        className: "usage_box"
                    }, a.a.createElement("div", {
                        className: "item"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, t), a.a.createElement("span", {
                        className: "data"
                    }, a.a.createElement("strong", null, u), s)), a.a.createElement("div", {
                        className: "usage"
                    }, a.a.createElement("div", {
                        className: "capacity"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, a.a.createElement(I.a, {
                        i18nKey: "stat.drive.usage.folderfile.lbl"
                    })), a.a.createElement("span", {
                        className: "data"
                    }, a.a.createElement("span", {
                        className: "data"
                    }, Object(f.b)(o, "", 1)))), a.a.createElement("div", {
                        className: "capacity"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, a.a.createElement(I.a, {
                        i18nKey: "stat.drive.usage.version.lbl"
                    })), a.a.createElement("span", {
                        className: "data"
                    }, Object(f.b)(i, "", 1))), a.a.createElement("div", {
                        className: "capacity"
                    }, a.a.createElement("span", {
                        className: "tit"
                    }, a.a.createElement(I.a, {
                        i18nKey: "stat.drive.usage.trash.lbl"
                    })), a.a.createElement("span", {
                        className: "data"
                    }, Object(f.b)(c, "", 1)))))
                },
                T = function(e) {
                    var t = e.groupQuotaStatistics,
                        r = e.publicGroupQuotaStatistics,
                        n = e.userQuotaStatistics,
                        o = Object(x.e)().data.product,
                        i = Object(M.a)().isVisible;
                    return a.a.createElement("div", {
                        className: "detail"
                    }, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, a.a.createElement(I.a, {
                        i18nKey: "stat.drive.usage.byfolder.lbl"
                    }), a.a.createElement(D.b, null, o.isOld ? a.a.createElement(I.a, {
                        i18nKey: "stat.drive.usage.byfolder.desc2"
                    }) : a.a.createElement(I.a, {
                        i18nKey: "stat.drive.usage.byfolder.desc1"
                    })))), a.a.createElement("div", {
                        className: "usage_cover"
                    }, a.a.createElement(k, {
                        title: a.a.createElement(I.a, {
                            i18nKey: "audit.log.admin.detail.drive_group_folder.useOfficeFolder"
                        }),
                        quota: r
                    }), i("message-folder") && a.a.createElement(k, {
                        title: a.a.createElement(I.a, {
                            i18nKey: "stat.drive.usage.share.teamgroup.lbl"
                        }),
                        quota: t
                    }), a.a.createElement(k, {
                        title: a.a.createElement(I.a, {
                            i18nKey: "drive.privatefolder.header"
                        }),
                        quota: n
                    })))
                };

            function F(e) {
                return (F = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function R(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function q(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? R(Object(r), !0).forEach((function(t) {
                        Q(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : R(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function Q(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != F(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != F(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == F(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return B(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? B(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function U(e) {
                var t = Object.keys(e.publicGroupFileStatistics),
                    r = {};
                return t.forEach((function(t) {
                    r[t] = e.userFileStatistics[t] + e.groupFileStatistics[t] + e.publicGroupFileStatistics[t]
                })), r
            }

            function L() {
                var e = Object(u.b)(),
                    t = Object(i.a)().t,
                    r = K(Object(n.useState)(), 2),
                    s = r[0],
                    f = r[1];
                return Object(n.useEffect)((function() {
                    c.a.getUsageStat().then((function(e) {
                        var t = e.data[0];
                        f(t ? q(q({}, t), {}, {
                            fileStatistics: t ? U(t) : void 0
                        }) : null)
                    }))
                }), []), a.a.createElement(l.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }]
                }, a.a.createElement(l.b, {
                    tabs: e,
                    title: t("lnb.stat.drive"),
                    guide: "/adm-sttsdr-qm",
                    className: "statistics"
                }, a.a.createElement("div", {
                    className: "statistics_cover drive_usage"
                }, null === s && a.a.createElement(o.h, {
                    icon: "data",
                    title: t("stat.no_data_drive_usage")
                }), s && a.a.createElement(y, {
                    date: s.date,
                    totalUsedQuota: s.totalUsedQuota,
                    totalFileCount: s.totalFileCount
                }), s && a.a.createElement(T, {
                    groupQuotaStatistics: s.groupQuotaStatistics,
                    publicGroupQuotaStatistics: s.publicGroupQuotaStatistics,
                    userQuotaStatistics: s.userQuotaStatistics
                }), s && a.a.createElement(P, {
                    fileStatistics: s.fileStatistics
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1204.fed3959a5a2f919a933f.js.map