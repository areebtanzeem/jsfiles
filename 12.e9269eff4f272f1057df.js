(window.webpackJsonp = window.webpackJsonp || []).push([
    [12], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "e", (function() {
                return S
            })), n.d(t, "d", (function() {
                return _.a
            })), n.d(t, "b", (function() {
                return N.a
            }));
            var r = n(0),
                o = n.n(r),
                a = n(214),
                c = n(21),
                i = n.n(c),
                l = n(45),
                u = n(139),
                s = n(1692),
                f = n(1699),
                m = n(142);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var p = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        c = e.direction,
                        b = e.message,
                        p = e.children,
                        y = Object(u.a)().t,
                        v = Object(f.c)(),
                        g = d(Object(r.useState)(!1), 2),
                        h = g[0],
                        O = g[1],
                        E = Object(r.useRef)(null),
                        w = Object(r.useRef)(!1),
                        j = function() {
                            w.current = !1, setTimeout((function() {
                                w.current || O(!1)
                            }), 100)
                        },
                        S = l.isMobile ? {
                            onClick: function() {
                                O((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                w.current = !0, O(!0)
                            },
                            onMouseLeave: j
                        };
                    return Object(m.e)(E, j), n ? o.a.createElement("div", Object.assign({
                        ref: E,
                        className: i()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, S), p, h && o.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(c)
                    }, "freeplan" === t ? o.a.createElement(o.a.Fragment, null, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [o.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), o.a.createElement(a.b, {
                        onClick: v
                    }, y("tooltip.fr02"))) : b && o.a.createElement("p", {
                        className: "msg"
                    }, b))) : o.a.createElement(o.a.Fragment, null, p)
                },
                y = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                v = function(e) {
                    var t = e.children,
                        n = e.className;
                    return o.a.createElement("div", {
                        className: n
                    }, t)
                },
                g = function(e) {
                    var t = e.children,
                        n = e.open,
                        a = e.desc,
                        c = e.close,
                        i = e.Tag,
                        l = void 0 === i ? v : i,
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
                        w = y(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        j = Object(u.a)().t,
                        S = r.Fragment === l ? {} : {
                            className: f
                        },
                        _ = Object(r.useRef)(null),
                        N = Object(r.useRef)(null),
                        C = Object(r.useCallback)((function(e) {
                            _.current && _.current.contains(e.target) || N.current && N.current.contains(e.target) || c()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", C),
                            function() {
                                document.body.removeEventListener("click", C)
                            }
                    }), []), o.a.createElement(l, Object.assign({}, S), o.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, w, {
                        ref: _
                    }), h), t, d && o.a.createElement("div", {
                        className: "ly_tooltip",
                        style: E,
                        ref: N
                    }, o.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, a), o.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: w.onClose
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, j("common.closetooltip.label.btn")))))
                };

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function O(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function E(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != h(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function w(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function S() {
                var e = w(Object(r.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? O(Object(n), !0).forEach((function(t) {
                            E(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : O(Object(n)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        }))
                    }
                    return e
                }({
                    shouldShow: t
                }, {
                    onClose: function(e) {
                        e.preventDefault(), n(!1)
                    },
                    open: function() {
                        n(!0)
                    },
                    close: function() {
                        n(!1)
                    },
                    onClick: function(e) {
                        e.preventDefault(), n((function(e) {
                            return !e
                        }))
                    }
                })
            }
            var _ = n(1701),
                N = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                o = n.n(r),
                a = n(21),
                c = n.n(a),
                i = n(12),
                l = n.n(i),
                u = n(139),
                s = n(142),
                f = n(37);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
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
                var t = e.children,
                    n = e.direction,
                    a = e.useCloseButton,
                    i = void 0 !== a && a,
                    l = e.className,
                    d = void 0 === l ? "" : l,
                    b = e.isDisabled,
                    p = void 0 !== b && b,
                    y = e.initialOpened,
                    v = void 0 !== y && y,
                    g = e.onToggle,
                    h = void 0 === g ? function() {} : g,
                    O = Object(u.a)().t,
                    E = m(Object(r.useState)(v), 2),
                    w = E[0],
                    j = E[1],
                    S = Object(r.useRef)(),
                    _ = Object(s.d)((function(e) {
                        var t = e.target;
                        S.current.contains(t) || j(!1)
                    }));
                return Object(r.useEffect)((function() {
                    h(w)
                }), [w]), o.a.createElement("div", {
                    className: "tooltip_cover"
                }, o.a.createElement("a", {
                    href: "#",
                    className: c()("ico_help", {
                        on: w
                    }, d),
                    onClick: Object(f.a)((function(e) {
                        e.stopPropagation(), !p && j((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: S
                }, o.a.createElement("i", {
                    className: "blind"
                }, O("common.help"))), w && o.a.createElement("div", {
                    className: c()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: _,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, i && o.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return j(!1)
                    }
                }, o.a.createElement("i", {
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
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                o = n(7),
                a = n.n(o);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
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

            function u(e, t, n) {
                var r = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(o) {
                    var a = c(o, 2),
                        i = a[0],
                        s = a[1];
                    n(e[i], s) || (r = null != r ? r : {}, "object" === l(e[i]) && "object" === l(s) ? r[i] = u(e[i], t[i], n) : r[i] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.a.isEqual,
                    n = Object(r.useState)(e),
                    o = f(n, 2),
                    c = o[0],
                    i = o[1],
                    l = Object(r.useState)(d),
                    m = f(l, 2),
                    b = m[0],
                    p = m[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== s(e) || "object" !== s(c) ? e === c ? void p(d) : void p({
                            added: e,
                            removed: c
                        }) : void p({
                            added: u(c, e, t),
                            removed: u(e, c, t)
                        });
                        i(e)
                    }
                }), [e]);
                var y = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), p(d)
                };
                return [b, y, c]
            }
        },
        1709: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return o
            })), n.d(t, "g", (function() {
                return a
            })), n.d(t, "c", (function() {
                return c
            })), n.d(t, "b", (function() {
                return l
            })), n.d(t, "d", (function() {
                return u
            })), n.d(t, "f", (function() {
                return s
            })), n.d(t, "e", (function() {
                return f
            }));
            var r = n(140),
                o = ["byte", "KB", "MB", "GB", "TB"];

            function a(e, t) {
                var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var a = o.findIndex((function(e) {
                        return e === n
                    })),
                    c = o.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, c - a)).toFixed(r)
            }

            function c(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : l(i(t, e), n)
            }

            function i(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(n)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(n)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(n)).concat(t, "MB") : "".concat((e / 1024).toFixed(n)).concat(t, "KB")
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    n = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var o = Object.assign({}, n ? {
                    zone: n
                } : {});
                return r.DateTime.fromMillis(e, o).toFormat(t)
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? r.DateTime.fromISO(e).toFormat(t) : ""
            }

            function f(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1732: function(e, t, n) {
            "use strict";

            function r(e) {
                return new Promise((function(t, n) {
                    var r = new FileReader;
                    r.onload = function(r) {
                        var o = r.target;
                        if (!o) return n();
                        var a = o.result,
                            c = new Image;
                        c.onload = function(r) {
                            var o = r.currentTarget;
                            if (!o) return n();
                            var c = o.width,
                                i = o.height;
                            t({
                                localUrl: a,
                                width: c,
                                height: i,
                                name: e.name,
                                byte: e.size,
                                type: e.type
                            })
                        }, c.src = a
                    }, r.readAsDataURL(e)
                }))
            }

            function o(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "file",
                    n = new FormData;
                return n.append(t, e), n
            }
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return o
            }))
        },
        1960: function(e, t, n) {
            "use strict";
            n.d(t, "j", (function() {
                return l
            })), n.d(t, "c", (function() {
                return u
            })), n.d(t, "b", (function() {
                return s
            })), n.d(t, "d", (function() {
                return f
            })), n.d(t, "e", (function() {
                return m
            })), n.d(t, "f", (function() {
                return d
            })), n.d(t, "g", (function() {
                return b
            })), n.d(t, "h", (function() {
                return _
            })), n.d(t, "a", (function() {
                return N
            })), n.d(t, "i", (function() {
                return C
            })), n.d(t, "k", (function() {
                return x
            }));
            var r = n(10),
                o = n(31),
                a = n(44),
                c = n(15),
                i = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(o, a) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function i(e) {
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
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                l = function() {
                    var e = Object(o.h)(),
                        t = Object(c.e)().data.gsaasProducts.products.some((function(e) {
                            return !e.isFree
                        }));
                    return {
                        open: function() {
                            t ? Object(a.c)({
                                type: "alert",
                                title: r.a.t("org.alert.max.paid.tit"),
                                description: r.a.t("org.alert.max.paid.desc"),
                                onConfirm: a.c.close
                            }) : Object(a.c)({
                                type: "alert",
                                title: r.a.t("org.alert.max.free.tit"),
                                description: r.a.t("org.alert.max.free.desc"),
                                confirmLabel: r.a.t("common.btn.checkplan"),
                                onConfirm: function() {
                                    a.c.close(), e.push("/billing/apply-product")
                                },
                                onClose: a.c.close
                            })
                        }
                    }
                },
                u = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("common.download.ongoing.error"),
                        onConfirm: a.c.close
                    })
                },
                s = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("common.download.fail.error.tit"),
                        description: r.a.t("common.download.fail.error.desc"),
                        onConfirm: a.c.close
                    })
                },
                f = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("common.download.exceeded.attempts.error.tit"),
                        description: r.a.t("common.download.attempts.exceeded.error.desc"),
                        onConfirm: a.c.close
                    })
                },
                m = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("mmbr.org.download.alert.max.select.tit"),
                        description: r.a.t("mmbr.org.download.alert.max.select.desc"),
                        onConfirm: a.c.close
                    })
                },
                d = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("mmbr.org.download.exceeded.mmbrs.error.tit"),
                        description: r.a.t("mmbr.org.download.exceeded.mmbrs.error.desc"),
                        onConfirm: a.c.close
                    })
                },
                b = function() {
                    return i(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(a.c)((function(e) {
                                        return {
                                            type: "confirm",
                                            title: r.a.t("mmbr.org.download.inready"),
                                            onConfirm: e
                                        }
                                    })));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function y(e) {
                return function(e) {
                    if (Array.isArray(e)) return v(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function g(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function h(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? g(Object(n), !0).forEach((function(t) {
                        O(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != p(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != p(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == p(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function E(e) {
                return e.subOrgUnits
            }

            function w(e, t) {
                return e.id === t.id
            }

            function j(e, t) {
                e.subOrgUnits = t
            }

            function S(e, t) {
                var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                if (!e || 0 === e.length) return !1;
                var r = !!e.find((function(e) {
                    return w(e, t)
                }));
                return !n || r ? r : e.some((function(e) {
                    return S(E(e), t, !0)
                }))
            }

            function _(e, t) {
                return e ? e.filter((function(e) {
                    return !S(t, e)
                })).map((function(e) {
                    var n = E(e);
                    if (!n || 0 === n.length) return e;
                    var r = h({}, e);
                    return j(r, _(n, t)), r
                })) : null
            }

            function N(e, t, n) {
                if (!e || 0 === e.length) return !1;
                if (S(e, t)) {
                    var r = e.findIndex((function(e) {
                            return w(e, t)
                        })),
                        o = h({}, e[r]),
                        a = E(o) || [];
                    return j(o, [].concat(y(n), y(a))), e[r] = o, !0
                }
                return e.some((function(e) {
                    return N(E(e), t, n)
                }))
            }

            function C(e) {
                return e.filter((function(t) {
                    return !e.some((function(e) {
                        return S(E(e), t)
                    }))
                }))
            }
            var x = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "dummy",
                    n = "".concat(t, "=").concat(Date.now());
                return e.includes("?") ? "".concat(e, "&").concat(n) : "".concat(e, "?").concat(n)
            }
        },
        2015: function(e, t, n) {
            "use strict";
            n.d(t, "d", (function() {
                return l
            })), n.d(t, "a", (function() {
                return u
            })), n.d(t, "b", (function() {
                return s
            })), n.d(t, "c", (function() {
                return f
            }));
            var r = n(10),
                o = n(31),
                a = n(44),
                c = n(15),
                i = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(o, a) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function i(e) {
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
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                l = function() {
                    var e = Object(o.h)(),
                        t = Object(c.e)().data.gsaasProducts.products.some((function(e) {
                            return !e.isFree
                        }));
                    return {
                        open: function(n) {
                            t ? Object(a.c)({
                                type: "alert",
                                title: r.a.t("grp.alert.max.paid.tit"),
                                description: r.a.t("grp.alert.max.paid.desc"),
                                onConfirm: a.c.close
                            }) : Object(a.c)({
                                type: "alert",
                                title: r.a.t("grp.alert.max.free.tit"),
                                description: r.a.t("grp.alert.max.free.desc"),
                                confirmLabel: r.a.t("common.btn.checkplan"),
                                onConfirm: function() {
                                    null == n || n(), a.c.close(), e.push("/billing/apply-product")
                                },
                                onClose: a.c.close
                            })
                        }
                    }
                },
                u = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("mmbr.group.download.alert.max.select.tit"),
                        description: r.a.t("mmbr.group.download.alert.max.select.desc"),
                        onConfirm: a.c.close
                    })
                },
                s = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("mmbr.group.download.exceeded.mmbrs.error.tit"),
                        description: r.a.t("mmbr.group.download.exceeded.mmbrs.error.desc"),
                        onConfirm: a.c.close
                    })
                },
                f = function() {
                    return i(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(a.c)((function(e) {
                                        return {
                                            type: "confirm",
                                            title: r.a.t("mmbr.group.download.inready"),
                                            onConfirm: e
                                        }
                                    })));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }
        },
        2060: function(e, t, n) {
            "use strict";

            function r(e) {
                return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function o(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function a(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, c(r.key), r)
                }
            }

            function c(e) {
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
                return (i = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function l(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = s(e);
                    if (t) {
                        var o = s(this).constructor;
                        n = Reflect.construct(r, arguments, o)
                    } else n = r.apply(this, arguments);
                    return u(this, n)
                }
            }

            function u(e, t) {
                if (t && ("object" == r(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function s(e) {
                return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var f = function(e) {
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
                    }), t && i(e, t)
                }(u, e);
                var t, n, r, c = l(u);

                function u() {
                    return o(this, u), c.apply(this, arguments)
                }
                return t = u, (n = [{
                    key: "getHistoryMode",
                    value: function(e) {
                        return this.get("/admingw/v1/team/".concat(e, "/historymode"))
                    }
                }, {
                    key: "getGroupMessageInfo",
                    value: function(e) {
                        return this.get("/admingw/v1/group/".concat(e, "/historymode")).then((function(e) {
                            var t = e.data;
                            return {
                                useMessageHistory: !!(null == t ? void 0 : t.historyMode)
                            }
                        })).catch((function(e) {
                            return console.log(e), {
                                useMessageHistory: !1
                            }
                        }))
                    }
                }, {
                    key: "getMessageConfig",
                    value: function(e) {
                        return this.get("/admingw/v1/domain/".concat(e, "/policy"))
                    }
                }, {
                    key: "setMessageConfig",
                    value: function(e, t) {
                        return this.post("/admingw/v1/domain/".concat(e, "/policy"), t)
                    }
                }]) && a(t.prototype, n), r && a(t, r), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), u
            }(n(42).a);
            f.servicePath = "/message";
            var m = new f;
            t.a = m
        },
        2186: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return m
            })), n.d(t, "a", (function() {
                return s
            })), n.d(t, "e", (function() {
                return f
            })), n.d(t, "c", (function() {
                return d
            })), n.d(t, "d", (function() {
                return h
            }));
            var r = n(0),
                o = n.n(r),
                a = n(139),
                c = n(1692),
                i = n(15),
                l = n(214),
                u = n(144),
                s = function(e) {
                    var t = e.label,
                        n = e.checked,
                        r = void 0 !== n && n,
                        a = e.disabled,
                        c = void 0 !== a && a,
                        i = e.onChange,
                        l = Object(u.b)();
                    return o.a.createElement("div", {
                        className: "lwds_checkbox_cover indented"
                    }, o.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_checkbox",
                        id: l,
                        checked: r,
                        disabled: c,
                        onChange: i
                    }), o.a.createElement("label", {
                        htmlFor: l
                    }, t))
                },
                f = function(e) {
                    var t = e.label,
                        n = e.checked,
                        r = void 0 !== n && n,
                        a = e.disabled,
                        c = void 0 !== a && a,
                        i = e.bubbleTipMessage,
                        s = e.onChange,
                        f = Object(u.b)();
                    return o.a.createElement("div", {
                        className: "lwds_checkbox_cover"
                    }, o.a.createElement("input", {
                        type: "radio",
                        className: "lwds_radio",
                        id: f,
                        checked: r,
                        disabled: c,
                        onChange: s
                    }), o.a.createElement("label", {
                        htmlFor: f
                    }, t), i && o.a.createElement(l.c, null, o.a.createElement("p", {
                        className: "msg"
                    }, i)))
                },
                m = function(e) {
                    var t = e.data,
                        n = e.updateData,
                        r = Object(a.a)().t,
                        l = Object(i.e)().data.services;
                    return o.a.createElement(o.a.Fragment, null, o.a.createElement(f, {
                        label: r("mmbr.org.download.data.info"),
                        bubbleTipMessage: o.a.createElement(c.a, {
                            i18nKey: "mmbr.org.download.data.info.tooltip"
                        }),
                        checked: "ORG_UNIT" === t.dataType,
                        onChange: function() {
                            return n({
                                dataType: "ORG_UNIT"
                            })
                        }
                    }), l.has("message") && o.a.createElement(s, {
                        label: r("mmbr.download.data.storage.used"),
                        checked: t.withUsage,
                        disabled: "ORG_UNIT_MEMBER" === t.dataType,
                        onChange: function(e) {
                            return n({
                                withUsage: e.target.checked
                            })
                        }
                    }), o.a.createElement(f, {
                        label: r("mmbr.org.download.data.mmbr"),
                        bubbleTipMessage: r("mmbr.org.download.data.mmbr.tooltip"),
                        checked: "ORG_UNIT_MEMBER" === t.dataType,
                        onChange: function() {
                            return n({
                                dataType: "ORG_UNIT_MEMBER",
                                withUsage: !1
                            })
                        }
                    }))
                },
                d = function(e) {
                    var t = e.data,
                        n = e.updateData;
                    return o.a.createElement(o.a.Fragment, null, o.a.createElement("span", {
                        className: "radio_cover"
                    }, o.a.createElement("input", {
                        type: "radio",
                        id: "ly_file_type_csv",
                        name: "ly_file_type",
                        className: "lw_radio",
                        value: "CSV",
                        checked: "CSV" === t.fileType,
                        onChange: function() {
                            return n({
                                fileType: "CSV"
                            })
                        }
                    }), o.a.createElement("label", {
                        htmlFor: "ly_file_type_csv"
                    }, o.a.createElement("span", {
                        className: "ico_gul_20"
                    }), "CSV")), o.a.createElement("span", {
                        className: "radio_cover"
                    }, o.a.createElement("input", {
                        type: "radio",
                        id: "ly_file_type_xlsx",
                        name: "ly_file_type",
                        className: "lw_radio",
                        value: "EXCEL",
                        checked: "EXCEL" === t.fileType,
                        onChange: function() {
                            return n({
                                fileType: "EXCEL"
                            })
                        }
                    }), o.a.createElement("label", {
                        htmlFor: "ly_file_type_xlsx"
                    }, o.a.createElement("span", {
                        className: "ico_xls_20"
                    }), "XLSX")))
                },
                b = n(1703),
                p = n(1960),
                y = n(1698),
                v = n(2253),
                g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(o, a) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function i(e) {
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
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                h = function(e) {
                    var t = e.data,
                        n = e.updateData,
                        r = Object(a.a)().t,
                        i = Object(b.f)((function(e) {
                            return o.a.createElement(o.a.Fragment, null, o.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    return g(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!e.hasSelected) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return t.next = 3, Object(y.a)();
                                                case 3:
                                                    i.close();
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, r("common.cancel")), o.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    var t = e.selectedItems.map((function(e) {
                                        return {
                                            id: e.id,
                                            name: e.name
                                        }
                                    }));
                                    t.length > v.a ? Object(p.e)() : (n({
                                        orgUnits: t
                                    }), i.close())
                                }
                            }, r("common.confirm")))
                        }), {
                            title: r("mmbr.selectorg.lyrtit"),
                            multiple: !0,
                            propagateSelection: !0,
                            root: !1,
                            defaultSelectedItems: t.orgUnits.map((function(e) {
                                return [e.id, e]
                            }))
                        });
                    return o.a.createElement(o.a.Fragment, null, o.a.createElement("div", {
                        className: "range_option_cover"
                    }, o.a.createElement("span", {
                        className: "radio_cover"
                    }, o.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "check_group",
                        id: "check_group_01",
                        checked: t.allOrgUnits,
                        onChange: function() {
                            return n({
                                allOrgUnits: !0
                            })
                        }
                    }), o.a.createElement("label", {
                        htmlFor: "check_group_01"
                    }, r("mmbr.org.download.all.org"))), o.a.createElement("span", {
                        className: "radio_cover"
                    }, o.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "check_group",
                        id: "check_group_02",
                        checked: !t.allOrgUnits,
                        onChange: function() {
                            n({
                                allOrgUnits: !1
                            }), 0 === t.orgUnits.length && i.open()
                        }
                    }), o.a.createElement("label", {
                        htmlFor: "check_group_02"
                    }, r("mmbr.group.download.selectedorgs"))), o.a.createElement(l.d, {
                        label: r("mmbr.org.download.select.org.lbl"),
                        size: "small",
                        disabled: t.allOrgUnits,
                        onClick: function() {
                            return i.open()
                        }
                    })), !t.allOrgUnits && o.a.createElement("div", {
                        className: "bubble_box"
                    }, o.a.createElement("ul", {
                        className: "selected_list"
                    }, t.orgUnits.map((function(e) {
                        return o.a.createElement("li", {
                            key: e.id
                        }, o.a.createElement(l.b, {
                            className: "item groups"
                        }, e.name), o.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                var r = t.orgUnits.filter((function(t) {
                                    return t.id !== e.id
                                }));
                                n({
                                    orgUnits: r
                                })
                            }
                        }, r("common.delete")))
                    }))), o.a.createElement("div", {
                        className: "count"
                    }, o.a.createElement("span", null, o.a.createElement(c.a, {
                        i18nKey: "mmbr.org.download.selceted.org",
                        values: {
                            n: t.orgUnits.length
                        },
                        components: [o.a.createElement("strong", {
                            key: "0"
                        })]
                    })))))
                }
        },
        2253: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            }));
            var r = 1e3
        },
        2254: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return o
            }));
            var r = n(6);

            function o(e) {
                return "".concat(r.e ? "govnaverworks" : "lineworks", "://").concat(e)
            }
        },
        2255: function(e, t, n) {
            "use strict";
            var r = n(0),
                o = n.n(r),
                a = n(1692);
            t.a = function() {
                return o.a.createElement("span", {
                    className: "ico_exception"
                }, o.a.createElement(a.a, {
                    i18nKey: "grp.function.exception.set.lbl"
                }))
            }
        },
        2256: function(e, t, n) {
            "use strict";
            var r = n(0),
                o = n.n(r),
                a = n(21),
                c = n.n(a),
                i = n(1692),
                l = n(215),
                u = n(44),
                s = n(6),
                f = n(109),
                m = n(1697);

            function d(e) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function b(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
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
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var v = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(o, a) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function i(e) {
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
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                g = function(e) {
                    var t = e.onClick,
                        n = e.disabled;
                    return o.a.createElement("button", {
                        type: "button",
                        className: c()("btn_remove", {
                            disabled: n
                        }),
                        onClick: t,
                        disabled: n
                    }, o.a.createElement(i.a, {
                        i18nKey: "common.delete"
                    }))
                };

            function h(e) {
                return !e.isCollaboSpace
            }
            var O = Object(f.b)((function(e) {
                var t = e.note,
                    n = e.calendar,
                    a = e.folder,
                    c = e.onClickDelete,
                    d = e.onClickClose,
                    y = p(Object(r.useMemo)((function() {
                        return [t, n, a]
                    }), []), 3),
                    O = y[0],
                    E = y[1],
                    w = y[2],
                    j = p(Object(r.useState)({
                        NOTE: !1,
                        FOLDER: !1,
                        CALENDAR: !1
                    }), 2),
                    S = j[0],
                    _ = j[1],
                    N = function(e) {
                        return v(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, c(e);
                                    case 2:
                                        _((function(t) {
                                            return Object.assign(Object.assign({}, t), b({}, e, !0))
                                        }));
                                    case 3:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                return o.a.createElement(f.a, null, o.a.createElement(l.a, {
                    className: "ly_common ly_page ly_delete_data"
                }, o.a.createElement("h3", {
                    className: "tit"
                }, o.a.createElement(i.a, {
                    i18nKey: "common.deldata.btn"
                })), o.a.createElement("div", {
                    className: "scroller"
                }, o.a.createElement("p", {
                    className: "desc"
                }, o.a.createElement(i.a, {
                    i18nKey: "grp.alert.deldata.desc1"
                })), o.a.createElement("div", {
                    className: "data_manage_box"
                }, o.a.createElement("div", {
                    className: "item"
                }, o.a.createElement("span", {
                    className: "title"
                }, o.a.createElement(i.a, {
                    i18nKey: "common.service.note"
                }), " ", o.a.createElement("em", {
                    className: "size"
                }, "(", O.usage, "GB)")), o.a.createElement(g, {
                    onClick: function() {
                        return v(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(u.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: o.a.createElement(i.a, {
                                                    i18nKey: "grp.alert.delnote.title"
                                                }),
                                                checks: o.a.createElement(i.a, {
                                                    i18nKey: "grp.alert.delnote.desc"
                                                }),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, N("NOTE");
                                    case 4:
                                        Object(m.a)(o.a.createElement(i.a, {
                                            i18nKey: "common.toast.deldata"
                                        }));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: !O.deletable && h(O) || S.NOTE
                })), o.a.createElement("div", {
                    className: "item"
                }, o.a.createElement("span", {
                    className: "title"
                }, o.a.createElement(i.a, {
                    i18nKey: "org.orginfo.opn.cal"
                }), " ", o.a.createElement("em", {
                    className: "size"
                }, "(", E.usage, "GB)")), o.a.createElement(g, {
                    onClick: function() {
                        return v(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(u.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: o.a.createElement(i.a, {
                                                    i18nKey: "grp.alert.delcal.title"
                                                }),
                                                checks: o.a.createElement(i.a, {
                                                    i18nKey: "grp.alert.delcal.desc"
                                                }),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, N("CALENDAR");
                                    case 4:
                                        Object(m.a)(o.a.createElement(i.a, {
                                            i18nKey: "common.toast.deldata"
                                        }));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: !E.deletable && h(E) || S.CALENDAR
                })), s.c && o.a.createElement("div", {
                    className: "item"
                }, o.a.createElement("span", {
                    className: "title"
                }, o.a.createElement(i.a, {
                    i18nKey: "org.orginfo.opn.drive"
                }), " ", o.a.createElement("em", {
                    className: "size"
                }, "(", w.usage, "GB)")), o.a.createElement(g, {
                    onClick: function() {
                        return v(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(u.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: o.a.createElement(i.a, {
                                                    i18nKey: "grp.alert.delfolder.title"
                                                }),
                                                checks: o.a.createElement(i.a, {
                                                    i18nKey: "grp.alert.delfolder.desc"
                                                }),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, N("FOLDER");
                                    case 4:
                                        Object(m.a)(o.a.createElement(i.a, {
                                            i18nKey: "common.toast.deldata"
                                        }));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: !w.deletable && h(w) || S.FOLDER
                })))), o.a.createElement("p", {
                    className: "note"
                }, o.a.createElement(i.a, {
                    i18nKey: "grp.alert.deldata.desc2"
                })), o.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: d
                }, o.a.createElement(i.a, {
                    i18nKey: "common.close"
                }))))
            }));
            t.a = O
        },
        2257: function(e, t, n) {
            "use strict";
            var r = n(0),
                o = n.n(r),
                a = n(214),
                c = n(21),
                i = n.n(c),
                l = n(139),
                u = n(107),
                s = n(142);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = a.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.isUse,
                    n = void 0 !== t && t,
                    c = Object(l.a)().t,
                    m = f(Object(r.useState)(!1), 2),
                    d = m[0],
                    b = m[1],
                    p = Object(s.d)((function() {
                        return b(!1)
                    }));
                return o.a.createElement("div", {
                    className: "help_box"
                }, o.a.createElement(a.b, {
                    className: i()("ico_exception", {
                        on: d
                    }),
                    onClick: function() {
                        return b(!0)
                    }
                }, o.a.createElement("span", {
                    className: "blind"
                }, c("grp.function.exception.set.lbl"))), n && o.a.createElement("span", {
                    className: "except_option"
                }, c("grp.function.exception.set.lbl")), d && o.a.createElement("div", {
                    className: "ly_tooltip",
                    ref: p
                }, o.a.createElement("p", {
                    className: "msg"
                }, c("grp.function.exception.tooltip")), o.a.createElement(u.b, {
                    target: "_blank",
                    to: "/service/message/general"
                }, c("grp.functionoff.exception.alert.desc2")), o.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return b(!1)
                    }
                }, o.a.createElement("i", {
                    className: "blind"
                }, c("common.tooltip.close")))))
            }
        },
        2258: function(e, t, n) {
            "use strict";
            var r = n(6),
                o = n(15);

            function a(e) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != a(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != a(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == a(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return l(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var u = {
                excludeMail: !1
            };
            t.a = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u,
                    t = e.excludeMail,
                    n = Object(o.e)().data.services,
                    a = ["message", "note", "calendar", "task", "folder"].concat(i(t ? [] : ["mail"])),
                    l = function(e) {
                        return "mail" === e ? n.has("mail") : "folder" === e ? n.has("message") && r.c : n.has("message")
                    },
                    s = Object.assign.apply(Object, [{}].concat(i(a.map((function(e) {
                        return c({}, "".concat(e, "Use"), l(e))
                    })))));
                return s
            }
        }
    }
]);
//# sourceMappingURL=12.e9269eff4f272f1057df.js.map