(window.webpackJsonp = window.webpackJsonp || []).push([
    [1218], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return E
            })), n.d(t, "e", (function() {
                return k
            })), n.d(t, "d", (function() {
                return A.a
            })), n.d(t, "b", (function() {
                return S.a
            }));
            var a = n(0),
                r = n.n(a),
                o = n(214),
                l = n(21),
                i = n.n(l),
                c = n(45),
                s = n(139),
                u = n(1692),
                m = n(1699),
                f = n(142);

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var p = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        l = e.direction,
                        d = e.message,
                        p = e.children,
                        v = Object(s.a)().t,
                        y = Object(m.c)(),
                        E = b(Object(a.useState)(!1), 2),
                        h = E[0],
                        g = E[1],
                        O = Object(a.useRef)(null),
                        _ = Object(a.useRef)(!1),
                        w = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || g(!1)
                            }), 100)
                        },
                        k = c.isMobile ? {
                            onClick: function() {
                                g((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, g(!0)
                            },
                            onMouseLeave: w
                        };
                    return Object(f.e)(O, w), n ? r.a.createElement("div", Object.assign({
                        ref: O,
                        className: i()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, k), p, h && r.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(l)
                    }, "freeplan" === t ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(u.a, {
                        i18nKey: "tooltip.fr01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), r.a.createElement(o.b, {
                        onClick: y
                    }, v("tooltip.fr02"))) : d && r.a.createElement("p", {
                        className: "msg"
                    }, d))) : r.a.createElement(r.a.Fragment, null, p)
                },
                v = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) t.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (n[a[r]] = e[a[r]])
                    }
                    return n
                },
                y = function(e) {
                    var t = e.children,
                        n = e.className;
                    return r.a.createElement("div", {
                        className: n
                    }, t)
                },
                E = function(e) {
                    var t = e.children,
                        n = e.open,
                        o = e.desc,
                        l = e.close,
                        i = e.Tag,
                        c = void 0 === i ? y : i,
                        u = e.className,
                        m = void 0 === u ? "help_box" : u,
                        f = e.shouldShow,
                        b = void 0 !== f && f,
                        d = e.iconClassName,
                        p = void 0 === d ? "ico_help" : d,
                        E = e.iconDesc,
                        h = void 0 === E ? "help" : E,
                        g = e.style,
                        O = void 0 === g ? {} : g,
                        _ = v(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        w = Object(s.a)().t,
                        k = a.Fragment === c ? {} : {
                            className: m
                        },
                        A = Object(a.useRef)(null),
                        S = Object(a.useRef)(null),
                        x = Object(a.useCallback)((function(e) {
                            A.current && A.current.contains(e.target) || S.current && S.current.contains(e.target) || l()
                        }), []);
                    return Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", x),
                            function() {
                                document.body.removeEventListener("click", x)
                            }
                    }), []), r.a.createElement(c, Object.assign({}, k), r.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, _, {
                        ref: A
                    }), h), t, b && r.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: S
                    }, r.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, o), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w("common.closetooltip.label.btn")))))
                };

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != h(a)) return a;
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

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function k() {
                var e = _(Object(a.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? g(Object(n), !0).forEach((function(t) {
                            O(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {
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
            var A = n(1701),
                S = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var a = n(0),
                r = n.n(a),
                o = n(21),
                l = n.n(o),
                i = n(12),
                c = n.n(i),
                s = n(139),
                u = n(142),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function d(e) {
                var t = e.children,
                    n = e.direction,
                    o = e.useCloseButton,
                    i = void 0 !== o && o,
                    c = e.className,
                    b = void 0 === c ? "" : c,
                    d = e.isDisabled,
                    p = void 0 !== d && d,
                    v = e.initialOpened,
                    y = void 0 !== v && v,
                    E = e.onToggle,
                    h = void 0 === E ? function() {} : E,
                    g = Object(s.a)().t,
                    O = f(Object(a.useState)(y), 2),
                    _ = O[0],
                    w = O[1],
                    k = Object(a.useRef)(),
                    A = Object(u.d)((function(e) {
                        var t = e.target;
                        k.current.contains(t) || w(!1)
                    }));
                return Object(a.useEffect)((function() {
                    h(_)
                }), [_]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: l()("ico_help", {
                        on: _
                    }, b),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !p && w((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: k
                }, r.a.createElement("i", {
                    className: "blind"
                }, g("common.help"))), _ && r.a.createElement("div", {
                    className: l()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: A,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, i && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return w(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, g("common.closetooltip.label.btn")))))
            }
            d.propTypes = {
                children: c.a.node.isRequired,
                direction: c.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: c.a.bool,
                className: c.a.any,
                isDisabled: c.a.bool,
                initialOpened: c.a.bool,
                onToggle: c.a.func
            }
        },
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var a = n(0),
                r = n(7),
                o = n.n(r);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, n) {
                var a = null;
                return "object" !== c(t) || null === t || Object.entries(t).forEach((function(r) {
                    var o = l(r, 2),
                        i = o[0],
                        u = o[1];
                    n(e[i], u) || (a = null != a ? a : {}, "object" === c(e[i]) && "object" === c(u) ? a[i] = s(e[i], t[i], n) : a[i] = u)
                })), a
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var b = {
                added: null,
                removed: null
            };
            var d = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(a.useState)(e),
                    r = m(n, 2),
                    l = r[0],
                    i = r[1],
                    c = Object(a.useState)(b),
                    f = m(c, 2),
                    d = f[0],
                    p = f[1];
                Object(a.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== u(e) || "object" !== u(l) ? e === l ? void p(b) : void p({
                            added: e,
                            removed: l
                        }) : void p({
                            added: s(l, e, t),
                            removed: s(e, l, t)
                        });
                        i(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), p(b)
                };
                return [d, v, l]
            }
        },
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var a = n(0),
                r = n(7),
                o = n.n(r),
                l = n(1696),
                i = n(175);

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function u(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? s(Object(n), !0).forEach((function(t) {
                        m(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {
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
                            var a = n.call(e, t || "default");
                            if ("object" != c(a)) return a;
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

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function d(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    c = Object(l.c)(r),
                    s = Object(a.useState)(null),
                    m = f(s, 2),
                    b = m[0],
                    d = m[1],
                    p = Object(a.useState)(null),
                    v = f(p, 2),
                    y = v[0],
                    E = v[1],
                    h = Object(a.useRef)(b),
                    g = Object(a.useRef)(b),
                    O = Object(a.useRef)(e),
                    _ = Object(a.useRef)(n),
                    w = Object(a.useRef)(t);
                Object(a.useLayoutEffect)((function() {
                    r.disableInitialLoad || A()
                }), []), Object(a.useEffect)((function() {
                    g.current = b
                }), [b]);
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
                    A = function(e, t, n) {
                        return e && (O.current = e), t && (w.current = t), n && (_.current = n), r.useLoading && i.a.show(), k(O.current).then((function(e) {
                            var t = w.current(e);
                            return h.current = t, g.current = t, d(t), E(null), t
                        })).catch((function(e) {
                            var t = _.current(e);
                            E(t)
                        })).finally((function() {
                            r.useLoading && i.a.hide()
                        }))
                    },
                    S = function(e, t) {
                        d((function(n) {
                            var a = function e(t, n) {
                                if (!o.a.isPlainObject(t) || !o.a.isPlainObject(n)) return t;
                                var a = u({}, t);
                                for (var r in n) a[r] = Object.prototype.hasOwnProperty.call(t, r) ? e(t[r], n[r]) : n[r];
                                return a
                            }(o.a.isFunction(e) ? e(n) : e, n);
                            return g.current = a, t && N(), a
                        }))
                    },
                    x = function() {
                        d(h.current)
                    },
                    N = function() {
                        h.current = g.current
                    },
                    L = !o.a.isEqual(h.current, g.current),
                    j = function() {
                        return !o.a.isEqual(h.current, g.current)
                    },
                    P = function() {
                        return h.current
                    };
                return {
                    data: b,
                    errorData: y,
                    setData: function(e, t) {
                        var n;
                        return d((function(a) {
                            return n = o.a.isFunction(e) ? e(a) : e, g.current = n, t && N(), n
                        })), n
                    },
                    mergeData: S,
                    reloadData: A,
                    resetData: x,
                    commitData: N,
                    dataChanged: L,
                    isDataChanged: j,
                    getOriginalData: P
                }
            }
        },
        1743: function(e, t, n) {
            "use strict";
            n.d(t, "p", (function() {
                return u
            })), n.d(t, "o", (function() {
                return m
            })), n.d(t, "l", (function() {
                return f
            })), n.d(t, "i", (function() {
                return b
            })), n.d(t, "m", (function() {
                return d
            })), n.d(t, "n", (function() {
                return p
            })), n.d(t, "c", (function() {
                return v
            })), n.d(t, "d", (function() {
                return y
            })), n.d(t, "k", (function() {
                return E
            })), n.d(t, "j", (function() {
                return h
            })), n.d(t, "f", (function() {
                return g
            })), n.d(t, "g", (function() {
                return O
            })), n.d(t, "h", (function() {
                return _
            })), n.d(t, "b", (function() {
                return w
            })), n.d(t, "e", (function() {
                return k
            })), n.d(t, "a", (function() {
                return A
            }));
            var a = n(0),
                r = n.n(a),
                o = n(10),
                l = n(1691),
                i = n(120),
                c = n(6),
                s = n(4),
                u = {
                    contact: o.a.t("common.service.contact"),
                    home: o.a.t("common.service.board"),
                    message: o.a.t("common.service.message"),
                    mail: o.a.t("common.service.mail"),
                    calendar: o.a.t("common.service.calendar"),
                    task: o.a.t("common.service.task"),
                    form: o.a.t("common.service.form"),
                    drive: o.a.t("common.service.drive"),
                    cnote: o.a.t("serviceauth.template.clovanote.lbl"),
                    worksai: o.a.t("common.service.aistudio"),
                    approval: o.a.t("common.service.approval"),
                    reservation: o.a.t("serviceauth.template.reservation.lbl"),
                    mywork: o.a.t("common.service.mywork"),
                    support: o.a.t("serviceauth.template.supporthome.lbl"),
                    whale: o.a.t("serviceauth.template.whale.lbl"),
                    wclass: o.a.t("serviceauth.template.whaleclass.lbl"),
                    teamboard: o.a.t("serviceauth.template.teamboard.lbl"),
                    classroom: o.a.t("serviceauth.template.classroom.lbl")
                },
                m = {
                    MOBILE_APP: o.a.t("serviceauth.template.opn.mobileapp"),
                    PC_APP: o.a.t("serviceauth.template.opn.pcapp"),
                    PC_WEB: o.a.t("serviceauth.template.opn.pcweb"),
                    OS: o.a.t("serviceauth.template.opn.os")
                },
                f = {
                    HOME: {
                        key: "home",
                        name: "home",
                        nameLabel: "serviceauth.template.home.lbl"
                    },
                    MESSAGE: {
                        key: "message",
                        name: "message",
                        nameLabel: "serviceauth.template.message.lbl"
                    },
                    MAIL: {
                        key: "mail",
                        name: "mail",
                        nameLabel: "serviceauth.template.mail.lbl"
                    },
                    CALENDAR: {
                        key: "calendar",
                        name: "calendar",
                        nameLabel: "serviceauth.template.calendar.lbl"
                    },
                    CONTACT: {
                        key: "contact",
                        name: "contact",
                        nameLabel: ""
                    },
                    DRIVE: {
                        key: "drive",
                        name: "drive",
                        nameLabel: "serviceauth.template.drive.lbl"
                    },
                    TASK: {
                        key: "task",
                        name: "task",
                        nameLabel: "serviceauth.template.task.lbl"
                    },
                    FORM: {
                        key: "form",
                        name: "form",
                        nameLabel: "serviceauth.template.form.lbl"
                    }
                },
                b = {
                    CNOTE: {
                        key: "cnote",
                        name: "cnote",
                        nameLabel: "serviceauth.template.clovanote.lbl"
                    },
                    AISTUDIO: {
                        key: "worksai",
                        name: "worksai",
                        nameLabel: "serviceauth.template.worksai.lbl"
                    }
                },
                d = {
                    APPROVAL: {
                        key: "approval",
                        name: "approval",
                        nameLabel: "serviceauth.template.approval.lbl"
                    },
                    RESERVE: {
                        key: "reservation",
                        name: "reservation",
                        nameLabel: "serviceauth.template.reservation.lbl"
                    },
                    MYSPACE: {
                        key: "mywork",
                        name: "mywork",
                        nameLabel: "serviceauth.template.myspace.lbl"
                    },
                    SUPPORTHOME: {
                        key: "support",
                        name: "support",
                        nameLabel: "serviceauth.template.supporthome.lbl"
                    }
                },
                p = {
                    WHALE: {
                        key: "whale",
                        name: "whale",
                        nameLabel: "serviceauth.template.whale.lbl"
                    },
                    WCLASS: {
                        key: "wclass",
                        name: "wclass",
                        nameLabel: "serviceauth.template.whaleclass.lbl"
                    },
                    TEAMBOARD: {
                        key: "teamboard",
                        name: "teamboard",
                        nameLabel: "serviceauth.template.teamboard.lbl"
                    },
                    CLASSROOM: {
                        key: "classroom",
                        name: "classroom",
                        nameLabel: "serviceauth.template.classroom.lbl"
                    }
                },
                v = {
                    MAIL: {
                        key: "MA",
                        serviceKey: f.MAIL.key,
                        name: "mail",
                        nameLabel: "serviceauth.template.mail.lbl"
                    },
                    MESSAGE: {
                        key: "ME",
                        serviceKey: f.MESSAGE.key,
                        name: "message",
                        nameLabel: "serviceauth.template.message.lbl"
                    },
                    HOME: {
                        key: "HO",
                        serviceKey: f.HOME.key,
                        name: "home",
                        nameLabel: "serviceauth.template.home.lbl"
                    },
                    CALENDAR: {
                        key: "CA",
                        serviceKey: f.CALENDAR.key,
                        name: "calendar",
                        nameLabel: "serviceauth.template.calendar.lbl"
                    },
                    DRIVE: {
                        key: "DR",
                        serviceKey: f.DRIVE.key,
                        name: "drive",
                        nameLabel: "common.service.drivefree"
                    },
                    CONTACT: {
                        key: "CO",
                        serviceKey: f.CONTACT.key,
                        name: "contact",
                        nameLabel: "common.service.contact"
                    },
                    TASK: {
                        key: "TA",
                        serviceKey: f.TASK.key,
                        name: "task",
                        nameLabel: "serviceauth.template.task.lbl"
                    },
                    FORM: {
                        key: "FO",
                        serviceKey: f.FORM.key,
                        name: "form",
                        nameLabel: "serviceauth.template.form.lbl"
                    },
                    APPROVAL: {
                        key: "AP",
                        serviceKey: d.APPROVAL.key,
                        name: "approval",
                        nameLabel: "serviceauth.template.approval.lbl"
                    },
                    MYWORK: {
                        key: "MY",
                        serviceKey: d.MYSPACE.key,
                        name: "mywork",
                        nameLabel: "serviceauth.template.myspace.lbl"
                    }
                },
                y = [v.HOME, v.MESSAGE, v.MAIL, v.CALENDAR, v.CONTACT, v.DRIVE, v.TASK, v.FORM, v.APPROVAL, v.MYWORK],
                E = [f.HOME, f.MESSAGE, f.MAIL, f.CALENDAR, f.CONTACT, f.DRIVE, f.TASK, f.FORM],
                h = {
                    CONTACT_WEB: "contact_web",
                    ONE_CONTACT: "one_contact",
                    HOME_WEB: "home_web",
                    ONE_HOME: "one_home",
                    MESSAGE_WEB: "message_web",
                    ONE_MESSAGE: "one_message",
                    ONE_PC: "one_pc",
                    MAIL_WEB: "mail_web",
                    ONE_MAIL: "one_mail",
                    CALENDAR_WEB: "calendar_web",
                    ONE_CALENDAR: "one_calendar",
                    TASK_WEB: "task_web",
                    ONE_TASK: "one_task",
                    FORM_WEB: "form_web",
                    ONE_FORM: "one_form",
                    DRIVE_WEB: "drive_web",
                    ONE_DRIVE: "one_drive",
                    DRIVE_CLIENT: "drive_client",
                    ONE_APP: "one_app",
                    HELP_WEB: "help_web",
                    ONE_NOTICE: "one_notice",
                    ADMIN_WEB: "admin_web",
                    CNOTE_MOBILE: "cnote_mobile",
                    CNOTE_WEB: "cnote_web",
                    ONE_AISTUDIO: "one_worksai",
                    AISTUDIO_WEB: "worksai_web",
                    APPROVAL_WEB: "approval_web",
                    APPROVAL_MOBILE: "approval_mobile",
                    RESERVATION_WEB: "reservation_web",
                    RESERVATION_MOBILE: "reservation_mobile",
                    MYWORK_WEB: "mywork_web",
                    MYWORK_MOBILE: "mywork_mobile",
                    SUPPORT_WEB: "support_web",
                    WHALE_PC: "whale_pc",
                    WHALE_MOBILE: "whale_mobile",
                    WHALE_OS: "whale_os",
                    WCLASS_WEB: "wclass_web",
                    WCLASS_MOBILE: "wclass_mobile",
                    TEAMBOARD_WEB: "teamboard_web",
                    CLASSROOM_WEB: "classroom_web"
                },
                g = {
                    GSUITE: {
                        VALUE: "gsuite",
                        NAME: "G-Suite"
                    },
                    OFFICE: {
                        VALUE: "office365",
                        NAME: "Office 365"
                    },
                    MANUAL: {
                        VALUE: "manual",
                        NAME: "수동 설정",
                        NAMELABEL: "serviceauth.3rdmailsetting.opn.other"
                    }
                },
                O = {
                    SSL: {
                        VALUE: "SSL",
                        NAME: "SSL"
                    },
                    TLS: {
                        VALUE: "TLS",
                        NAME: "TLS"
                    },
                    STARTTLS: {
                        VALUE: "STARTTLS",
                        NAME: "STARTTLS"
                    },
                    NONE: {
                        VALUE: "NONE",
                        NAME: r.a.createElement(l.a, null, (function(e) {
                            return e("mmbr.mmbrinfo.emptp.opn.none")
                        })),
                        NAMELABEL: "mmbr.mmbrinfo.emptp.opn.none"
                    }
                },
                _ = {
                    IMAP: {
                        key: i.a.USE_IMAP,
                        name: "IMAP/SMTP",
                        tooltipLabel: o.a.t("serviceauth.template.3rdmail.imap.tooltip")
                    },
                    POP: {
                        key: i.a.USE_POP3,
                        name: "POP/SMTP",
                        tooltipLabel: o.a.t("serviceauth.template.3rdmail.pop.tooltip")
                    },
                    AUTO_FORWARD: {
                        key: i.a.USE_AUTO_FORWARD_MAIL,
                        name: "자동 전달",
                        tooltipLabel: o.a.t("serviceauth.template.fwd.tooltip"),
                        nameLabel: "serviceauth.template.fwd.lbl"
                    },
                    EXTERNAL_FORWARD: {
                        key: i.a.USE_AUTO_FORWARD_MAIL,
                        name: "외부 전달",
                        nameLabel: "serviceauth.template.3rdfwd.lbl",
                        sub: !0
                    }
                },
                w = {
                    CAL_DEV: {
                        key: i.a.USE_CALDAV_SYNC,
                        name: "CalDAV",
                        tooltipLabel: o.a.t("serviceauth.template.caldav.tooltip", {
                            url: c.e ? "caldav.gov-naverworks.com" : c.g ? "caldav.calendar.navercorp.com" : "caldav.worksmobile.com"
                        })
                    }
                },
                k = {
                    key: i.a.USE_EXTERNAL_IMAP
                },
                A = [s.f.COR_STD, s.f.COR_STD_P, s.f.COR_T, s.f.WORKS_ADVANCED, s.f.WORKS_ADVANCED_TRIAL]
        },
        2628: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return J
            }));
            var a = n(0),
                r = n.n(a),
                o = n(21),
                l = n.n(o),
                i = n(7),
                c = n.n(i),
                s = n(139),
                u = n(1692),
                m = n(143),
                f = n(28),
                b = n(1712),
                d = n(1696),
                p = n(44),
                v = n(1702),
                y = n(6),
                E = n(1708),
                h = n(15),
                g = n(25),
                O = n(1693),
                _ = n(84),
                w = n(216),
                k = n(1697),
                A = n(1700),
                S = n(1698),
                x = n(37),
                N = n(10),
                L = n(1743);

            function j(e, t) {
                switch (e) {
                    case "mail":
                        return t ? N.a.t("filesecurity.mobilemail") : N.a.t("common.service.mail");
                    case "calendar":
                        return N.a.t("common.service.calendarfree");
                    case "task":
                        return "".concat(N.a.t("common.service.task"), " (").concat(N.a.t("common.service.teamgrouptask"), ")");
                    case "drive":
                        return N.a.t("common.service.drivefree");
                    default:
                        return L.p[e]
                }
            }

            function P(e, t) {
                switch (e) {
                    case "home":
                        return "".concat(N.a.t("common.service.home"), "/").concat(N.a.t("common.service.note"));
                    default:
                        return j(e, t)
                }
            }
            var D = n(4),
                C = {
                    appDownload: {
                        type: E.d.EXCLUDE_PAID,
                        products: [D.e.DRIVE, D.e.APPROVAL]
                    },
                    appUpload: {
                        type: E.d.EXCLUDE_PAID,
                        products: [D.e.DRIVE, D.e.APPROVAL]
                    },
                    waterMark: {
                        type: E.d.EXCLUDE_PAID,
                        products: [D.e.DRIVE, D.e.APPROVAL]
                    },
                    fileExtension: {
                        type: E.d.EXCLUDE_PAID,
                        products: [D.e.DRIVE, D.e.APPROVAL, D.e.AISTUDIO]
                    },
                    externalLine: {
                        type: E.d.SOME_FREE
                    },
                    externalLineWorks: {
                        type: E.d.SOME_FREE
                    },
                    useDownloadFileLog: {
                        type: E.d.EXCLUDE_PAID,
                        products: [D.e.DRIVE, D.e.APPROVAL]
                    }
                },
                R = function() {
                    return Object(E.e)({
                        freePlanInfo: C
                    })
                },
                I = n(218),
                M = {
                    mobileApp: {
                        visibleProducts: [D.e.CORE, D.e.WORKS, D.e.APPROVAL, D.e.DRIVE]
                    },
                    fileExtension: {
                        visibleProducts: [D.e.CORE, D.e.WORKS, D.e.APPROVAL, D.e.DRIVE, D.e.AISTUDIO]
                    },
                    externalLine: {
                        visibleProducts: [D.e.CORE, D.e.WORKS]
                    },
                    externalLineWorks: {
                        visibleProducts: [D.e.CORE, D.e.WORKS]
                    },
                    useDownloadFileLog: {
                        visibleProducts: [D.e.CORE, D.e.WORKS, D.e.APPROVAL, D.e.DRIVE]
                    }
                },
                T = function() {
                    return Object(I.c)({
                        visibleInfo: M
                    })
                };

            function F(e) {
                return (F = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function W(e, t, n, a, r, o, l) {
                try {
                    var i = e[o](l),
                        c = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(c) : Promise.resolve(c).then(a, r)
            }

            function U(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function l(e) {
                            W(o, a, r, l, i, "next", e)
                        }

                        function i(e) {
                            W(o, a, r, l, i, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function V(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function B(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? V(Object(n), !0).forEach((function(t) {
                        K(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : V(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function K(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != F(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != F(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == F(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function H(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, i = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (i.push(a.value), i.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return G(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? G(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function G(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Y = g.a === f.h.ja_JP,
                $ = ["home", "message", "approval", "mail", "calendar", "contact", "mywork", "drive", "task", "sales", "form"],
                X = ["home", "note", "message", "mail", "calendar", "drive", "approval", "task", "form", "sales"],
                q = {
                    appDownload: !1,
                    appUpload: !1,
                    waterMark: !1,
                    fileExtension: !1,
                    externalLine: !1,
                    externalLineWorks: !1,
                    enabledInWorkson: !1,
                    useDownloadFileLog: !1
                };

            function J() {
                var e = Object(s.a)().t,
                    t = Object(d.c)(),
                    n = Object(_.b)(),
                    o = Object(h.e)().data,
                    i = o.product,
                    f = o.services,
                    g = o.accessPolicyStatus,
                    N = R().isFreePlan,
                    L = T().isVisible,
                    D = Object(b.a)(["/admin/function-auth/F033/domain", "/admin/security/files", function() {
                        return m.d.getFileDownloadLogShouldSave()
                    }], (function(e) {
                        var t = H(e, 3),
                            n = t[0],
                            a = t[1].data,
                            r = t[2].data,
                            o = i.isLite && "Y" === n.data.authYn,
                            l = function(e) {
                                var t = e.code;
                                switch (t) {
                                    case "mail":
                                        return f.has("mail") || o;
                                    case "drive":
                                        return !y.e && (f.has("drive") || f.has("message"));
                                    case "note":
                                    case "videomeeting":
                                        return !1;
                                    default:
                                        return f.has(t)
                                }
                            },
                            c = function(e) {
                                return function(t, n) {
                                    return e.findIndex((function(e) {
                                        return e === t.code
                                    })) - e.findIndex((function(e) {
                                        return e === n.code
                                    }))
                                }
                            };
                        return B(B({}, a), {}, {
                            blockExtension: B(B({}, a.blockExtension), {}, {
                                services: a.blockExtension.services.sort(c(X)).filter(l).filter((function(e) {
                                    return "mywork" !== e.code
                                }))
                            }),
                            mobileFile: B(B({}, a.mobileFile), {}, {
                                downloadServices: a.mobileFile.downloadServices.sort(c($)).filter(l),
                                enabledToDownload: a.mobileFile.downloadServices.sort(c($)).some((function(e) {
                                    return e.enabled
                                })),
                                enableWaterMark: a.mobileFile.enableWaterMark
                            }),
                            useExternalImap: o,
                            useDownloadFileLog: r.saveFileLog
                        })
                    })),
                    C = D.data,
                    I = D.mergeData,
                    M = D.setData,
                    F = H(Object(v.a)(C), 3),
                    W = F[0],
                    V = F[1],
                    G = F[2],
                    J = Object(a.useMemo)((function() {
                        return !(!W.added && !W.removed)
                    }), [W]),
                    z = Object(a.useCallback)((function() {
                        return M(G)
                    }), [G]),
                    Z = H(Object(w.d)(q), 3),
                    Q = Z[0],
                    ee = Z[1],
                    te = Z[2],
                    ne = H(Object(a.useState)(""), 2),
                    ae = ne[0],
                    re = ne[1],
                    oe = H(Object(a.useState)({}), 2),
                    le = oe[0],
                    ie = oe[1],
                    ce = function(e, t) {
                        return ie((function(n) {
                            return B(B({}, n), {}, K({}, e, t))
                        }))
                    },
                    se = function(e) {
                        return ce(e, void 0)
                    },
                    ue = function() {
                        var e = U(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!J) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(S.a)();
                                    case 3:
                                        z(), ee(q);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    me = function() {
                        var n = U(regeneratorRuntime.mark((function n() {
                            var a, r;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return r = function(e) {
                                            var t = c.a.cloneDeep(e);
                                            delete t.mobileFile.enabledToDownload, delete t.useExternalImap;
                                            var n = t.blockExtension,
                                                a = t.mobileFile;
                                            return n.defaultExtensions = n.defaultExtensions.filter((function(e) {
                                                return e.enabled
                                            })).map((function(e) {
                                                return e.code
                                            })), n.services = n.services.filter((function(e) {
                                                return e.enabled
                                            })).map((function(e) {
                                                return e.code
                                            })), a.downloadServices = a.downloadServices.filter((function(e) {
                                                return e.enabled
                                            })).map((function(e) {
                                                return e.code
                                            })), t
                                        }, n.prev = 1, n.next = 4, t.post("/admin/security/files", r(C));
                                    case 4:
                                        return n.next = 6, m.d.setFileDownloadLogSave(C.useDownloadFileLog);
                                    case 6:
                                        V(), Object(k.a)(e("common.toast.saved")), te(q), n.next = 15;
                                        break;
                                    case 11:
                                        n.prev = 11, n.t0 = n.catch(1), a = n.t0.message, Object(p.c)({
                                            title: e("common.exception.tit"),
                                            description: a,
                                            onConfirm: p.c.close
                                        });
                                    case 15:
                                    case "end":
                                        return n.stop()
                                }
                            }), n, null, [
                                [1, 11]
                            ])
                        })));
                        return function() {
                            return n.apply(this, arguments)
                        }
                    }(),
                    fe = function() {
                        Object(p.c)({
                            title: e("common.alert.confirmsave.tit"),
                            description: e("common.alert.confirmsave.desc.ten"),
                            onConfirm: function() {
                                p.c.close(), me()
                            },
                            onCancel: p.c.close
                        })
                    },
                    be = function(e) {
                        return function(t) {
                            var n = t.currentTarget,
                                a = C.mobileFile.downloadServices.map((function(t) {
                                    return t.code !== e ? t : B(B({}, t), {}, {
                                        enabled: n.checked
                                    })
                                })),
                                r = a.every((function(e) {
                                    return !e.enabled
                                }));
                            I({
                                mobileFile: {
                                    enabledToDownload: !r,
                                    downloadServices: a
                                }
                            })
                        }
                    },
                    de = function(e) {
                        return function(t) {
                            var n = t.currentTarget,
                                a = C.blockExtension.services.map((function(t) {
                                    return t.code !== e ? t : B(B({}, t), {}, {
                                        enabled: n.checked
                                    })
                                }));
                            I({
                                blockExtension: {
                                    services: a
                                }
                            })
                        }
                    },
                    pe = (null == C ? void 0 : C.mobileFile.downloadServices.filter((function(e) {
                        return e.enabled
                    }))) || [],
                    ve = (null == C ? void 0 : C.blockExtension.services.filter((function(e) {
                        return e.enabled
                    }))) || [],
                    ye = ((null == C ? void 0 : C.blockExtension.defaultExtensions.filter((function(e) {
                        return e.enabled
                    }))) || []).map((function(e) {
                        return e.code
                    })).concat(null == C ? void 0 : C.blockExtension.userDefineExtensions),
                    Ee = function() {
                        return r.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            disabled: !J,
                            onClick: ue
                        }, e("common.cancel"))
                    },
                    he = function() {
                        return r.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            disabled: !J,
                            onClick: fe
                        }, e("common.save"))
                    };
                return r.a.createElement(O.c, {
                    breadcrumbs: [{
                        label: e("gnb.security")
                    }]
                }, r.a.createElement(O.b, {
                    className: "security",
                    title: e("filesecurity.pgtit"),
                    guide: "/adm-secfile-qm",
                    task: r.a.createElement(r.a.Fragment, null, r.a.createElement(Ee, null), r.a.createElement(he, null)),
                    onLeave: function() {
                        var e = U(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!J) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(S.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, C && r.a.createElement(r.a.Fragment, null, L("mobileApp") && r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "sub_title"
                }, e("filesecurity.mobileapp.header")), r.a.createElement("div", {
                    className: "lw_table tb_security"
                }, "IN_USE" !== g && r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.appDownload,
                        ui_freeplus: N("appDownload")
                    }),
                    onClick: function() {
                        N("appDownload") || ee((function(e) {
                            return {
                                appDownload: !e.appDownload
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, e("filesecurity.mobileapp.restrictdownload.lbl"), r.a.createElement(A.d, {
                    useCloseButton: !0
                }, r.a.createElement("p", {
                    className: "msg"
                }, r.a.createElement(u.a, {
                    i18nKey: "filesecurity.mobileapp.restrictdownload.tooltip"
                }))), N("appDownload") && r.a.createElement(E.b, null)), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, C.mobileFile.enabledToDownload && 0 !== pe.length ? e("filesecurity.mobileapp.restrictdownload.status.lbl", {
                    N: pe.map((function(e) {
                        return j(e.code, C.useExternalImap)
                    })).join(", ")
                }) : e("filesecurity.mobileapp.restrictupload.opn.notuse")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), ee((function(e) {
                            return {
                                appDownload: !e.appDownload
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "toggle"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "download_limit",
                    checked: C.mobileFile.enabledToDownload,
                    onChange: function(e) {
                        var t = e.currentTarget,
                            n = t.checked,
                            a = C.mobileFile.downloadServices.map((function(e) {
                                return B(B({}, e), {}, {
                                    enabled: t.checked
                                })
                            }));
                        I({
                            mobileFile: {
                                enabledToDownload: n,
                                downloadServices: a
                            }
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "download_limit"
                }, e("serviceauth.feature.mobilefiledownload.lbl"))), C.mobileFile.enabledToDownload && r.a.createElement("ul", {
                    className: "checkbox_list"
                }, r.a.createElement("li", {
                    className: "checkbox"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "checkbox_download_common",
                    checked: !0,
                    disabled: !0
                }), r.a.createElement("label", {
                    htmlFor: "checkbox_download_common"
                }, e("filesecurity.mobileapp.restrictdownload.checkbox.common"))), C.mobileFile.downloadServices.map((function(e) {
                    var t = e.code,
                        n = e.enabled;
                    return r.a.createElement("li", {
                        key: t,
                        className: "checkbox"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "checkbox_download_".concat(t),
                        checked: n,
                        onChange: be(t)
                    }), r.a.createElement("label", {
                        htmlFor: "checkbox_download_".concat(t)
                    }, j(t, C.useExternalImap)))
                })))))), "IN_USE" !== g && r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.appUpload,
                        ui_freeplus: N("appUpload")
                    }),
                    onClick: function() {
                        N("appUpload") || ee((function(e) {
                            return {
                                appUpload: !e.appUpload
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, e("filesecurity.mobileapp.restrictupload.lbl"), r.a.createElement(A.d, {
                    useCloseButton: !0
                }, r.a.createElement("p", {
                    className: "msg"
                }, r.a.createElement(u.a, {
                    i18nKey: "filesecurity.mobileapp.restrictupload.tooltip"
                }))), N("appUpload") && r.a.createElement(E.b, null)), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, C.mobileFile.enabledToUpload ? e("filesecurity.mobileapp.restrictdownload.status.off") : e("filesecurity.mobileapp.restrictdownload.status.on")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), ee((function(e) {
                            return {
                                appUpload: !e.appUpload
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "toggle"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "upload_limit",
                    checked: !C.mobileFile.enabledToUpload,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        I({
                            mobileFile: {
                                enabledToUpload: !t.checked
                            }
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "upload_limit"
                }, e("filesecurity.mobileapp.restrictupload.lbl")))))), r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.waterMark,
                        ui_freeplus: N("waterMark")
                    }),
                    onClick: function() {
                        N("waterMark") || ee((function(e) {
                            return {
                                waterMark: !e.waterMark
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, e("filesecurity.mobileapp.watermark.lbl"), r.a.createElement(A.d, {
                    useCloseButton: !0
                }, r.a.createElement("p", {
                    className: "msg"
                }, e("filesecurity.mobileapp.watermark.tooltip"))), N("waterMark") && r.a.createElement(E.b, null)), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, C.mobileFile.enableWaterMark ? e("form.template.blind.use") : e("form.template.blind.notuse")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), ee((function(e) {
                            return {
                                waterMark: !e.waterMark
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "toggle"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "watermark",
                    checked: C.mobileFile.enableWaterMark,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        I({
                            mobileFile: {
                                enableWaterMark: t.checked
                            }
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "watermark"
                }, e("filesecurity.mobileapp.watermark.lbl")))))))), L("fileExtension") && r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "sub_title"
                }, e("filesecurity.restrictformat.header")), r.a.createElement("div", {
                    className: "lw_table tb_security"
                }, r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.fileExtension,
                        ui_freeplus: N("fileExtension")
                    }),
                    onClick: function() {
                        N("fileExtension") || ee((function(e) {
                            return {
                                fileExtension: !e.fileExtension
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, e("filesecurity.restrictformat.specific.lbl"), N("fileExtension") && r.a.createElement(E.b, null)), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, 0 === ve.length || 0 === ye.length ? e("filesecurity.mobileapp.restrictformat.status.off") : e("filesecurity.restrictformat.status", {
                    N: ve.map((function(e) {
                        return P(e.code, C.useExternalImap)
                    })).join(Y ? "、" : ", ")
                })), 0 !== ve.length && r.a.createElement("div", {
                    className: "sub_status"
                }, r.a.createElement("ul", {
                    className: "extention_list"
                }, ye.map((function(e) {
                    return r.a.createElement("li", {
                        key: e
                    }, r.a.createElement("span", {
                        className: "extention"
                    }, e))
                })))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), ee((function(e) {
                            return {
                                fileExtension: !e.fileExtension
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "sub_option_box"
                }, r.a.createElement("div", {
                    className: "sub_option_title"
                }, e("filesecurity.mobileapp.restrictformat.service.lbl")), r.a.createElement("ul", {
                    className: "checkbox_list"
                }, C.blockExtension.services.map((function(e) {
                    var t = e.code,
                        n = e.enabled;
                    return r.a.createElement("li", {
                        key: t
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "checkbox_extension_".concat(t),
                        checked: n,
                        onChange: de(t)
                    }), r.a.createElement("label", {
                        htmlFor: "checkbox_extension_".concat(t)
                    }, P(t, C.useExternalImap)))
                })))), r.a.createElement("div", {
                    className: "sub_option_box"
                }, r.a.createElement("div", {
                    className: "sub_option_title"
                }, e("filesecurity.restrictformat.format.lbl"), r.a.createElement(A.d, {
                    useCloseButton: !0
                }, r.a.createElement("p", {
                    className: "msg"
                }, r.a.createElement(u.a, {
                    i18nKey: "filesecurity.restrictformat.tooltip"
                }))), r.a.createElement("p", {
                    className: "desc"
                }, e("filesecurity.restrictformat.format.desc"), " ", r.a.createElement("a", {
                    href: "#",
                    onClick: Object(x.a)((function() {
                        return n.open("".concat(y.a.GUIDE_DOCS_URL, "/adm-secfile-detail"))
                    }))
                }, e("filesecurity.restrictformat.format.learnmore")))), r.a.createElement("ul", {
                    className: "default_extention_list"
                }, C.blockExtension.defaultExtensions.map((function(e) {
                    var t = e.code,
                        n = e.enabled;
                    return r.a.createElement("li", {
                        key: t
                    }, r.a.createElement("button", {
                        type: "button",
                        className: l()("default_extention", {
                            selected: n
                        }),
                        onClick: function(e) {
                            return function(e, t) {
                                e.stopPropagation();
                                var n = C.blockExtension.defaultExtensions.map((function(e) {
                                    return e.code !== t ? e : B(B({}, e), {}, {
                                        enabled: !e.enabled
                                    })
                                }));
                                I({
                                    blockExtension: {
                                        defaultExtensions: n
                                    }
                                })
                            }(e, t)
                        }
                    }, t))
                }))), r.a.createElement("ul", {
                    className: "custom_extention_list"
                }, C.blockExtension.userDefineExtensions.map((function(t) {
                    return r.a.createElement("li", {
                        key: t
                    }, r.a.createElement("span", {
                        className: "custom_extention"
                    }, t, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function(e) {
                            return function(e, t) {
                                e.stopPropagation();
                                var n = C.blockExtension.userDefineExtensions.filter((function(e) {
                                    return e !== t
                                }));
                                I({
                                    blockExtension: {
                                        userDefineExtensions: n
                                    }
                                })
                            }(e, t)
                        }
                    }, e("common.delete"))))
                }))), r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement("span", {
                    className: "input_wrap"
                }, r.a.createElement("label", {
                    className: "blind",
                    htmlFor: "custom_extention"
                }, e("filesecurity.restrictformat.plhd")), r.a.createElement("input", {
                    type: "text",
                    className: l()("lw_input", {
                        invalid: le.customExtension
                    }),
                    id: "custom_extention",
                    placeholder: e("filesecurity.restrictformat.plhd"),
                    value: ae,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        se("customExtension"), re(t.value)
                    },
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }), le.customExtension && r.a.createElement("p", {
                    className: "msg"
                }, le.customExtension)), r.a.createElement("button", {
                    type: "button",
                    className: "btn_add",
                    onClick: function(t) {
                        t.stopPropagation();
                        var n = /^[a-zA-Z0-9]+$/.test(ae),
                            a = ae.length <= 30;
                        if (n && a) {
                            var r = C.blockExtension,
                                o = r.defaultExtensions,
                                l = r.userDefineExtensions;
                            if (l.some((function(e) {
                                    return e === ae
                                })) || o.some((function(e) {
                                    return e.code.split("/").map((function(e) {
                                        return e.trim()
                                    })).some((function(e) {
                                        return e === ae
                                    }))
                                }))) return Object(p.c)({
                                type: "alert",
                                title: e("filesecurity.restrictformat.ertxt.overlap"),
                                onConfirm: p.c.close
                            });
                            I({
                                blockExtension: {
                                    userDefineExtensions: l.concat(ae)
                                }
                            }), se("customExtension"), re("")
                        } else ce("customExtension", e("filesecurity.restrictformat.format.helpertext"))
                    },
                    disabled: !ae
                }, e("common.add"))))))))), !y.e && (L("externalLine") || L("externalLineWorks")) && r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "sub_title"
                }, e("filesecurity.extmsg.attachFile.header")), r.a.createElement("div", {
                    className: "lw_table tb_security"
                }, L("externalLine") && r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.externalLine,
                        ui_freeplus: N("externalLine")
                    }),
                    onClick: function() {
                        N("externalLine") || ee((function(e) {
                            return {
                                externalLine: !e.externalLine
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, e("filesecurity.extmsg.line.lbl"), N("externalLine") && r.a.createElement(E.b, null)), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, C.externalMessageFile.enabledInLine ? e("filesecurity.extmsg.opn.allow") : e("filesecurity.extmsg.opn.notallow")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), N("externalLine") || ee((function(e) {
                            return {
                                externalLine: !e.externalLine
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "toggle"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "line_chat",
                    checked: C.externalMessageFile.enabledInLine,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        I({
                            externalMessageFile: {
                                enabledInLine: t.checked
                            }
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "line_chat"
                }, e("filesecurity.extmsg.line.lbl")))))), L("externalLineWorks") && r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.externalLineWorks,
                        ui_freeplus: N("externalLineWorks")
                    }),
                    onClick: function() {
                        N("externalLineWorks") || ee((function(e) {
                            return {
                                externalLineWorks: !e.externalLineWorks
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, e("filesecurity.extmsg.lw.lbl"), N("externalLineWorks") && r.a.createElement(E.b, {
                    isOnlyFreeAllowed: !1
                })), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, C.externalMessageFile.enabledInLineWorks ? e("filesecurity.extmsg.opn.allow") : e("filesecurity.extmsg.opn.notallow")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), N("externalLineWorks") || ee((function(e) {
                            return {
                                externalLineWorks: !e.externalLineWorks
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "toggle"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "line_works_chat",
                    checked: C.externalMessageFile.enabledInLineWorks,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        I({
                            externalMessageFile: {
                                enabledInLineWorks: t.checked
                            }
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "line_works_chat"
                }, e("filesecurity.extmsg.lw.lbl")))))))), L("useDownloadFileLog") && r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "sub_title"
                }, r.a.createElement(u.a, {
                    i18nKey: "filesecurity.filelog.header"
                })), r.a.createElement("div", {
                    className: "lw_table tb_security"
                }, r.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: Q.useDownloadFileLog,
                        ui_freeplus: N("useDownloadFileLog")
                    }),
                    onClick: function() {
                        N("useDownloadFileLog") || ee((function(e) {
                            return {
                                useDownloadFileLog: !e.useDownloadFileLog
                            }
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, r.a.createElement(u.a, {
                    i18nKey: "filesecurity.filelog.line.lbl"
                }), r.a.createElement(A.d, {
                    useCloseButton: !0
                }, r.a.createElement("p", {
                    className: "msg"
                }, r.a.createElement(u.a, {
                    i18nKey: "filesecurity.filelog.tooltip"
                }))), N("useDownloadFileLog") && r.a.createElement(E.b, null)), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "status"
                }, C.useDownloadFileLog ? e("common.use") : e("common.notuse")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), ee((function(e) {
                            return {
                                useDownloadFileLog: !e.useDownloadFileLog
                            }
                        }))
                    }
                }, e("common.opn.fold")), r.a.createElement("div", {
                    className: "option_box"
                }, r.a.createElement("div", {
                    className: "toggle"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "file_log_download_toggle",
                    checked: C.useDownloadFileLog,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        I({
                            useDownloadFileLog: t.checked
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "file_log_download_toggle"
                }, e("filesecurity.extmsg.lw.lbl"))))))))), r.a.createElement("div", {
                    className: "task_area_ft"
                }, r.a.createElement(he, null), r.a.createElement(Ee, null))))
            }
        }
    }
]);
//# sourceMappingURL=1218.c48f59e50172fcf6bd83.js.map