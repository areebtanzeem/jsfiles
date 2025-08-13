(window.webpackJsonp = window.webpackJsonp || []).push([
    [1189], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return y
            })), n.d(t, "e", (function() {
                return C
            })), n.d(t, "d", (function() {
                return A.a
            })), n.d(t, "b", (function() {
                return S.a
            }));
            var r = n(0),
                o = n.n(r),
                a = n(214),
                i = n(21),
                c = n.n(i),
                u = n(45),
                l = n(139),
                s = n(1692),
                m = n(1699),
                f = n(142);

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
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
            var p = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        i = e.direction,
                        d = e.message,
                        p = e.children,
                        g = Object(l.a)().t,
                        v = Object(m.c)(),
                        y = b(Object(r.useState)(!1), 2),
                        h = y[0],
                        O = y[1],
                        E = Object(r.useRef)(null),
                        j = Object(r.useRef)(!1),
                        w = function() {
                            j.current = !1, setTimeout((function() {
                                j.current || O(!1)
                            }), 100)
                        },
                        C = u.isMobile ? {
                            onClick: function() {
                                O((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                j.current = !0, O(!0)
                            },
                            onMouseLeave: w
                        };
                    return Object(f.e)(E, w), n ? o.a.createElement("div", Object.assign({
                        ref: E,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, C), p, h && o.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(i)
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
                    }, g("tooltip.fr02"))) : d && o.a.createElement("p", {
                        className: "msg"
                    }, d))) : o.a.createElement(o.a.Fragment, null, p)
                },
                g = function(e, t) {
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
                y = function(e) {
                    var t = e.children,
                        n = e.open,
                        a = e.desc,
                        i = e.close,
                        c = e.Tag,
                        u = void 0 === c ? v : c,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        f = e.shouldShow,
                        b = void 0 !== f && f,
                        d = e.iconClassName,
                        p = void 0 === d ? "ico_help" : d,
                        y = e.iconDesc,
                        h = void 0 === y ? "help" : y,
                        O = e.style,
                        E = void 0 === O ? {} : O,
                        j = g(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        w = Object(l.a)().t,
                        C = r.Fragment === u ? {} : {
                            className: m
                        },
                        A = Object(r.useRef)(null),
                        S = Object(r.useRef)(null),
                        L = Object(r.useCallback)((function(e) {
                            A.current && A.current.contains(e.target) || S.current && S.current.contains(e.target) || i()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", L),
                            function() {
                                document.body.removeEventListener("click", L)
                            }
                    }), []), o.a.createElement(u, Object.assign({}, C), o.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, j, {
                        ref: A
                    }), h), t, b && o.a.createElement("div", {
                        className: "ly_tooltip",
                        style: E,
                        ref: S
                    }, o.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, a), o.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: j.onClose
                    }, o.a.createElement("i", {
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

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function C() {
                var e = j(Object(r.useState)(!1), 2),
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
            var A = n(1701),
                S = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                c = n(12),
                u = n.n(c),
                l = n(139),
                s = n(142),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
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

            function d(e) {
                var t = e.children,
                    n = e.direction,
                    a = e.useCloseButton,
                    c = void 0 !== a && a,
                    u = e.className,
                    b = void 0 === u ? "" : u,
                    d = e.isDisabled,
                    p = void 0 !== d && d,
                    g = e.initialOpened,
                    v = void 0 !== g && g,
                    y = e.onToggle,
                    h = void 0 === y ? function() {} : y,
                    O = Object(l.a)().t,
                    E = f(Object(r.useState)(v), 2),
                    j = E[0],
                    w = E[1],
                    C = Object(r.useRef)(),
                    A = Object(s.d)((function(e) {
                        var t = e.target;
                        C.current.contains(t) || w(!1)
                    }));
                return Object(r.useEffect)((function() {
                    h(j)
                }), [j]), o.a.createElement("div", {
                    className: "tooltip_cover"
                }, o.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: j
                    }, b),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !p && w((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: C
                }, o.a.createElement("i", {
                    className: "blind"
                }, O("common.help"))), j && o.a.createElement("div", {
                    className: i()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: A,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, c && o.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return w(!1)
                    }
                }, o.a.createElement("i", {
                    className: "blind"
                }, O("common.closetooltip.label.btn")))))
            }
            d.propTypes = {
                children: u.a.node.isRequired,
                direction: u.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: u.a.bool,
                className: u.a.any,
                isDisabled: u.a.bool,
                initialOpened: u.a.bool,
                onToggle: u.a.func
            }
        },
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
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
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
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

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t, n) {
                var r = null;
                return "object" !== u(t) || null === t || Object.entries(t).forEach((function(o) {
                    var a = i(o, 2),
                        c = a[0],
                        s = a[1];
                    n(e[c], s) || (r = null != r ? r : {}, "object" === u(e[c]) && "object" === u(s) ? r[c] = l(e[c], t[c], n) : r[c] = s)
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
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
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
            var b = {
                added: null,
                removed: null
            };
            var d = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.a.isEqual,
                    n = Object(r.useState)(e),
                    o = m(n, 2),
                    i = o[0],
                    c = o[1],
                    u = Object(r.useState)(b),
                    f = m(u, 2),
                    d = f[0],
                    p = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== s(e) || "object" !== s(i) ? e === i ? void p(b) : void p({
                            added: e,
                            removed: i
                        }) : void p({
                            added: l(i, e, t),
                            removed: l(e, i, t)
                        });
                        c(e)
                    }
                }), [e]);
                var g = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), p(b)
                };
                return [d, g, i]
            }
        },
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            })), n.d(t, "c", (function() {
                return y
            })), n.d(t, "d", (function() {
                return j
            })), n.d(t, "b", (function() {
                return l
            })), n.d(t, "e", (function() {
                return s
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
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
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
            var u = Object(r.createContext)([null, a.noop, !0, a.noop]),
                l = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        a = i(Object(r.useState)(null), 2),
                        c = a[0],
                        l = a[1],
                        s = i(Object(r.useState)(!0), 2),
                        m = s[0],
                        f = s[1],
                        b = Object(r.useRef)(!1);
                    return Object(r.useEffect)((function() {
                        var e = function(e) {
                                b.current && e.cancelable && e.preventDefault()
                            },
                            t = document.body;
                        return t.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                t.removeEventListener("touchmove", e)
                            }
                    }), []), Object(r.useEffect)((function() {
                        b.current = !!c
                    }), [!!c]), Object(r.useEffect)((function() {
                        if (c) {
                            var e = function(e) {
                                    var t, n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                        r = n.clientX,
                                        o = n.clientY;
                                    l((function(e) {
                                        return e ? Object.assign(Object.assign({}, e), {
                                            currX: r,
                                            currY: o
                                        }) : null
                                    }))
                                },
                                t = function() {
                                    setTimeout((function() {
                                        return l(null)
                                    }), 0)
                                },
                                n = document.body;
                            return n.classList.add("unselectable"), n.addEventListener("mousemove", e), n.addEventListener("touchmove", e), n.addEventListener("mouseup", t), n.addEventListener("touchend", t),
                                function() {
                                    n.classList.remove("unselectable"), n.removeEventListener("mousemove", e), n.removeEventListener("touchmove", e), n.removeEventListener("mouseup", t), n.removeEventListener("touchend", t)
                                }
                        }
                    }), [!!c]), o.a.createElement(u.Provider, {
                        value: [c, l, m, f]
                    }, t ? t(c) : n)
                };

            function s() {
                return Object(r.useContext)(u)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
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
            var b = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                d = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        a = e.onDragEnter,
                        i = e.onDragLeave,
                        c = e.onDragDrop,
                        u = e.id,
                        l = void 0 === u ? "" : u,
                        f = b(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        d = m(s(), 2),
                        p = d[0],
                        g = d[1],
                        v = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                o = r.clientX,
                                a = r.clientY;
                            g({
                                id: l,
                                initX: o,
                                initY: a,
                                currX: o,
                                currY: a
                            })
                        },
                        y = m(Object(r.useState)(!1), 2),
                        h = y[0],
                        O = y[1],
                        E = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (E.current) {
                            if (!p) {
                                if (!h) return;
                                return O(!1), void(c && c())
                            }
                            if (p.id === l) {
                                var e = E.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    o = e.width;
                                if (p.currX >= n && p.currX <= n + o && p.currY >= t && p.currY <= t + r) {
                                    if (h) return;
                                    return O(!0), void(a && a())
                                }
                                h && (O(!1), i && i())
                            }
                        }
                    }), [p, l]), o.a.createElement(t, Object.assign(Object.assign({}, f), {
                        onMouseDown: v,
                        onTouchStart: v,
                        draggable: !1,
                        ref: E
                    }))
                };

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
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
            var v = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                y = function(e) {
                    var t = e.tag,
                        n = e.id,
                        r = void 0 === n ? "" : n,
                        a = e.onDragStart,
                        i = v(e, ["tag", "id", "onDragStart"]),
                        c = p(s(), 2)[1],
                        u = function(e) {
                            var t;
                            null == a || a(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                o = n.clientX,
                                i = n.clientY;
                            c({
                                id: r,
                                initX: o,
                                initY: i,
                                currX: o,
                                currY: i
                            })
                        };
                    return o.a.createElement(t, Object.assign(Object.assign({}, i), {
                        onMouseDown: u,
                        onTouchStart: u,
                        draggable: !1
                    }))
                };

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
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
            var E = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(e); o < r.length; o++) t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]])
                    }
                    return n
                },
                j = function(e) {
                    var t = e.tag,
                        n = e.onDragEnter,
                        a = e.onDragLeave,
                        i = e.onDragDrop,
                        c = e.id,
                        u = void 0 === c ? "" : c,
                        l = E(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        m = h(s(), 4),
                        f = m[0],
                        b = m[3],
                        d = h(Object(r.useState)(!1), 2),
                        p = d[0],
                        g = d[1],
                        v = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (v.current) {
                            if (!f) {
                                if (!p) return;
                                return g(!1), void(i && i())
                            }
                            var e = v.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                o = e.height,
                                c = e.width;
                            if (f.currX >= r && f.currX <= r + c && f.currY >= t && f.currY <= t + o) {
                                if (b(f.id === u), f.id !== u) return;
                                if (p) return;
                                return g(!0), void(n && n())
                            }
                            f.id === u && p && (g(!1), a && a())
                        }
                    }), [f, u]), o.a.createElement(t, Object.assign(Object.assign({}, l), {
                        ref: v
                    }))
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
                            i = new Image;
                        i.onload = function(r) {
                            var o = r.currentTarget;
                            if (!o) return n();
                            var i = o.width,
                                c = o.height;
                            t({
                                localUrl: a,
                                width: i,
                                height: c,
                                name: e.name,
                                byte: e.size,
                                type: e.type
                            })
                        }, i.src = a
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
        1951: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return o
            })), n.d(t, "d", (function() {
                return a
            })), n.d(t, "c", (function() {
                return i
            }));
            var r = /^[\w()\-_&%’.,]+$/,
                o = "ICON_MENU_DRAG_ID",
                a = "TAB_MENU_DRAG_ID",
                i = 35
        },
        1976: function(e, t, n) {
            "use strict";
            n.d(t, "d", (function() {
                return o
            })), n.d(t, "c", (function() {
                return a
            })), n.d(t, "b", (function() {
                return i
            })), n.d(t, "a", (function() {
                return c
            }));
            var r = n(2001),
                o = function(e) {
                    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(e)
                },
                a = function(e) {
                    var t = e.mobileAppFabColor;
                    return e.mobileAppMainColor.toUpperCase() === r.b.WHITE && t.toUpperCase() === r.a
                },
                i = function(e) {
                    return [r.b.GREEN, r.b.BLUE, r.b.VIOLET].includes(e)
                },
                c = function(e) {
                    var t = function(e) {
                            return (t = e, /^#[A-Fa-f0-9]{3}$/.test(t) ? "#".concat(Array.from(t.slice(1), (function(e) {
                                return e + e
                            })).join("")) : t).toUpperCase();
                            var t
                        },
                        n = function(e) {
                            return e.toUpperCase()
                        };
                    return {
                        mainColorChoiceType: e.mainColorChoiceType,
                        mobileAppFabColor: t(e.mobileAppFabColor),
                        mobileAppFontColor: n(e.mobileAppFontColor),
                        mobileAppMainColor: t(e.mobileAppMainColor),
                        pcAppFontColor: n(e.pcAppFontColor),
                        pcAppMainColor: t(e.pcAppMainColor),
                        pcWebFontColor: n(e.pcWebFontColor),
                        pcWebMainColor: t(e.pcWebMainColor)
                    }
                }
        },
        2001: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return u
            })), n.d(t, "a", (function() {
                return l
            })), n.d(t, "f", (function() {
                return s
            })), n.d(t, "e", (function() {
                return m
            })), n.d(t, "c", (function() {
                return f
            })), n.d(t, "d", (function() {
                return b
            }));
            var r, o = n(10),
                a = n(46);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != i(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var u = {
                    WHITE: "#FFFFFF",
                    GREEN: "#03C75A",
                    BLUE: "#51A7FF",
                    VIOLET: "#AA64FF",
                    RED: "#FF8686",
                    ORANGE: "#FF7E11",
                    YELLOW: "#FFB819"
                },
                l = "#10BF63",
                s = {
                    mainColorChoiceType: a.b.SIMPLE,
                    mobileAppFabColor: l,
                    mobileAppFontColor: a.e.BLACK,
                    mobileAppMainColor: u.WHITE,
                    pcAppFontColor: a.e.WHITE,
                    pcAppMainColor: u.WHITE,
                    pcWebFontColor: a.e.PCWEB_BLACK,
                    pcWebMainColor: u.WHITE
                },
                m = [{
                    color: s,
                    name: "white_main"
                }, {
                    color: u.GREEN,
                    name: "green"
                }, {
                    color: u.BLUE,
                    name: "blue"
                }, {
                    color: u.VIOLET,
                    name: "violet"
                }, {
                    color: u.RED,
                    name: "red"
                }, {
                    color: u.ORANGE,
                    name: "orange"
                }, {
                    color: u.YELLOW,
                    name: "yellow"
                }],
                f = {
                    white_main: o.a.t("customize.color.white"),
                    green: o.a.t("customize.color.green"),
                    orange: o.a.t("customize.color.orange"),
                    red: o.a.t("customize.color.red"),
                    violet: o.a.t("customize.color.violet"),
                    blue: o.a.t("customize.color.blue"),
                    yellow: o.a.t("customize.color.yellow")
                },
                b = (c(r = {}, 0, o.a.t("customize.color.preview.lblpcweb")), c(r, 1, o.a.t("customize.color.preview.lbl.mobileapp")), c(r, 2, o.a.t("customize.color.preview.lbl.pcapp")), r)
        },
        2035: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return u
            }));
            var r = n(139),
                o = n(15),
                a = n(1711);

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return c(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function u() {
                var e = Object(r.a)().t,
                    t = Object(o.e)().data.gsaasProducts,
                    n = Object(o.e)().ui.view;
                return [{
                    label: e("customize.tabtit.color"),
                    link: "/general/custom/common-color"
                }, {
                    label: e("customize.tabtit.mobileapp"),
                    link: "/general/custom/mobile-app",
                    disabled: !Object(a.d)("/general/custom/mobile-app")({
                        gsaasProducts: t
                    })
                }].concat(i(Object(a.d)("/general/custom/pc-web")({
                    view: n
                }) ? [{
                    label: e("customize.tabtit.pcweb"),
                    link: "/general/custom/pc-web"
                }] : []), i(n !== o.d.SMALL ? [{
                    label: e("customize.tabtit.pcapp"),
                    link: "/general/custom/pc-app",
                    disabled: !Object(a.d)("/general/custom/pc-app")({
                        view: n,
                        gsaasProducts: t
                    })
                }] : []))
            }
        },
        2040: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "e", (function() {
                return o
            })), n.d(t, "c", (function() {
                return i
            })), n.d(t, "a", (function() {
                return c
            })), n.d(t, "f", (function() {
                return u
            })), n.d(t, "d", (function() {
                return l
            }));
            var r = function(e) {
                e.currentTarget.value = ""
            };

            function o(e) {
                return /^(http|https):\/\/./.test(e)
            }
            var a = /[_`~!@#$%^&*()=+\\|[\]{};:'",.<>/?]/gi;

            function i(e) {
                return !a.test(e)
            }

            function c(e) {
                return e.replace(a, "")
            }

            function u(e) {
                return /^.+:\/\//.test(e)
            }

            function l(e) {
                return /\w(\.\w)+/.test(e)
            }
        },
        2634: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                c = n(139),
                u = n(46),
                l = n(1699),
                s = n(44),
                m = n(1702),
                f = n(144),
                b = n(1693),
                d = n(216),
                p = n(1698),
                g = n(1732),
                v = n(2040),
                y = n(1951),
                h = n(2035),
                O = n(1931),
                E = n(10),
                j = n(1692),
                w = n(1714),
                C = n(1700),
                A = n(1976),
                S = n(12),
                L = n.n(S),
                N = n(45);

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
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

            function k(e) {
                var t = e.id,
                    n = e.orderNumber,
                    a = e.menuName,
                    u = void 0 === a ? "" : a,
                    l = e.menuLinkUrl,
                    s = void 0 === l ? "" : l,
                    m = e.iconImgUrl,
                    f = void 0 === m ? "" : m,
                    b = e.renderAddButton,
                    p = void 0 !== b && b,
                    g = e.onChangeMenuName,
                    v = e.onChangeMenuLinkUrl,
                    y = e.onChangeIconImgFile,
                    h = e.onClickAddMenu,
                    O = e.onClickDeleteMenu,
                    E = e.onDragStart,
                    j = e.onDragDropUpper,
                    C = e.onDragDropUnder,
                    A = Object(c.a)().t,
                    S = I(Object(w.e)(), 1)[0],
                    L = I(Object(d.d)({
                        dragging: !1,
                        drop: !1,
                        drop_top: !1
                    }), 2),
                    U = L[0],
                    k = L[1];
                Object(r.useEffect)((function() {
                    S || k({
                        dragging: !1,
                        drop: !1,
                        drop_top: !1
                    })
                }), [!!S]);
                return o.a.createElement(w.d, {
                    tag: "li",
                    className: i()("item", U),
                    onDragLeave: function() {
                        return k({
                            drop: !1,
                            drop_top: !1
                        })
                    },
                    onDragDrop: function() {
                        var e = U.drop,
                            n = U.drop_top;
                        e ? C(t) : n && j(t)
                    }
                }, o.a.createElement(w.d, {
                    tag: "div",
                    style: _.upperDrop,
                    onDragEnter: function() {
                        return k({
                            drop: !1,
                            drop_top: !0
                        })
                    }
                }), o.a.createElement(w.d, {
                    tag: "div",
                    style: _.underDrop,
                    onDragEnter: function() {
                        return k({
                            drop: !0,
                            drop_top: !1
                        })
                    }
                }), o.a.createElement("div", {
                    className: "order"
                }, o.a.createElement("em", null, n), o.a.createElement(w.c, {
                    tag: "button",
                    type: "button",
                    className: "btn_drag",
                    onDragStart: function() {
                        k({
                            dragging: !0
                        }), E(t)
                    }
                }, !N.isMobile && o.a.createElement("span", {
                    className: "cst_tooltip"
                }, A("common.grabber.tooltip")))), o.a.createElement("div", {
                    className: "icon"
                }, f && o.a.createElement("img", {
                    src: f,
                    alt: u
                })), o.a.createElement("div", {
                    className: "input_box menu"
                }, o.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "".concat(t, "_menuName"),
                    placeholder: A("customize.mobileapp.iconupload.name.plhd"),
                    value: u,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        g(t.value.slice(0, 10))
                    }
                }), o.a.createElement("label", {
                    htmlFor: "".concat(t, "_menuName"),
                    className: "blind"
                }, A("customize.mobileapp.iconupload.name.tit"))), o.a.createElement("span", {
                    className: "count_text"
                }, o.a.createElement("em", {
                    className: "cnt"
                }, u.length), "/".concat(10)), o.a.createElement("div", {
                    className: "input_box url"
                }, o.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "".concat(t, "_url"),
                    placeholder: A("customize.pcweb.includehttpurl.plhd"),
                    value: s,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        v(t.value)
                    }
                }), o.a.createElement("label", {
                    htmlFor: "".concat(t, "_url"),
                    className: "blind"
                }, "URL")), o.a.createElement("div", {
                    className: "upload_box"
                }, o.a.createElement("input", {
                    type: "file",
                    id: "".concat(t, "_upload"),
                    className: "blind",
                    onChange: function(e) {
                        var t = e.currentTarget;
                        y(t.files[0])
                    },
                    onClick: function(e) {
                        return e.currentTarget.value = null
                    }
                }), o.a.createElement("label", {
                    htmlFor: "".concat(t, "_upload"),
                    className: "file_upload"
                }, A("customize.mobileapp.btn.fileupload"))), o.a.createElement("div", {
                    className: "btn"
                }, o.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: O
                }, A("common.delete"))), p && o.a.createElement("div", {
                    className: "btn"
                }, o.a.createElement("button", {
                    type: "button",
                    className: "btn_add",
                    onClick: h
                }, A("common.add"))))
            }
            k.propTypes = {
                id: L.a.number.isRequired,
                orderNumber: L.a.number.isRequired,
                menuName: L.a.string,
                menuLinkUrl: L.a.string,
                iconImgUrl: L.a.string,
                renderAddButton: L.a.bool,
                onChangeMenuName: L.a.func.isRequired,
                onChangeMenuLinkUrl: L.a.func.isRequired,
                onChangeIconImgFile: L.a.func,
                onClickAddMenu: L.a.func.isRequired,
                onClickDeleteMenu: L.a.func.isRequired,
                onDragStart: L.a.func.isRequired,
                onDragDropUpper: L.a.func.isRequired,
                onDragDropUnder: L.a.func.isRequired
            };
            var _ = {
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
                x = function(e) {
                    var t = e.mainColor,
                        n = e.fontColor,
                        r = e.customLogoImgUrl,
                        a = e.iconMenus,
                        l = Object(c.a)().t;
                    return o.a.createElement("div", {
                        className: i()("preview_area", {
                            font_white: n === u.e.WHITE,
                            font_black: n === u.e.PCWEB_BLACK
                        })
                    }, o.a.createElement("div", {
                        className: "preview pc_bar"
                    }, o.a.createElement("div", {
                        className: "main_color",
                        style: {
                            backgroundColor: t
                        }
                    }), o.a.createElement("div", {
                        className: "logo_box"
                    }, r ? o.a.createElement("span", {
                        className: "logo"
                    }, o.a.createElement("img", {
                        src: r,
                        alt: ""
                    })) : o.a.createElement("span", {
                        className: "logo works"
                    }), o.a.createElement("span", {
                        className: "service_name"
                    }, "Service Name")), o.a.createElement("div", {
                        className: "menu_list"
                    }, o.a.createElement("strong", null, l("gnb.shortcut")), o.a.createElement("ul", null, a.slice(0, 4).map((function(e) {
                        var t = e.id,
                            n = e.menuName,
                            r = e.iconImgUrl;
                        return o.a.createElement("li", {
                            key: t
                        }, o.a.createElement("span", {
                            className: "thumbnail"
                        }, r && o.a.createElement("img", {
                            src: r,
                            alt: n
                        })), o.a.createElement("span", {
                            className: "menu_name"
                        }, n))
                    }))))))
                };

            function D(e) {
                return function(e) {
                    if (Array.isArray(e)) return R(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || F(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || F(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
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
            var T = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(o, a) {
                        function i(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function c(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                P = function(e) {
                    var t = e.type,
                        n = e.name,
                        r = e.width,
                        o = e.height,
                        a = e.byte;
                    if (!t.match(/png$/) || !n.match(y.a)) throw new Error(E.a.t("customize.alert.falseextension.tit"));
                    if (28 !== r || 28 !== o) throw new Error(E.a.t("customize.pcweb.alert.max25px.tit"));
                    if (a > 1048576) throw new Error(E.a.t("customize.alert.max1mb.tit"))
                },
                z = function(e) {
                    var t = e.data,
                        n = e.onChangeCustomLogoImgFile,
                        a = e.onChangeCustomLogoLinkActive,
                        u = e.onChangeCustomLogoLinkUrl,
                        l = e.onChangeIconMenus,
                        m = Object(c.a)().t,
                        b = Object(O.b)().pcWebBlocked,
                        d = M(Object(r.useState)(null), 2),
                        p = d[0],
                        v = d[1],
                        y = function(e, n) {
                            l(function(e, t, n) {
                                return [].concat(D(e.slice(0, t)), [Object.assign(Object.assign({}, e[t]), n)], D(e.slice(t + 1)))
                            }(t.iconMenus, e, n))
                        },
                        h = function(e) {
                            return function(t) {
                                y(e, {
                                    menuName: t
                                })
                            }
                        },
                        E = function(e) {
                            return function(t) {
                                y(e, {
                                    menuLinkUrl: t
                                })
                            }
                        },
                        S = function() {
                            l(t.iconMenus.concat({
                                id: Object(f.a)()
                            }))
                        },
                        L = function(e) {
                            return function() {
                                return T(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.next = 2, Object(s.c)((function(e, t) {
                                                    return {
                                                        type: "alert",
                                                        title: m("customize.pcweb.alert.deletemenu.tit"),
                                                        onCancel: t,
                                                        onDelete: e
                                                    }
                                                }));
                                            case 2:
                                                l(t.iconMenus.filter((function(t) {
                                                    return t.id !== e
                                                })));
                                            case 3:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n)
                                })))
                            }
                        },
                        N = function(e) {
                            return function(t) {
                                return T(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    var r;
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.next = 2, Object(g.b)(t);
                                            case 2:
                                                r = n.sent;
                                                try {
                                                    P(r), y(e, {
                                                        iconImgFile: t,
                                                        iconImgUrl: r.localUrl
                                                    })
                                                } catch (e) {
                                                    Object(s.c)({
                                                        title: e.message,
                                                        onConfirm: s.c.close
                                                    })
                                                }
                                            case 4:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n)
                                })))
                            }
                        },
                        I = function(e) {
                            v(e)
                        },
                        U = function(e) {
                            return function(n) {
                                if (n !== p) {
                                    var r = t.iconMenus.find((function(e) {
                                            return e.id === p
                                        })),
                                        o = t.iconMenus.filter((function(e) {
                                            return e !== r
                                        })),
                                        a = o.findIndex((function(e) {
                                            return e.id === n
                                        }));
                                    o.splice(a + ("UNDER" === e ? 1 : 0), 0, r), l(o), v(null)
                                }
                            }
                        };
                    return o.a.createElement("div", {
                        className: i()("custom_cover", "pc", {
                            ui_freeplus: b
                        })
                    }, o.a.createElement(x, {
                        mainColor: t.pcWebMainColor,
                        fontColor: Object(A.c)(t) ? void 0 : t.pcWebFontColor,
                        customLogoImgUrl: t.customLogoImgUrl,
                        iconMenus: t.iconMenus
                    }), o.a.createElement("div", {
                        className: "custom_area"
                    }, o.a.createElement("h4", null, m("customize.pcweb.companylogo.lbl")), o.a.createElement("div", {
                        className: "set_list"
                    }, o.a.createElement("ul", null, o.a.createElement("li", {
                        className: "item"
                    }, o.a.createElement("strong", {
                        className: "upload_tit"
                    }, m("customize.pcweb.uploadimage.lbl"), o.a.createElement(C.b, null, o.a.createElement(j.a, {
                        i18nKey: "customize.pcweb.tooltip.registerimage"
                    }))), o.a.createElement("div", {
                        className: "input_box logo"
                    }, o.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        value: t.customLogoImgUrl,
                        readOnly: !0
                    })), o.a.createElement("div", {
                        className: "upload_box"
                    }, o.a.createElement("input", {
                        type: "file",
                        className: "blind",
                        id: "logoUpload",
                        onChange: function(e) {
                            var t = e.currentTarget.files[0];
                            n(t)
                        },
                        onClick: function(e) {
                            e.currentTarget.value = ""
                        }
                    }), o.a.createElement("label", {
                        htmlFor: "logoUpload",
                        className: "file_upload"
                    }, m("customize.mobileapp.btn.fileupload"))), o.a.createElement("div", {
                        className: "set_chk_box"
                    }, o.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "chkURLSetting",
                        disabled: !t.customLogoImgUrl,
                        checked: t.customLogoLinkActive,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            a(t.checked)
                        }
                    }), o.a.createElement("label", {
                        htmlFor: "chkURLSetting"
                    }, m("customize.pcweb.connecturl.lbl"))), o.a.createElement("div", {
                        className: "input_box logo_url"
                    }, o.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        title: "URL",
                        placeholder: m("customize.pcweb.includehttpurl.plhd"),
                        disabled: !t.customLogoImgUrl || !t.customLogoLinkActive,
                        value: t.customLogoLinkUrl,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            u(t.value)
                        }
                    }))))), o.a.createElement("h4", null, m("customize.mobileapp.header.iconmenu"), o.a.createElement(C.b, null, o.a.createElement(j.a, {
                        i18nKey: "customize.pcweb.tooltip.iconmenu"
                    }))), o.a.createElement("div", {
                        className: "set_list draggable"
                    }, 0 === t.iconMenus.length ? o.a.createElement("li", {
                        className: "item"
                    }, o.a.createElement("button", {
                        type: "button",
                        className: "btn_add_menu",
                        onClick: S
                    }, m("customize.pcweb.addiconmenu.btn"))) : o.a.createElement("ol", null, o.a.createElement(w.b, null, t.iconMenus.map((function(e, n) {
                        var r = e.id,
                            a = e.menuName,
                            i = e.iconImgUrl,
                            c = e.menuLinkUrl;
                        return o.a.createElement(k, {
                            key: r,
                            id: r,
                            orderNumber: n + 1,
                            menuName: a,
                            menuLinkUrl: c,
                            iconImgUrl: i,
                            renderAddButton: n === t.iconMenus.length - 1 && t.iconMenus.length < 35,
                            onChangeMenuName: h(n),
                            onChangeMenuLinkUrl: E(n),
                            onChangeIconImgFile: N(n),
                            onClickDeleteMenu: L(r),
                            onClickAddMenu: S,
                            onDragStart: I,
                            onDragDropUpper: U("UPPER"),
                            onDragDropUnder: U("UNDER")
                        })
                    }))))), o.a.createElement("p", {
                        className: "lw_note"
                    }, m("customize.pcweb.preview.guide"))))
                };

            function W(e) {
                return function(e) {
                    if (Array.isArray(e)) return $(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || B(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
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
                    if ("string" == typeof e) return $(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                }
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var q = function(e, t, n, r) {
                return new(n || (n = Promise))((function(o, a) {
                    function i(e) {
                        try {
                            u(r.next(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function c(e) {
                        try {
                            u(r.throw(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function u(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(i, c)
                    }
                    u((r = r.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(c.a)().t,
                    t = Object(O.b)().pcWebBlocked,
                    n = Object(h.a)(),
                    a = Y(Object(d.d)(void 0), 3),
                    E = a[0],
                    j = a[1],
                    w = a[2],
                    C = Y(Object(m.a)(E), 2),
                    A = C[0],
                    S = C[1],
                    L = Object(r.useMemo)((function() {
                        return !(!A.added && !A.removed)
                    }), [A]),
                    N = function() {
                        if (E) return E.iconMenus.some((function(e) {
                            return !e.menuName
                        })) ? Object(s.c)((function(t, n) {
                            return {
                                title: e("customize.pcweb.alert.nomenu.tit"),
                                onConfirm: n
                            }
                        })) : E.iconMenus.some((function(e) {
                            return !e.menuLinkUrl
                        })) ? Object(s.c)((function(t, n) {
                            return {
                                title: e("customize.pcweb.alert.nolink.tit"),
                                onConfirm: n
                            }
                        })) : E.iconMenus.some((function(e) {
                            return !e.iconImgUrl
                        })) ? Object(s.c)((function(t, n) {
                            return {
                                title: e("customize.pcweb.alert.noicon.tit"),
                                onConfirm: n
                            }
                        })) : E.customLogoLinkUrl && !Object(v.e)(E.customLogoLinkUrl) || E.iconMenus.some((function(e) {
                            return !Object(v.e)(e.menuLinkUrl)
                        })) ? Object(s.c)((function(t, n) {
                            return {
                                title: e("customize.pcweb.alert.falseurl.tit"),
                                onConfirm: n
                            }
                        })) : E.customLogoLinkActive && !E.customLogoLinkUrl ? Object(s.c)((function(t, n) {
                            return {
                                title: e("customize.pcweb.alert.nourl"),
                                onConfirm: n
                            }
                        })) : void 0
                    };
                return Object(r.useEffect)((function() {
                    Promise.all([u.h.getCustomPCWeb(), u.h.getCustomColors({
                        sendAudit: !1
                    })]).then((function(e) {
                        var t, n, r, o, a, i, c = (t = Y(e, 2), n = t[0], r = t[1], o = n.data, a = o.logoInfo, i = o.iconMenus.map((function(e) {
                            return {
                                id: Object(f.a)(),
                                iconImgUrl: e.iconImgUrl || "",
                                menuLinkUrl: e.menuLinkUrl || "",
                                menuName: e.menuName || ""
                            }
                        })), Object.assign({
                            customLogoImgFile: null,
                            customLogoUseYn: "Y" === a.customLogoUseYn,
                            customLogoImgUrl: a.logoImgUrl || "",
                            customLogoLinkUrl: a.logoLinkUrl || "",
                            customLogoLinkActive: !!a.logoLinkUrl,
                            iconMenus: i
                        }, r.data));
                        w(c), S(c)
                    }))
                }), []), o.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: e("gnb.settings")
                    }],
                    banners: W(t ? [l.b.BLOCK_FREE_PLAN] : [])
                }, o.a.createElement(b.b, {
                    className: "general",
                    taskClassName: i()({
                        ui_freeplus: t
                    }),
                    title: e("customize.pgtit"),
                    guide: "/adm-setcustom-pc-qm",
                    tabs: n,
                    task: o.a.createElement(o.a.Fragment, null, o.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            j({
                                customLogoImgFile: null,
                                customLogoUseYn: !1,
                                customLogoImgUrl: "",
                                customLogoLinkUrl: "",
                                customLogoLinkActive: !1,
                                iconMenus: []
                            })
                        }
                    }, e("common.init")), o.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: !L,
                        onClick: function() {
                            return q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 3, N();
                                        case 3:
                                            return t.next = 5, Object(s.c)((function(t, n) {
                                                return {
                                                    title: e("common.alert.confirmsave.tit"),
                                                    description: e("common.alert.confirmsave.desc.later"),
                                                    onCancel: n,
                                                    onConfirm: t
                                                }
                                            }));
                                        case 5:
                                            return t.next = 7, q(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                var t, n, r;
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            if (L && E) {
                                                                e.next = 2;
                                                                break
                                                            }
                                                            return e.abrupt("return");
                                                        case 2:
                                                            return t = E.customLogoImgFile, e.next = 5, new Promise((function(e) {
                                                                if (t) {
                                                                    var n = Object(g.a)(t, "logoFile");
                                                                    u.h.uploadImage("logo", n).then((function(t) {
                                                                        return e(t.data.photoUrl)
                                                                    }))
                                                                } else e(E.customLogoImgUrl)
                                                            }));
                                                        case 5:
                                                            return n = e.sent, e.next = 8, Promise.all(E.iconMenus.map((function(e, t) {
                                                                return q(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                                    var r, o, a, i, c, l;
                                                                    return regeneratorRuntime.wrap((function(n) {
                                                                        for (;;) switch (n.prev = n.next) {
                                                                            case 0:
                                                                                if (r = e.iconImgFile, o = e.iconImgUrl, a = e.menuLinkUrl, i = e.menuName, r) {
                                                                                    n.next = 3;
                                                                                    break
                                                                                }
                                                                                return n.abrupt("return", {
                                                                                    iconImgUrl: o,
                                                                                    menuLinkUrl: a,
                                                                                    menuName: i,
                                                                                    menuOrder: t + 1
                                                                                });
                                                                            case 3:
                                                                                return c = Object(g.a)(r, "logoFile"), n.next = 6, u.h.uploadImage("menuicon", c);
                                                                            case 6:
                                                                                return l = n.sent, n.abrupt("return", {
                                                                                    iconImgUrl: l.data.photoUrl,
                                                                                    menuLinkUrl: a,
                                                                                    menuName: i,
                                                                                    menuOrder: t + 1
                                                                                });
                                                                            case 8:
                                                                            case "end":
                                                                                return n.stop()
                                                                        }
                                                                    }), n)
                                                                })))
                                                            })));
                                                        case 8:
                                                            return r = e.sent, e.next = 11, u.h.setCustomPCWeb({
                                                                logoInfo: {
                                                                    customLogoUseYn: E.customLogoUseYn ? "Y" : "N",
                                                                    logoImgUrl: n,
                                                                    logoLinkUrl: E.customLogoLinkUrl
                                                                },
                                                                iconMenus: r
                                                            });
                                                        case 11:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 7:
                                            S(), Object(s.c)({
                                                type: "confirm",
                                                title: e("customize.pcweb.alert.savecomplete.tit"),
                                                onConfirm: s.c.close
                                            }), t.next = 15;
                                            break;
                                        case 11:
                                            t.prev = 11, t.t0 = t.catch(0), (n = t.t0.message) && Object(s.c)({
                                                title: e("default.error.msg2"),
                                                description: n,
                                                onConfirm: s.c.close
                                            });
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 11]
                                ])
                            })))
                        }
                    }, e("common.save"))),
                    supportsSmallView: !1,
                    onLeave: function(e) {
                        return q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!L) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(p.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, E && o.a.createElement(z, {
                    data: E,
                    onChangeCustomLogoImgFile: function(t) {
                        return q(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var r, o, a, i, c;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return n.next = 2, Object(g.b)(t);
                                    case 2:
                                        r = n.sent, o = r.type, a = r.name, i = r.byte, c = r.localUrl, o.match(/(png|jpeg|gif|svg\+xml)$/) && a.match(y.a) ? i > 2097152 ? Object(s.c)({
                                            title: e("customize.pcweb.alert.maxsize2"),
                                            onConfirm: s.c.close
                                        }) : j({
                                            customLogoImgFile: t,
                                            customLogoImgUrl: c,
                                            customLogoUseYn: !0
                                        }) : Object(s.c)({
                                            title: e("customize.pcweb.alert.falseextension.tit"),
                                            onConfirm: s.c.close
                                        });
                                    case 5:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    onChangeCustomLogoLinkActive: function(e) {
                        j({
                            customLogoLinkActive: e,
                            customLogoLinkUrl: ""
                        })
                    },
                    onChangeCustomLogoLinkUrl: function(e) {
                        j({
                            customLogoLinkUrl: e
                        })
                    },
                    onChangeIconMenus: function(e) {
                        j({
                            iconMenus: e
                        })
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1189.c035121c7fc2ed0bf9c8.js.map