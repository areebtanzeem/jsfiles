(window.webpackJsonp = window.webpackJsonp || []).push([
    [1187], {
        1700: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return p
            })), r.d(t, "c", (function() {
                return h
            })), r.d(t, "e", (function() {
                return N
            })), r.d(t, "d", (function() {
                return S.a
            })), r.d(t, "b", (function() {
                return A.a
            }));
            var n = r(0),
                a = r.n(n),
                o = r(214),
                l = r(21),
                c = r.n(l),
                i = r(45),
                u = r(139),
                s = r(1692),
                d = r(1699),
                f = r(142);

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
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
            var p = function(e) {
                    var t = e.type,
                        r = e.isHoverEnabled,
                        l = e.direction,
                        m = e.message,
                        p = e.children,
                        y = Object(u.a)().t,
                        v = Object(d.c)(),
                        h = b(Object(n.useState)(!1), 2),
                        E = h[0],
                        O = h[1],
                        g = Object(n.useRef)(null),
                        j = Object(n.useRef)(!1),
                        _ = function() {
                            j.current = !1, setTimeout((function() {
                                j.current || O(!1)
                            }), 100)
                        },
                        N = i.isMobile ? {
                            onClick: function() {
                                O((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                j.current = !0, O(!0)
                            },
                            onMouseLeave: _
                        };
                    return Object(f.e)(g, _), r ? a.a.createElement("div", Object.assign({
                        ref: g,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, N), p, E && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(l)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(o.b, {
                        onClick: v
                    }, y("tooltip.fr02"))) : m && a.a.createElement("p", {
                        className: "msg"
                    }, m))) : a.a.createElement(a.a.Fragment, null, p)
                },
                y = function(e, t) {
                    var r = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (n = Object.getOwnPropertySymbols(e); a < n.length; a++) t.indexOf(n[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[a]) && (r[n[a]] = e[n[a]])
                    }
                    return r
                },
                v = function(e) {
                    var t = e.children,
                        r = e.className;
                    return a.a.createElement("div", {
                        className: r
                    }, t)
                },
                h = function(e) {
                    var t = e.children,
                        r = e.open,
                        o = e.desc,
                        l = e.close,
                        c = e.Tag,
                        i = void 0 === c ? v : c,
                        s = e.className,
                        d = void 0 === s ? "help_box" : s,
                        f = e.shouldShow,
                        b = void 0 !== f && f,
                        m = e.iconClassName,
                        p = void 0 === m ? "ico_help" : m,
                        h = e.iconDesc,
                        E = void 0 === h ? "help" : h,
                        O = e.style,
                        g = void 0 === O ? {} : O,
                        j = y(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        _ = Object(u.a)().t,
                        N = n.Fragment === i ? {} : {
                            className: d
                        },
                        S = Object(n.useRef)(null),
                        A = Object(n.useRef)(null),
                        w = Object(n.useCallback)((function(e) {
                            S.current && S.current.contains(e.target) || A.current && A.current.contains(e.target) || l()
                        }), []);
                    return Object(n.useEffect)((function() {
                        return document.body.addEventListener("click", w),
                            function() {
                                document.body.removeEventListener("click", w)
                            }
                    }), []), a.a.createElement(i, Object.assign({}, N), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, j, {
                        ref: S
                    }), E), t, b && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: g,
                        ref: A
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: r
                    }, o), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: j.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, _("common.closetooltip.label.btn")))))
                };

            function E(e) {
                return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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

            function g(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != E(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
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
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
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
                            g(e, t, r[t])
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
            var S = r(1701),
                A = r(1705)
        },
        1701: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return m
            }));
            var n = r(0),
                a = r.n(n),
                o = r(21),
                l = r.n(o),
                c = r(12),
                i = r.n(c),
                u = r(139),
                s = r(142),
                d = r(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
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

            function m(e) {
                var t = e.children,
                    r = e.direction,
                    o = e.useCloseButton,
                    c = void 0 !== o && o,
                    i = e.className,
                    b = void 0 === i ? "" : i,
                    m = e.isDisabled,
                    p = void 0 !== m && m,
                    y = e.initialOpened,
                    v = void 0 !== y && y,
                    h = e.onToggle,
                    E = void 0 === h ? function() {} : h,
                    O = Object(u.a)().t,
                    g = f(Object(n.useState)(v), 2),
                    j = g[0],
                    _ = g[1],
                    N = Object(n.useRef)(),
                    S = Object(s.d)((function(e) {
                        var t = e.target;
                        N.current.contains(t) || _(!1)
                    }));
                return Object(n.useEffect)((function() {
                    E(j)
                }), [j]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: l()("ico_help", {
                        on: j
                    }, b),
                    onClick: Object(d.a)((function(e) {
                        e.stopPropagation(), !p && _((function(e) {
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
                    className: l()("ly_tooltip", {
                        direction_top: "top" === r,
                        arr_right_top: "right_top" === r,
                        arr_right_bottom: "right_bottom" === r,
                        arr_left_bottom: "bottom" === r
                    }),
                    ref: S,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, c && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return _(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, O("common.closetooltip.label.btn")))))
            }
            m.propTypes = {
                children: i.a.node.isRequired,
                direction: i.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: i.a.bool,
                className: i.a.any,
                isDisabled: i.a.bool,
                initialOpened: i.a.bool,
                onToggle: i.a.func
            }
        },
        1709: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return a
            })), r.d(t, "g", (function() {
                return o
            })), r.d(t, "c", (function() {
                return l
            })), r.d(t, "b", (function() {
                return i
            })), r.d(t, "d", (function() {
                return u
            })), r.d(t, "f", (function() {
                return s
            })), r.d(t, "e", (function() {
                return d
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
                    l = a.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, l - o)).toFixed(n)
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : i(c(t, e), r)
            }

            function c(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function i(e) {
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

            function d(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1712: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return m
            }));
            var n = r(0),
                a = r(7),
                o = r.n(a),
                l = r(1696),
                c = r(175);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? u(Object(r), !0).forEach((function(t) {
                        d(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : u(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function d(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != i(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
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

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    i = Object(l.c)(a),
                    u = Object(n.useState)(null),
                    d = f(u, 2),
                    b = d[0],
                    m = d[1],
                    p = Object(n.useState)(null),
                    y = f(p, 2),
                    v = y[0],
                    h = y[1],
                    E = Object(n.useRef)(b),
                    O = Object(n.useRef)(b),
                    g = Object(n.useRef)(e),
                    j = Object(n.useRef)(r),
                    _ = Object(n.useRef)(t);
                Object(n.useLayoutEffect)((function() {
                    a.disableInitialLoad || S()
                }), []), Object(n.useEffect)((function() {
                    O.current = b
                }), [b]);
                var N = function(e) {
                        if (o.a.isString(e)) return i.get(e);
                        if (o.a.isPlainObject(e)) return i(e);
                        if (o.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (o.a.isString(e)) return i.get(e);
                                if (o.a.isPlainObject(e)) return i(e);
                                if (o.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    S = function(e, t, r) {
                        return e && (g.current = e), t && (_.current = t), r && (j.current = r), a.useLoading && c.a.show(), N(g.current).then((function(e) {
                            var t = _.current(e);
                            return E.current = t, O.current = t, m(t), h(null), t
                        })).catch((function(e) {
                            var t = j.current(e);
                            h(t)
                        })).finally((function() {
                            a.useLoading && c.a.hide()
                        }))
                    },
                    A = function(e, t) {
                        m((function(r) {
                            var n = function e(t, r) {
                                if (!o.a.isPlainObject(t) || !o.a.isPlainObject(r)) return t;
                                var n = s({}, t);
                                for (var a in r) n[a] = Object.prototype.hasOwnProperty.call(t, a) ? e(t[a], r[a]) : r[a];
                                return n
                            }(o.a.isFunction(e) ? e(r) : e, r);
                            return O.current = n, t && C(), n
                        }))
                    },
                    w = function() {
                        m(E.current)
                    },
                    C = function() {
                        E.current = O.current
                    },
                    k = !o.a.isEqual(E.current, O.current),
                    T = function() {
                        return !o.a.isEqual(E.current, O.current)
                    },
                    I = function() {
                        return E.current
                    };
                return {
                    data: b,
                    errorData: v,
                    setData: function(e, t) {
                        var r;
                        return m((function(n) {
                            return r = o.a.isFunction(e) ? e(n) : e, O.current = r, t && C(), r
                        })), r
                    },
                    mergeData: A,
                    reloadData: S,
                    resetData: w,
                    commitData: C,
                    dataChanged: k,
                    isDataChanged: T,
                    getOriginalData: I
                }
            }
        },
        1716: function(e, t, r) {
            "use strict";
            var n = r(1708),
                a = r(4),
                o = {
                    board: {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    message: {
                        type: n.d.SOME_FREE
                    },
                    "message-folder": {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.DRIVE]
                    },
                    calendar: {
                        type: n.d.SOME_FREE
                    },
                    contact: {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: n.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: n.d.ALL_FREE
                    },
                    drive: {
                        type: n.d.ALL_FREE
                    },
                    form: {
                        type: n.d.SOME_FREE
                    },
                    bot: {
                        type: n.d.SOME_FREE
                    },
                    template: {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "video-conference": {
                        type: n.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(n.e)({
                    freePlanInfo: o
                })
            }
        },
        1734: function(e, t, r) {
            "use strict";
            r.d(t, "e", (function() {
                return n
            })), r.d(t, "f", (function() {
                return a
            })), r.d(t, "d", (function() {
                return o
            })), r.d(t, "g", (function() {
                return l
            })), r.d(t, "a", (function() {
                return c
            })), r.d(t, "b", (function() {
                return i
            })), r.d(t, "c", (function() {
                return u
            }));
            var n = {
                    LIST: "LIST",
                    ALBUM: "ALBUM",
                    PREVIEW: "PREVIEW"
                },
                a = {
                    GROUP_TITLE: "GROUP_TITLE",
                    BOARD: "BOARD"
                },
                o = {
                    ALL: "ALL",
                    CUSTOM: "CUSTOM",
                    ADMIN_WRITE_ONLY: "ADMIN_WRITE_ONLY"
                },
                l = (a.GROUP_TITLE, {
                    MEMBER: "C",
                    EMPLOYMENT: "EMPLOYMENT_TYPE",
                    GROUP: "G",
                    DOMAIN: "DOMAIN"
                }),
                c = 0,
                i = -1,
                u = "#board-archive"
        },
        1768: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return s
            })), r.d(t, "b", (function() {
                return d
            }));
            var n = r(98),
                a = r(7),
                o = r.n(a),
                l = r(1696),
                c = r(221);

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return u(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? u(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var s = n.a.create({
                transformResponse: [c.c].concat(i(n.a.defaults.transformResponse)),
                transformRequest: [function(e) {
                    return o.a.isUndefined(e) ? {} : e
                }].concat(i(n.a.defaults.transformRequest))
            });

            function d() {
                return Object(l.c)({
                    axiosInstance: s
                })
            }
        },
        1940: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return s
            })), r.d(t, "a", (function() {
                return d
            })), r.d(t, "c", (function() {
                return f
            })), r.d(t, "d", (function() {
                return b
            }));
            var n = r(0),
                a = r.n(n),
                o = r(10),
                l = r(1692),
                c = r(1691),
                i = r(44),
                u = r(145),
                s = function(e) {
                    var t, r, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {};
                    Object(i.c)({
                        type: "alert",
                        title: m[null == e || null === (t = e.response) || void 0 === t || null === (r = t.data) || void 0 === r ? void 0 : r.code] || o.a.t("default.error.msg"),
                        onConfirm: function() {
                            n(), i.c.close()
                        }
                    })
                },
                d = function(e) {
                    var t, r, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {},
                        o = (null == e || null === (t = e.response) || void 0 === t || null === (r = t.data) || void 0 === r ? void 0 : r.data) || {},
                        c = o.countLimit,
                        s = o.currentBoardCount,
                        d = o.currentCategoryCount;
                    Object(i.c)({
                        title: Object(u.b)("home.addboard.alert.max"),
                        description: a.a.createElement(a.a.Fragment, null, a.a.createElement(l.a, {
                            i18nKey: "home.addboard.alert.maxdesc",
                            values: {
                                N: c,
                                board: s,
                                category: d
                            }
                        }), a.a.createElement("br", null), a.a.createElement("br", null), a.a.createElement(l.a, {
                            i18nKey: "home.addboard.alert.maxdesc1"
                        })),
                        onConfirm: function() {
                            n(), i.c.close()
                        }
                    })
                },
                f = function(e) {
                    var t, r;
                    return "BOARD_TOTAL_COUNT_OVER" === (null == e || null === (t = e.response) || void 0 === t || null === (r = t.data) || void 0 === r ? void 0 : r.code)
                },
                b = function(e) {
                    var t, r, n, a;
                    return "NOT_EXIST_BOARD" === (null == e || null === (t = e.response) || void 0 === t || null === (r = t.data) || void 0 === r ? void 0 : r.code) || "NOT_EXIST_GROUP_TITLE" === (null == e || null === (n = e.response) || void 0 === n || null === (a = n.data) || void 0 === a ? void 0 : a.code)
                },
                m = {
                    BOARD_TOTAL_COUNT_OVER: a.a.createElement(c.a, null, (function(e) {
                        return e("home.alert.countover.desc")
                    })),
                    UNAUTHORIZED: a.a.createElement(c.a, null, (function(e) {
                        return e("home.alert.error.unauthorized.tit")
                    })),
                    FORBIDDEN: a.a.createElement(c.a, null, (function(e) {
                        return e("home.alert.error.unauthorized.tit")
                    })),
                    INTERNAL_SERVER_ERROR: a.a.createElement(c.a, null, (function(e) {
                        return e("default.error.msg")
                    })),
                    NOT_EXIST_BOARD: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.alert.alreadydeleteboard")
                    })),
                    NOT_EXIST_GROUP_TITLE: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.alert.alreadydeletecatagory")
                    })),
                    ZIP_FILE_LIMIT: a.a.createElement(c.a, null, (function(e) {
                        return e("home.boardbackup.alert.zipblocked")
                    })),
                    OLD_FILE_EXIST: a.a.createElement(c.a, null, (function(e) {
                        return e("home.boardbackup.alert.exist")
                    })),
                    FILE_IS_BEING_CREATED: a.a.createElement(c.a, null, (function(e) {
                        return e("home.boardbackup.alert.overlap")
                    })),
                    REQUESTS_EXCEEDED: a.a.createElement(c.a, null, (function(e) {
                        return e("home.boardbackup.alert.limit")
                    })),
                    BOARD_ADMIN_COUNT_OVER: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.manager.alert2")
                    })),
                    BOARD_EXCEPTION_COUNT_OVER: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.auth.public.alert3")
                    })),
                    BOARD_USER_COUNT_OVER: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.alert.authmax")
                    })),
                    HAS_GARBAGE_CATEGORY: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.addedheading.deletedlabelealert.title")
                    })),
                    INVALID_BOARD_CATEGORY_NAME: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    })),
                    DUPLICATE_BOARD_CATEGORY_NAME: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    })),
                    BOARD_CATEGORY_COUNT_OVER: a.a.createElement(c.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    }))
                }
        },
        1941: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return l
            })), r.d(t, "b", (function() {
                return c
            }));
            var n = r(12),
                a = r.n(n),
                o = r(1734),
                l = (a.a.shape({
                    photoUrl: a.a.string,
                    name: a.a.string.isRequired,
                    contactNo: a.a.number.isRequired,
                    i18nName: a.a.string,
                    nickName: a.a.string,
                    companyName: a.a.string,
                    executive: a.a.bool,
                    position: a.a.string,
                    groupName: a.a.string,
                    domainName: a.a.string,
                    email: a.a.string,
                    department: a.a.string
                }), a.a.shape({
                    tenantBoard: a.a.bool,
                    title: a.a.string.isRequired,
                    boardNo: a.a.oneOfType([a.a.number, a.a.string]),
                    displayDepth: a.a.number,
                    bbsType: a.a.oneOf(Object.values(o.f)),
                    listType: a.a.string,
                    readAuthType: a.a.oneOf(Object.values(o.d)),
                    writeAuthType: a.a.oneOf(Object.values(o.d)),
                    ownerDomainId: a.a.number,
                    subBoardList: a.a.arrayOf(a.a.object)
                })),
                c = a.a.shape({
                    historyNo: a.a.string.isRequired,
                    memberName: a.a.string.isRequired,
                    fileSize: a.a.number.isRequired,
                    registUtcYmdt: a.a.number.isRequired,
                    expireUtcYmdt: a.a.number.isRequired,
                    expireYn: a.a.string.isRequired,
                    statusCode: a.a.string.isRequired,
                    failReasonCode: a.a.string,
                    fileUrl: a.a.string
                })
        },
        1956: function(e, t, r) {
            "use strict";
            var n = r(0),
                a = r.n(n),
                o = r(45),
                l = r(1691),
                c = r(15),
                i = r(145),
                u = r(1711);

            function s(e) {
                return function(e) {
                    if (Array.isArray(e)) return d(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            t.a = function(e) {
                return [{
                    label: a.a.createElement(l.a, null, (function(e) {
                        return e("home.general.tabtit")
                    })),
                    link: "/service/board/general"
                }, {
                    label: a.a.createElement(l.a, null, (function(e) {
                        return e("home.main.tabtit")
                    })),
                    link: "/service/board/main"
                }, {
                    label: a.a.createElement(l.a, null, (function(t) {
                        return e == c.d.SMALL ? t("home.board.mtabtit") : t("home.board.tabtit")
                    })),
                    link: "/service/board/boards"
                }].concat(s(Object(u.d)("/service/board/clear")({
                    isMobile: o.isMobile
                }) ? [{
                    label: Object(i.b)("board.cleanup.selmethod.btn.cleanup"),
                    link: "/service/board/clear"
                }] : []), [{
                    label: a.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.tabtit")
                    })),
                    link: "/service/board/post-backups"
                }])
            }
        },
        2006: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return l
            }));
            var n = r(1735);

            function a(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function l(e) {
                var t = e.hash,
                    r = e.preserve,
                    o = void 0 === r ? [] : r,
                    l = e.delimeter,
                    c = void 0 === l ? "_" : l,
                    i = a(Object(n.a)(), 2),
                    u = i[0],
                    s = i[1],
                    d = o.join(c),
                    f = u.value.split(c).includes(t),
                    b = function() {
                        return s("".concat(d).concat(d ? c : "").concat(t))
                    },
                    m = function() {
                        return s(d)
                    };
                return [f, {
                    activate: b,
                    deactivate: m,
                    toggle: function() {
                        return f ? m() : b()
                    }
                }]
            }
        },
        2187: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return A
            }));
            var n = r(0),
                a = r.n(n),
                o = r(21),
                l = r.n(o),
                c = r(139),
                i = r(215),
                u = r(1694),
                s = r(44),
                d = r(142),
                f = r(37),
                b = r(1734),
                m = r(7),
                p = r.n(m);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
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
            var h = Object(n.createContext)({
                onSelect: p.a.noop
            });
            var E = function e(t) {
                var r = t.bbsNo,
                    o = t.bbsType,
                    c = t.title,
                    i = t.displayDepth,
                    u = t.subBoardList,
                    s = y(Object(n.useState)(!0), 2),
                    d = s[0],
                    f = s[1],
                    m = Object(n.useContext)(h),
                    p = m.selectedNo,
                    v = m.onSelect,
                    E = "".concat(o).concat(r);
                return a.a.createElement("li", {
                    className: l()({
                        groups: "GROUP_TITLE" === o || r === b.a || r === b.b,
                        indent: i > 1,
                        fold: !d,
                        selected: p === r
                    }),
                    key: E
                }, a.a.createElement("div", {
                    className: "item"
                }, a.a.createElement("div", {
                    className: "check"
                }, "BOARD" === o && a.a.createElement(a.a.Fragment, null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "".concat(E),
                    name: "boards",
                    checked: r === p,
                    onClick: function() {
                        return v(r)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "".concat(E)
                }, a.a.createElement("i", {
                    className: "blind"
                })))), "GROUP_TITLE" === o && a.a.createElement("div", {
                    className: "category",
                    onClick: function() {
                        return f(!d)
                    }
                }, a.a.createElement("strong", null, c), u && a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold"
                }, a.a.createElement("i", {
                    className: "blind"
                }))), "BOARD" === o && a.a.createElement("div", {
                    className: "name",
                    onClick: function() {
                        return v(r)
                    }
                }, 1 === i && a.a.createElement("em", {
                    className: r === b.b ? "ico_stored" : "ico_board"
                }), c)), d && u && a.a.createElement("ul", null, u.map((function(t) {
                    return a.a.createElement(e, Object.assign({
                        key: t.bbsNo
                    }, t))
                }))))
            };

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return g(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? g(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var j = function(e) {
                    var t, r = e.boards,
                        o = e.archivedBoards,
                        m = void 0 === o ? [] : o,
                        p = e.onSelect,
                        y = e.selectedNo,
                        v = e.disabledNo,
                        g = e.onClose,
                        j = void 0 === g ? function() {} : g,
                        _ = e.supportDefaultOption,
                        N = void 0 !== _ && _,
                        S = Object(c.a)().t,
                        A = Object(n.useRef)(null);
                    Object(d.e)(A, j);
                    var w = O(Object(n.useState)(y), 2),
                        C = w[0],
                        k = w[1],
                        T = O(Object(n.useState)(0 === r.length ? "archivedBoard" : "board"), 2),
                        I = T[0],
                        R = T[1],
                        D = function(e) {
                            return function() {
                                e !== I && R(e)
                            }
                        };
                    return a.a.createElement(u.a, null, a.a.createElement(i.a, {
                        className: "ly_common ly_fadein ly_page ly_move_board",
                        ref: A
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, S("board.cleanup.selcriteria.btn.selboard")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: j
                    }, S("common.close")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: void 0 === C,
                        onClick: function() {
                            if (null == v ? void 0 : v.some((function(e) {
                                    return e === C
                                }))) return Object(s.a)(S("board.cleanup.selmethod.movetoboard.alert.sameboard"));
                            if (C === b.b) return p({
                                title: S("board.archivedboard.all"),
                                bbsNo: b.b
                            });
                            if (C === b.a) return p({
                                title: S("board.cleanup.selcriteria.selboard.all"),
                                bbsNo: b.a
                            });
                            var e = function(e) {
                                return "BOARD" === e.bbsType && e.bbsNo === C
                            };
                            null == r || r.forEach((function(t) {
                                var r;
                                if (e(t)) return p(t);
                                null === (r = t.subBoardList) || void 0 === r || r.forEach((function(t) {
                                    if (e(t)) return p(t)
                                }))
                            })), null == m || m.forEach((function(t) {
                                var r;
                                if (e(t)) return p(t);
                                null === (r = t.subBoardList) || void 0 === r || r.forEach((function(t) {
                                    if (e(t)) return p(t)
                                }))
                            }))
                        }
                    }, S("common.confirm"))), a.a.createElement("div", {
                        className: "scroller"
                    }, r.length > 0 && m.length > 0 && a.a.createElement("div", {
                        className: "tab_cover"
                    }, a.a.createElement("ul", {
                        className: "tab_list",
                        role: "tablist"
                    }, a.a.createElement("li", {
                        className: l()({
                            selected: "board" === I
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        className: l()("board_tab_item", {
                            selected: "board" === I
                        }),
                        onClick: Object(f.a)(D("board"))
                    }, S("common.service.board"))), a.a.createElement("li", {
                        className: l()({
                            selected: "archivedBoard" === I
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        className: l()("board_tab_item", {
                            selected: "archivedBoard" === I
                        }),
                        onClick: Object(f.a)(D("archivedBoard"))
                    }, S("board.archivedboard.name"))))), a.a.createElement("div", {
                        className: "cont"
                    }, a.a.createElement("div", {
                        className: "list_cover"
                    }, a.a.createElement("ul", {
                        className: "home_board_list"
                    }, a.a.createElement(h.Provider, {
                        value: {
                            selectedNo: C,
                            onSelect: k
                        }
                    }, N && ("board" === I ? a.a.createElement(E, {
                        key: "all",
                        bbsNo: b.a,
                        displayDepth: 1,
                        bbsType: "BOARD",
                        title: S("board.cleanup.selcriteria.selboard.all")
                    }) : a.a.createElement(E, {
                        key: "all-archived",
                        bbsNo: b.b,
                        displayDepth: 1,
                        bbsType: "BOARD",
                        title: S("board.archivedboard.all")
                    })), null === (t = "board" === I ? r : m) || void 0 === t ? void 0 : t.map((function(e) {
                        return a.a.createElement(E, Object.assign({}, e, {
                            key: e.bbsNo
                        }))
                    }))))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: j
                    }, S("common.close"))))
                },
                _ = r(2006);

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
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

            function A() {
                var e = N(Object(_.a)({
                        hash: "select-board"
                    }), 2),
                    t = e[0],
                    r = e[1],
                    o = r.activate,
                    l = r.deactivate,
                    c = N(Object(n.useState)(null), 2),
                    i = c[0],
                    u = c[1];
                return {
                    element: t && i ? a.a.createElement(j, Object.assign({
                        onClose: l
                    }, i)) : null,
                    open: function(e) {
                        o(), u(e)
                    },
                    close: function() {
                        l()
                    }
                }
            }
        },
        2599: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return se
            }));
            var n = r(0),
                a = r.n(n),
                o = r(10),
                l = r(1699),
                c = r(15),
                i = r(1693),
                u = r(108),
                s = r(1698),
                d = r(1716),
                f = r(1956),
                b = r(12),
                m = r.n(b),
                p = r(139),
                y = r(1712),
                v = r(1696),
                h = r(44),
                E = r(1697),
                O = r(1768),
                g = r(2187),
                j = r(1940),
                _ = r(214),
                N = r(21),
                S = r.n(N);

            function A(e) {
                var t = e.domain,
                    r = e.handleClickBackup,
                    n = e.onClickSelectBoard,
                    o = e.selectedBoardName,
                    l = Object(p.a)().t,
                    c = Object(d.a)().isFreePlan;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: S()("lw_table", "tb_backup_info", {
                        ui_freeplus: c("board")
                    })
                }, a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, l("home.boardbackup.lbl.companyname")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("strong", null, t.corpName))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, l("common.unit.board")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(_.d, {
                    size: "small",
                    label: l("board.cleanup.selcriteria.btn.selboard"),
                    onClick: n
                }), a.a.createElement("span", {
                    className: "board_name"
                }, o))))), a.a.createElement("div", {
                    className: S()("btn_group", {
                        ui_freeplus: c("board")
                    })
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_backup",
                    onClick: function() {
                        r()
                    },
                    disabled: !o
                }, l("home.boardbackup.btn.boardbackup"))))
            }
            A.propTypes = {
                emailInfos: m.a.arrayOf(m.a.shape({
                    email: m.a.string.isRequired,
                    emailType: m.a.string.isRequired
                })),
                domain: m.a.shape({
                    corpName: m.a.string.isRequired
                }),
                handleClickBackup: m.a.func.isRequired,
                onClickSelectBoard: m.a.func.isRequired,
                selectedBoardName: m.a.string
            };
            var w = r(45),
                C = r(28),
                k = r(1703),
                T = r(1700),
                I = r(1709);

            function R(e) {
                var t = Object(y.a)("/admin/security/files?sendAudit=false", (function(t) {
                    var r = t.data.blockExtension;
                    return r.services.some((function(t) {
                        var r = t.code,
                            n = t.enabled;
                        return r === e && n
                    })) ? r.userDefineExtensions.concat(r.defaultExtensions.filter((function(e) {
                        return e.enabled
                    })).map((function(e) {
                        return e.code
                    }))) : []
                }), null, {
                    axiosInstance: O.a
                }).data;
                return {
                    blockedExtenstions: t,
                    isBlockedExtention: function(e) {
                        return t.some((function(t) {
                            return t.toUpperCase() === e.toUpperCase()
                        }))
                    }
                }
            }
            var D = r(1734),
                P = r(1941),
                L = r(1761),
                x = {
                    SUCCESS: {
                        code: "SUCCESS",
                        text: function() {
                            return o.a.t("home.boardbackup.status.ready")
                        }
                    },
                    FAIL: {
                        code: "FAIL",
                        text: function() {
                            return o.a.t("home.boardbackup.status.fail")
                        }
                    },
                    DELETE: {
                        code: "DELETE",
                        text: function() {
                            return o.a.t("home.boardbackup.status.delete")
                        }
                    },
                    WAIT: {
                        code: "WAIT",
                        text: function() {
                            return o.a.t("home.boardbackup.status.pending")
                        }
                    }
                },
                B = {
                    STORAGE_SHORTAGE: {
                        code: "STORAGE_SHORTAGE",
                        text: function() {
                            return o.a.t("home.alert.fail.storageshortage.tooltip")
                        }
                    },
                    ZIP_BLOCKED: {
                        code: "ZIP BLOCKED",
                        text: function() {
                            return o.a.t("home.boardbackup.tooltip.filesecurity")
                        }
                    },
                    EMPTY_BACKUP_DATA: {
                        code: "EMPTY_BACKUP_DATA",
                        text: function() {
                            return o.a.t("home.boardbackup.tooltip.none")
                        }
                    },
                    DEFAULT: {
                        code: "",
                        text: function() {
                            return o.a.t("home.boardbackup.tooltip.error")
                        }
                    }
                };

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function F(e) {
                var t, r, l = e.history,
                    c = Object(n.useRef)(),
                    i = Object(d.a)().isFreePlan,
                    u = l.statusCode === x.FAIL.code,
                    s = M(Object(n.useState)(!1), 2),
                    f = s[0],
                    b = s[1],
                    m = u ? function(e) {
                        b(e)
                    } : function() {};
                return a.a.createElement("div", {
                    className: S()({
                        fail: u
                    }, "lw_td status"),
                    onMouseOver: function() {
                        return !i("board") && m(!0)
                    },
                    onMouseOut: function() {
                        return m(!1)
                    }
                }, a.a.createElement("span", {
                    ref: c
                }, (t = l.statusCode, r = l.expireYn, t === x.FAIL.code ? o.a.t("home.boardbackup.status.fail") : "Y" === r ? o.a.t("home.boardbackup.status.expire") : Object(L.a)({
                    createLabel: x[t].text
                }))), f && a.a.createElement("div", {
                    className: "ly_tooltip",
                    style: {
                        top: "38px",
                        left: "".concat(c.current.offsetLeft - 31, "px")
                    }
                }, a.a.createElement("p", {
                    className: "msg"
                }, function(e, t, r) {
                    return e === x.SUCCESS.code && "Y" === t ? o.a.t("home.boardbackup.tooltip.expire") : e === x.FAIL.code ? Object(L.a)({
                        createLabel: null === (n = B[r]) || void 0 === n ? void 0 : n.text
                    }) || Object(L.a)({
                        createLabel: B.DEFAULT.text
                    }) : Object(L.a)({
                        createLabel: x[e].tooltipText
                    });
                    var n
                }(l.statusCode, l.expireYn, l.failReasonCode)), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return m(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, o.a.t("home.blind.close.tooltip.btn")))))
            }
            F.propTypes = {
                history: P.b
            };
            var G = function() {
                    return a.a.createElement("div", {
                        className: "tooltip_cover"
                    }, a.a.createElement("a", {
                        className: "ico_help",
                        style: {
                            cursor: "default"
                        }
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, "help")))
                },
                q = r(7),
                Y = r.n(q),
                H = r(215),
                V = r(1694);
            $.propTypes = {
                historyNo: m.a.string.isRequired,
                handleCloseModal: m.a.func.isRequired
            };

            function $(e) {
                var t = e.historyNo,
                    r = e.handleCloseModal,
                    n = Object(p.a)().t,
                    o = "/home/bot-api/admin2/v2/backup/".concat(t, "/files"),
                    l = Object(y.a)(o, (function(e) {
                        return e.data.files
                    }), null, {
                        axiosInstance: O.a
                    }).data,
                    c = null == l ? void 0 : l.reduce((function(e, t) {
                        return e + t.fileSize
                    }), 0),
                    i = function(e) {
                        return function() {
                            e && (document.location.href = e)
                        }
                    };
                return Y.a.isEmpty(l) ? null : a.a.createElement(V.a, null, a.a.createElement(H.a, {
                    className: "ly_common ly_backup",
                    onBlur: r
                }, a.a.createElement("h3", {
                    className: "tit"
                }, n("home.boardbackup.3gb.lbl.filedown")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement("div", {
                    className: "tb_info"
                }, a.a.createElement("span", {
                    className: "txt"
                }, a.a.createElement("strong", null, n("home.board.lbl.total")), " ", a.a.createElement("em", null, Object(I.c)(c)))), a.a.createElement("div", {
                    className: "lw_table tb_cols"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th name"
                }, n("audit.log.admin.detail.mmbr_download.fileName")), a.a.createElement("div", {
                    className: "lw_th volume"
                }, n("home.boardbackup.lbl.size")), a.a.createElement("div", {
                    className: "lw_th file"
                })), a.a.createElement("div", {
                    className: "tbody"
                }, l.map((function(e) {
                    return a.a.createElement("div", {
                        className: "lw_tr",
                        key: e.fileNo
                    }, a.a.createElement("div", {
                        className: "lw_td name"
                    }, (t = e.fileUrl, (o = null == t || null === (r = t.split("/")) || void 0 === r ? void 0 : r.pop()) ? decodeURIComponent(o) : "")), a.a.createElement("div", {
                        className: "lw_td volume"
                    }, Object(I.c)(e.fileSize)), a.a.createElement("div", {
                        className: "lw_td file"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_download",
                        onClick: i(e.fileUrl)
                    }, n("home.boardbackup.tableaction.download"))));
                    var t, r, o
                })))), a.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.a.createElement("li", null, n("home.boardbackup3gb.description1")), a.a.createElement("li", null, n("home.boardbackup3gb.description2"), " "), a.a.createElement("li", {
                    className: "point"
                }, n("home.boardbackup3gb.description3"))))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: r
                }, n("common.close"))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: r
                }, n("common.close"))))
            }

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return K(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? K(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function X(e) {
                var t = e.histories,
                    r = e.handleClickDeleteHistory,
                    l = R(C.l.HOME).isBlockedExtention,
                    c = Object(d.a)().isFreePlan,
                    i = z(Object(n.useState)(!1), 2),
                    u = i[0],
                    s = i[1],
                    f = z(Object(n.useState)(null), 2),
                    b = f[0],
                    m = f[1],
                    y = Object(p.a)().t,
                    v = Object(k.e)((function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return E()
                            }
                        }, y("common.close"))
                    })),
                    E = function() {
                        v.close()
                    };
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", {
                    className: S()("sub_title", {
                        ui_freeplus: c("board")
                    })
                }, y("home.boardbackup.header")), a.a.createElement("div", {
                    className: S()("lw_table", "tb_backup", {
                        ui_freeplus: c("board")
                    })
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th time"
                }, o.a.t("home.boardbackup.lbl.time")), !w.isMobile && a.a.createElement("div", {
                    className: "lw_th board"
                }, y("home.boardbackup.lbl.backupboard")), a.a.createElement("div", {
                    className: "lw_th manager"
                }, y("home.boardbackup.lbl.manager")), a.a.createElement("div", {
                    className: "lw_th volume"
                }, " ", y("audit.listHeader.fileSize")), a.a.createElement("div", {
                    className: "lw_th date"
                }, " ", y("home.boardbackup.lbl.expire")), a.a.createElement("div", {
                    className: "lw_th status"
                }, y("home.boardbackup.lbl.status"), c("board") ? a.a.createElement(G, null) : a.a.createElement(T.d, {
                    useCloseButton: !0
                }, a.a.createElement("div", {
                    className: "msg"
                }, a.a.createElement("strong", null, "1.", y("home.boardbackup.status.ready")), a.a.createElement("p", null, "- ", y("home.boardbackup.tooltip.ready")), a.a.createElement("strong", null, "2.", y("home.boardbackup.status.expire")), a.a.createElement("p", null, "- ", y("home.boardbackup.tooltip.expire")), a.a.createElement("strong", null, "3.", y("home.boardbackup.status.pending")), a.a.createElement("p", null, "- ", y("home.boardbackup.tooltip.pending")), a.a.createElement("strong", null, "4.", y("home.boardbackup.status.delete")), a.a.createElement("p", null, "- ", y("home.boardbackup.tooltip.delete"))))), a.a.createElement("div", {
                    className: "lw_th detail"
                }, y("home.boardbackup.lbl.detail"))), a.a.createElement("div", {
                    className: "tbody"
                }, t && t.map((function(e) {
                    return a.a.createElement("div", {
                        className: "lw_tr",
                        key: e.historyNo
                    }, a.a.createElement("div", {
                        className: "lw_td time"
                    }, Object(I.d)(e.registUtcYmdt)), !w.isMobile && a.a.createElement("div", {
                        className: "lw_td board"
                    }, e.targetBoardNo === D.a ? y("board.cleanup.selcriteria.selboard.all") : e.targetBoardNo === D.b ? y("board.archivedboard.all") : e.targetBoardTitle), a.a.createElement("div", {
                        className: "lw_td manager"
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: (o = e.memberUsid, function(e) {
                            e.preventDefault(), v.open({
                                id: o
                            })
                        })
                    }, e.memberName)), a.a.createElement("div", {
                        className: "lw_td volume"
                    }, (e.statusCode === x.SUCCESS.code || e.statusCode === x.DELETE.code) && Object(I.c)(e.fileSize)), a.a.createElement("div", {
                        className: "lw_td date"
                    }, (e.statusCode === x.SUCCESS.code || e.statusCode === x.WAIT.code) && Object(I.d)(e.expireUtcYmdt)), a.a.createElement(F, {
                        history: e
                    }), a.a.createElement("div", {
                        className: "lw_td detail"
                    }, e.statusCode === x.SUCCESS.code && "Y" !== e.expireYn && a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_download",
                        onClick: (t = e.fileUrl, n = e.historyNo, function() {
                            w.isMobile || w.isTablet ? Object(h.c)({
                                title: y("home.boardbackup.tableaction.alert2"),
                                onConfirm: h.c.close
                            }) : l("zip") ? Object(h.c)({
                                title: y("home.boardbackup.alert.zipblocked"),
                                onConfirm: h.c.close
                            }) : t ? document.location.href = t : (m(n), s(!0))
                        })
                    }, y("home.boardbackup.tableaction.download")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: r(e.historyNo)
                    }, y("home.boardbackup.tableaction.delete")))));
                    var t, n, o
                })), 0 === (null == t ? void 0 : t.length) && a.a.createElement(_.h, {
                    desc: y("home.boardbackup.empty")
                }))), u && a.a.createElement($, {
                    historyNo: b,
                    handleCloseModal: function() {
                        return s(!1)
                    }
                }))
            }

            function W(e) {
                return (W = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Z(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function J(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Z(Object(r), !0).forEach((function(t) {
                        Q(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Z(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function Q(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != W(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != W(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == W(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return te(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? te(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function te(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            X.propTypes = {
                histories: m.a.arrayOf(P.b),
                handleClickDeleteHistory: m.a.func.isRequired
            };
            var re = "/home/bot-api/admin2/v2/backup",
                ne = function(e) {
                    return e.data
                };

            function ae(e) {
                var t = e.onChange,
                    r = Object(y.a)(re, ne, null, {
                        axiosInstance: O.a
                    }),
                    o = r.data,
                    l = r.reloadData,
                    c = ee(Object(n.useState)(null == o ? void 0 : o.histories), 2),
                    i = c[0],
                    u = c[1],
                    s = Object(g.a)(),
                    d = ee(Object(n.useState)(), 2),
                    f = d[0],
                    b = d[1],
                    m = Object(v.c)(),
                    _ = Object(p.a)().t;
                Object(n.useEffect)((function() {
                    u(null == o ? void 0 : o.histories)
                }), [o]);
                var N = Object(n.useMemo)((function() {
                        return o ? o.boards.filter((function(e) {
                            return "GROUP_TITLE" !== e.bbsType || e.subBoardList
                        })) : []
                    }), [null == o ? void 0 : o.boards]),
                    S = Object(n.useMemo)((function() {
                        return o ? o.archivedBoards.filter((function(e) {
                            return "GROUP_TITLE" !== e.bbsType || e.subBoardList
                        })) : []
                    }), [null == o ? void 0 : o.archivedBoards]),
                    w = N.length + S.length;
                return o && a.a.createElement(a.a.Fragment, null, a.a.createElement(A, {
                    domain: o.domain,
                    handleClickBackup: function() {
                        if (void 0 === f) throw Error("Unexpected error occurs.");
                        m.post(re + "/add", {
                            domain: o.domain,
                            targetBoardNo: f.bbsNo
                        }).then((function() {
                            t(!1), Object(h.c)({
                                type: "alert",
                                title: _("home.alert.noti.email.fileready.tit"),
                                onConfirm: function() {
                                    h.c.close(), l()
                                }
                            })
                        })).catch(j.b)
                    },
                    onClickSelectBoard: function() {
                        0 !== w ? s.open({
                            boards: N,
                            archivedBoards: S,
                            selectedNo: null == f ? void 0 : f.bbsNo,
                            onSelect: function(e) {
                                s.close(), b(e), t(!0)
                            },
                            supportDefaultOption: !0
                        }) : Object(h.a)({
                            title: _("board.boardbackup.selectboard.alert")
                        })
                    },
                    selectedBoardName: null == f ? void 0 : f.title
                }), a.a.createElement(X, {
                    histories: i,
                    handleClickDeleteHistory: function(e) {
                        return function() {
                            e && Object(h.c)({
                                type: "alert",
                                title: _("home.boardbackup.tableaction.alert"),
                                onDelete: function() {
                                    m.delete("".concat(re, "/").concat(e)).then((function() {
                                        u(i.map((function(t) {
                                            return t.historyNo === e ? J(J({}, t), {}, {
                                                statusCode: x.DELETE.code
                                            }) : t
                                        }))), Object(E.a)(_("home.board.toast.delete"))
                                    })).catch(j.b).finally(h.c.close)
                                },
                                onCancel: h.c.close
                            })
                        }
                    }
                }), s.element)
            }

            function oe(e) {
                return function(e) {
                    if (Array.isArray(e)) return ie(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ce(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function le(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || ce(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ce(e, t) {
                if (e) {
                    if ("string" == typeof e) return ie(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ie(e, t) : void 0
                }
            }

            function ie(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            ae.propTypes = {
                onChange: m.a.func
            };
            var ue = function(e, t, r, n) {
                return new(r || (r = Promise))((function(a, o) {
                    function l(e) {
                        try {
                            i(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        try {
                            i(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(l, c)
                    }
                    i((n = n.apply(e, t || [])).next())
                }))
            };

            function se() {
                var e = this,
                    t = Object(c.e)().ui.view,
                    r = Object(c.e)().data.services,
                    b = Object(d.a)().isFreePlan,
                    m = le(Object(n.useState)(!1), 2),
                    p = m[0],
                    y = m[1];
                return r.has("home") ? a.a.createElement(i.c, {
                    breadcrumbs: [{
                        label: o.a.t("gnb.service")
                    }],
                    banners: oe(b("board") ? [l.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(i.b, {
                    className: "service",
                    title: o.a.t("home.pgtit"),
                    guide: "/adm-svchm-qm4",
                    tabs: Object(f.a)(t),
                    sticky: !0,
                    onLeave: function(t, r) {
                        return ue(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!p || window.location.pathname === r.pathname) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(s.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, a.a.createElement(ae, {
                    onChange: y
                }))) : a.a.createElement(u.c, null)
            }
        }
    }
]);
//# sourceMappingURL=1187.3144efd21dbaef382a9c.js.map