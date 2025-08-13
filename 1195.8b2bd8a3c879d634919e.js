(window.webpackJsonp = window.webpackJsonp || []).push([
    [1195], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return f
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "e", (function() {
                return x
            })), n.d(t, "d", (function() {
                return S.a
            })), n.d(t, "b", (function() {
                return k.a
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(21),
                i = n.n(c),
                l = n(45),
                s = n(139),
                u = n(1692),
                p = n(1699),
                m = n(142);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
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
            var f = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        c = e.direction,
                        y = e.message,
                        f = e.children,
                        b = Object(s.a)().t,
                        v = Object(p.c)(),
                        g = d(Object(r.useState)(!1), 2),
                        w = g[0],
                        h = g[1],
                        E = Object(r.useRef)(null),
                        _ = Object(r.useRef)(!1),
                        O = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || h(!1)
                            }), 100)
                        },
                        x = l.isMobile ? {
                            onClick: function() {
                                h((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, h(!0)
                            },
                            onMouseLeave: O
                        };
                    return Object(m.e)(E, O), n ? a.a.createElement("div", Object.assign({
                        ref: E,
                        className: i()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, x), f, w && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(c)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(u.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(o.b, {
                        onClick: v
                    }, b("tooltip.fr02"))) : y && a.a.createElement("p", {
                        className: "msg"
                    }, y))) : a.a.createElement(a.a.Fragment, null, f)
                },
                b = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                v = function(e) {
                    var t = e.children,
                        n = e.className;
                    return a.a.createElement("div", {
                        className: n
                    }, t)
                },
                g = function(e) {
                    var t = e.children,
                        n = e.open,
                        o = e.desc,
                        c = e.close,
                        i = e.Tag,
                        l = void 0 === i ? v : i,
                        u = e.className,
                        p = void 0 === u ? "help_box" : u,
                        m = e.shouldShow,
                        d = void 0 !== m && m,
                        y = e.iconClassName,
                        f = void 0 === y ? "ico_help" : y,
                        g = e.iconDesc,
                        w = void 0 === g ? "help" : g,
                        h = e.style,
                        E = void 0 === h ? {} : h,
                        _ = b(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        O = Object(s.a)().t,
                        x = r.Fragment === l ? {} : {
                            className: p
                        },
                        S = Object(r.useRef)(null),
                        k = Object(r.useRef)(null),
                        N = Object(r.useCallback)((function(e) {
                            S.current && S.current.contains(e.target) || k.current && k.current.contains(e.target) || c()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", N),
                            function() {
                                document.body.removeEventListener("click", N)
                            }
                    }), []), a.a.createElement(l, Object.assign({}, x), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: f
                    }, _, {
                        ref: S
                    }), w), t, d && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: E,
                        ref: k
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, o), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, O("common.closetooltip.label.btn")))))
                };

            function w(e) {
                return (w = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function h(e, t) {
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
                        if ("object" != w(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != w(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == w(t) ? t : t + ""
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
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return i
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

            function x() {
                var e = _(Object(r.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? h(Object(n), !0).forEach((function(t) {
                            E(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {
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
            var S = n(1701),
                k = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                c = n.n(o),
                i = n(12),
                l = n.n(i),
                s = n(139),
                u = n(142),
                p = n(37);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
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

            function y(e) {
                var t = e.children,
                    n = e.direction,
                    o = e.useCloseButton,
                    i = void 0 !== o && o,
                    l = e.className,
                    d = void 0 === l ? "" : l,
                    y = e.isDisabled,
                    f = void 0 !== y && y,
                    b = e.initialOpened,
                    v = void 0 !== b && b,
                    g = e.onToggle,
                    w = void 0 === g ? function() {} : g,
                    h = Object(s.a)().t,
                    E = m(Object(r.useState)(v), 2),
                    _ = E[0],
                    O = E[1],
                    x = Object(r.useRef)(),
                    S = Object(u.d)((function(e) {
                        var t = e.target;
                        x.current.contains(t) || O(!1)
                    }));
                return Object(r.useEffect)((function() {
                    w(_)
                }), [_]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: c()("ico_help", {
                        on: _
                    }, d),
                    onClick: Object(p.a)((function(e) {
                        e.stopPropagation(), !f && O((function(e) {
                            return !e
                        }))
                    })),
                    style: f ? {
                        cursor: "default"
                    } : null,
                    ref: x
                }, a.a.createElement("i", {
                    className: "blind"
                }, h("common.help"))), _ && a.a.createElement("div", {
                    className: c()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: S,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, i && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return O(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, h("common.closetooltip.label.btn")))))
            }
            y.propTypes = {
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
                return y
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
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

            function s(e, t, n) {
                var r = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = c(a, 2),
                        i = o[0],
                        u = o[1];
                    n(e[i], u) || (r = null != r ? r : {}, "object" === l(e[i]) && "object" === l(u) ? r[i] = s(e[i], t[i], n) : r[i] = u)
                })), r
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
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
            var y = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = p(n, 2),
                    c = a[0],
                    i = a[1],
                    l = Object(r.useState)(d),
                    m = p(l, 2),
                    y = m[0],
                    f = m[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== u(e) || "object" !== u(c) ? e === c ? void f(d) : void f({
                            added: e,
                            removed: c
                        }) : void f({
                            added: s(c, e, t),
                            removed: s(e, c, t)
                        });
                        i(e)
                    }
                }), [e]);
                var b = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), f(d)
                };
                return [y, b, c]
            }
        },
        1958: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return m
            })), n.d(t, "h", (function() {
                return d
            })), n.d(t, "f", (function() {
                return y
            })), n.d(t, "g", (function() {
                return f
            })), n.d(t, "j", (function() {
                return b
            })), n.d(t, "i", (function() {
                return v
            })), n.d(t, "e", (function() {
                return g
            })), n.d(t, "d", (function() {
                return w
            })), n.d(t, "l", (function() {
                return _
            })), n.d(t, "k", (function() {
                return O
            })), n.d(t, "m", (function() {
                return x
            })), n.d(t, "a", (function() {
                return S.a
            })), n.d(t, "b", (function() {
                return k.a
            })), n.d(t, "n", (function() {
                return Y
            })), n.d(t, "o", (function() {
                return L.a
            })), n.d(t, "p", (function() {
                return F
            }));
            var r = n(0),
                a = n.n(r),
                o = n(10),
                c = n(1692),
                i = n(44),
                l = n(6),
                s = n(84),
                u = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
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
                m = function() {
                    return Object(i.c)({
                        title: o.a.t("accountsecurity.easylogin.quick.alert.tit"),
                        description: o.a.t("accountsecurity.easylogin.quick.alert.desc"),
                        onConfirm: i.c.close
                    })
                },
                d = function() {
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(i.b)({
                                        type: "alert",
                                        title: o.a.t("common.alert.desc.servicenoti")
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                y = function(e) {
                    var t = e.title,
                        n = e.description,
                        r = e.otherLogins;
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", h({
                                        title: t,
                                        children: a.a.createElement("div", {
                                            className: "scroller"
                                        }, a.a.createElement("p", {
                                            className: "desc"
                                        }, n), a.a.createElement("ul", {
                                            className: "lw_note_list"
                                        }, r.map((function(e) {
                                            return a.a.createElement("li", {
                                                key: e
                                            }, e)
                                        }))), a.a.createElement("p", {
                                            className: "infor"
                                        }, o.a.t("accountsecurity.easylogin.alert.desc.update"), a.a.createElement("br", null), a.a.createElement(s.a, {
                                            href: "".concat(l.a.GUIDE_DOCS_URL, "/adm-secacct-hc")
                                        }, o.a.t("accountsecurity.easylogin.alert.link"))))
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                f = function() {
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", h({
                                        title: o.a.t("accountsecurity.easylogin.fido.alert.tit"),
                                        children: a.a.createElement("div", {
                                            className: "scroller"
                                        }, a.a.createElement("p", {
                                            className: "desc"
                                        }, o.a.t("accountsecurity.easylogin.fido.alert.desc01")), a.a.createElement("p", {
                                            className: "desc"
                                        }, o.a.t("accountsecurity.easylogin.fido.alert.desc02")))
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                b = function() {
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(i.b)({
                                        type: "none",
                                        className: "ly_sec_account",
                                        title: o.a.t("accountsecurity.2step.alert.reqnsyc.tit"),
                                        description: [o.a.t("accountsecurity.2step.alert.reqnsyc.desc01"), a.a.createElement(c.a, {
                                            key: "1",
                                            i18nKey: "accountsecurity.2step.alert.reqnsyc.desc02"
                                        }), o.a.t("common.alert.desc.servicenoti")],
                                        children: a.a.createElement("p", null, a.a.createElement(s.a, {
                                            href: "/member/users#download",
                                            className: "link"
                                        }, o.a.t("accountsecurity.2step.alert.reqnsyc.button")))
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                v = function() {
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(i.b)({
                                        type: "none",
                                        className: "ly_sec_account",
                                        title: o.a.t("accountsecurity.2step.alert.req.tit"),
                                        description: [o.a.t("accountsecurity.2step.alert.req.desc01"), o.a.t("accountsecurity.2step.alert.req.desc02"), o.a.t("common.alert.desc.servicenoti")]
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                g = function() {
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(i.b)({
                                        type: "none",
                                        className: "ly_sec_account",
                                        title: o.a.t("accountsecurity.easylogin.appPassword.usealert.tit"),
                                        children: a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, o.a.t("accountsecurity.easylogin.appPassword.usealert.desc")), a.a.createElement("p", null, o.a.t("common.alert.desc.servicenoti")), a.a.createElement("p", null, a.a.createElement(s.a, {
                                            href: "https://docs.worksmobile.com/adm-secacct-expw-use",
                                            className: "link"
                                        }, o.a.t("accountsecurity.easylogin.appPassword.helpcenter"))))
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                w = function() {
                    return u(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.abrupt("return", Object(i.b)({
                                        type: "none",
                                        className: "ly_sec_account",
                                        title: o.a.t("accountsecurity.easylogin.appPassword.cancelalert.tit"),
                                        children: a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, o.a.t("accountsecurity.easylogin.appPassword.cancelalert.desc")), a.a.createElement("p", null, o.a.t("common.alert.desc.servicenoti")), a.a.createElement("p", null, a.a.createElement(s.a, {
                                            href: "https://docs.worksmobile.com/adm-secacct-expw-notuse",
                                            className: "link"
                                        }, o.a.t("accountsecurity.easylogin.appPassword.helpcenter"))))
                                    }));
                                case 1:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };

            function h(e) {
                var t = e.children,
                    n = p(e, ["children"]);
                return u(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                    return regeneratorRuntime.wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return e.abrupt("return", Object(i.c)((function(e, r) {
                                    return Object.assign({
                                        className: "ly_fadein ly_page ly_security_limit_login",
                                        children: a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                                            className: "btn_box"
                                        }, a.a.createElement("button", {
                                            type: "button",
                                            className: "lw_btn",
                                            onClick: r
                                        }, o.a.t("common.cancel")), a.a.createElement("button", {
                                            type: "button",
                                            className: "lw_btn_point",
                                            onClick: e
                                        }, o.a.t("common.confirm"))), t, a.a.createElement("button", {
                                            type: "button",
                                            className: "btn_close",
                                            onClick: r
                                        }, o.a.t("cm_close_btn")))
                                    }, n)
                                })));
                            case 1:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            }
            var E = n(2042),
                _ = function(e) {
                    return l.e ? E.b.GOV_MAX_FAIL.includes(e) ? e : 5 : e
                },
                O = function(e) {
                    return l.e ? E.b.GOV_EXPIRE_DAY.includes(e) ? e : 90 : e
                },
                x = function(e) {
                    return l.e ? E.a : Math.max(E.a, e)
                },
                S = n(2003),
                k = n(2004),
                N = n(1731),
                j = n(1702),
                A = n(216);

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return P(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? P(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function P(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function c(e) {
                        try {
                            l(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            l(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, i)
                    }
                    l((r = r.apply(e, t || [])).next())
                }))
            };

            function Y() {
                var e = this,
                    t = C(Object(A.d)(void 0), 3),
                    n = t[0],
                    a = t[1],
                    o = t[2],
                    c = C(Object(j.a)(n), 2),
                    i = c[0],
                    s = c[1],
                    u = function() {
                        R(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, Promise.all([N.b.getPasswordPolicy(), l.e ? Promise.resolve({
                                            data: {}
                                        }) : N.b.getLoginPolicy(), N.b.getLoginTypePolicy()]);
                                    case 3:
                                        return t = e.sent, n = C(t, 3), r = n[0].data, a = n[1].data, o = n[2].data, e.next = 10, N.b.logViewingAccountSecurity(!0);
                                    case 10:
                                        return e.abrupt("return", Object.assign(Object.assign(Object.assign({}, r), a), o));
                                    case 13:
                                        return e.prev = 13, e.t0 = e.catch(0), e.next = 17, N.b.logViewingAccountSecurity(!1);
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 13]
                            ])
                        }))).then((function(e) {
                            o(e), s(e)
                        }))
                    };
                return Object(r.useEffect)((function() {
                    u()
                }), []), {
                    data: n,
                    mergeData: a,
                    setData: o,
                    reloadData: u,
                    dataChanged: !(!i.added && !i.removed)
                }
            }
            var L = n(2005),
                I = n(4),
                T = n(218),
                D = {
                    twoStepSkip: {
                        isEmptyVisible: !0,
                        visibleProducts: [I.e.CORE, I.e.WORKS, I.e.APPROVAL]
                    },
                    supportTwoStep: {
                        visibleProducts: [I.e.APPROVAL]
                    },
                    pcAppLogin: {
                        isEmptyVisible: !0,
                        visibleProducts: [I.e.CORE, I.e.WORKS, I.e.DRIVE]
                    },
                    line: {
                        visibleProducts: [I.e.CORE, I.e.WORKS, I.e.APPROVAL, I.e.DRIVE]
                    },
                    quick: {
                        isEmptyVisible: !0,
                        visibleProducts: [I.e.CORE, I.e.WORKS, I.e.APPROVAL]
                    },
                    fido: {
                        isEmptyVisible: !0,
                        visibleProducts: [I.e.CORE, I.e.WORKS, I.e.APPROVAL]
                    }
                },
                F = function() {
                    return Object(T.c)({
                        visibleInfo: D
                    })
                }
        },
        2003: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                c = n.n(o),
                i = n(7),
                l = n(1708),
                s = n(1700),
                u = n(37);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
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
                var t = e.label,
                    n = e.tooltip,
                    o = e.canExpand,
                    m = void 0 === o || o,
                    d = e.disabled,
                    y = void 0 !== d && d,
                    f = e.children,
                    b = p(Object(r.useState)(!1), 2),
                    v = b[0],
                    g = b[1],
                    w = Object(i.isArray)(n) ? n : [n],
                    h = Object(r.useMemo)((function() {
                        if (!y && m) return function() {
                            return g((function(e) {
                                return !e
                            }))
                        }
                    }), [y]);
                return a.a.createElement("div", {
                    className: c()("lw_tr", {
                        expanded: v,
                        ui_freeplus: y
                    }),
                    onClick: h
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, t, n && a.a.createElement(s.d, {
                    useCloseButton: !0
                }, w.map((function(e) {
                    return a.a.createElement("p", {
                        key: e,
                        className: "msg"
                    }, e)
                }))), " ", y && a.a.createElement(l.b, null)), a.a.createElement("div", {
                    className: "lw_td"
                }, h && a.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: Object(u.b)(h)
                }), f))
            }
        },
        2004: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(144);
            t.a = function(e) {
                var t = e.value,
                    n = e.checked,
                    r = e.onChange,
                    c = e.children,
                    i = e.disabled,
                    l = void 0 !== i && i,
                    s = Object(o.b)();
                return a.a.createElement(a.a.Fragment, null, t && a.a.createElement("span", {
                    className: "status"
                }, t), a.a.createElement("div", {
                    className: "option_box"
                }, a.a.createElement("div", {
                    className: "toggle"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: s,
                    checked: n,
                    onChange: r,
                    disabled: l
                }), a.a.createElement("label", {
                    htmlFor: s
                })), c))
            }
        },
        2005: function(e, t, n) {
            "use strict";
            var r = n(1708),
                a = n(4),
                o = {
                    password: {
                        type: r.d.ALL_FREE
                    },
                    twoStep: {
                        type: r.d.ALL_FREE
                    },
                    supportTwoStep: {
                        type: r.d.ALL_FREE
                    },
                    pcAppLogin: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.DRIVE]
                    },
                    webConcurrentSessionLimit: {
                        type: r.d.ALL_FREE
                    },
                    loginSessionTime: {
                        type: r.d.ALL_FREE
                    },
                    quick: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL, a.e.AISTUDIO]
                    },
                    fido: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL, a.e.AISTUDIO]
                    },
                    passwordMaxFailCount: {
                        type: r.d.ALL_FREE
                    }
                };
            t.a = function() {
                return Object(r.e)({
                    freePlanInfo: o
                })
            }
        },
        2042: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return o
            }));
            var r = n(6),
                a = {
                    MAX_FAIL: [0, 3, 4, 5, 6, 7, 8, 9, 10],
                    GOV_MAX_FAIL: [3, 4, 5],
                    EXPIRE_DAY: [0, 30, 60, 90, 180, 365],
                    GOV_EXPIRE_DAY: [30, 60, 90],
                    REUSE_DENY: [0, 1, 2, 3, 4, 5]
                },
                o = r.e ? 9 : 8
        },
        2621: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return ge
            }));
            var r, a, o = n(0),
                c = n.n(o),
                i = n(139),
                l = n(1731),
                s = n(1699),
                u = n(44),
                p = n(6),
                m = n(15),
                d = n(175),
                y = n(1693),
                f = n(216),
                b = n(1697),
                v = n(1698),
                g = n(214),
                w = n(10),
                h = n(84),
                E = n(1958),
                _ = n(2042),
                O = function(e) {
                    var t = e.data,
                        n = e.onChange,
                        r = e.title,
                        a = Object(i.a)().t,
                        o = Object(E.o)().isFreePlan,
                        l = Object(E.l)(t),
                        s = function(e) {
                            n(parseInt(e.target.value, 10))
                        };
                    return c.a.createElement(E.a, {
                        label: null != r ? r : a("accountsecurity.pwpolicy.logintry.lbl"),
                        tooltip: a("accountsecurity.pwpolicy.logintry.tooltip"),
                        disabled: o("passwordMaxFailCount")
                    }, p.e ? c.a.createElement(c.a.Fragment, null, c.a.createElement("span", {
                        className: "status"
                    }, a("accountsecurity.pwpolicy.logintry.opn.lbl", {
                        n: l
                    })), c.a.createElement("div", {
                        className: "option_box"
                    }, c.a.createElement("div", {
                        className: "selectbox"
                    }, c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_login_limit",
                        className: "lw_selectbox_label"
                    }, a("accountsecurity.pwpolicy.logintry.opn.lbl", {
                        n: l
                    })), c.a.createElement("select", {
                        id: "selectbox_login_limit",
                        className: "lw_selectbox_source",
                        value: l,
                        onChange: s,
                        onClick: function(e) {
                            return e.stopPropagation()
                        }
                    }, _.b.GOV_MAX_FAIL.map((function(e) {
                        return c.a.createElement("option", {
                            key: e,
                            value: e
                        }, a("accountsecurity.pwpolicy.logintry.opn.lbl", {
                            n: e
                        }))
                    }))))))) : c.a.createElement(E.b, {
                        value: 0 === l ? a("accountsecurity.pwpolicy.logintry.opn.none") : a("accountsecurity.pwpolicy.logintry.opn.lbl", {
                            n: l
                        }),
                        checked: 0 !== l,
                        onChange: function() {
                            n(0 === l ? 3 : 0)
                        }
                    }, 0 !== l && c.a.createElement("div", {
                        className: "selectbox"
                    }, c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_login_limit",
                        className: "lw_selectbox_label"
                    }, 0 === l ? a("accountsecurity.pwpolicy.logintry.opn.none") : a("accountsecurity.pwpolicy.logintry.opn.lbl", {
                        n: l
                    })), c.a.createElement("select", {
                        id: "selectbox_login_limit",
                        className: "lw_selectbox_source",
                        value: l,
                        onChange: s,
                        onClick: function(e) {
                            return e.stopPropagation()
                        }
                    }, _.b.MAX_FAIL.map((function(e) {
                        return c.a.createElement("option", {
                            key: e,
                            value: e
                        }, 0 === e ? a("accountsecurity.pwpolicy.logintry.opn.none") : a("accountsecurity.pwpolicy.logintry.opn.lbl", {
                            n: e
                        }))
                    })))))))
                },
                x = 0,
                S = 60,
                k = 1800,
                N = 3600,
                j = 7200,
                A = 14400,
                C = 21600,
                P = 43200,
                R = 86400,
                Y = 86400,
                L = 604800,
                I = 1209600,
                T = 2592e3,
                D = 15552e3,
                F = 31536e3;

            function U(e) {
                return (U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function V(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != U(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != U(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == U(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var K = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                X = p.a.WP_USER_URL,
                B = "".concat(X, "/two-factor"),
                H = {
                    0: w.a.t("accountsecurity.loginpolicy.simultaneousaccess.opn.nolimit"),
                    2: w.a.t("accountsecurity.loginpolicy.simultaneousaccess.opn.2"),
                    4: w.a.t("accountsecurity.loginpolicy.simultaneousaccess.opn.4")
                },
                $ = (V(r = {}, x, w.a.t("accountsecurity.loginpolicy.idlesession.opn.nolimit")), V(r, k, w.a.t("accountsecurity.loginpolicy.idlesession.opn.30min")), V(r, N, w.a.t("accountsecurity.loginpolicy.idlesession.opn.1hr")), V(r, j, w.a.t("accountsecurity.loginpolicy.idlesession.opn.2hr")), V(r, A, w.a.t("accountsecurity.loginpolicy.idlesession.opn.4hr")), V(r, C, w.a.t("accountsecurity.loginpolicy.idlesession.opn.6hr")), V(r, P, w.a.t("accountsecurity.loginpolicy.idlesession.opn.12hr")), V(r, R, w.a.t("accountsecurity.loginpolicy.idlesession.opn.24hr")), V(r, L, w.a.t("accountsecurity.loginpolicy.idlesession.opn.7day")), V(r, I, w.a.t("accountsecurity.loginpolicy.idlesession.opn.14day")), V(r, T, w.a.t("accountsecurity.loginpolicy.idlesession.opn.30day")), r),
                G = (V(a = {}, T, w.a.t("mobilesecurity.restriction.timeout.opn.30d")), V(a, D, w.a.t("mobilesecurity.restriction.timeout.opn.180d")), V(a, F, w.a.t("mobilesecurity.restriction.timeout.opn.1yr")), a),
                W = function(e, t) {
                    return void 0 === t ? "" : "web" === e ? $[t] : G[t]
                },
                J = function(e) {
                    var t, n, r, a, o, l, s, u, d, y, f, b, v, w = e.data,
                        _ = e.mergeData,
                        x = Object(i.a)().t,
                        S = Object(m.e)().data,
                        k = S.domainSyncConfig,
                        N = S.gsaasProducts,
                        j = S.product,
                        A = S.accessPolicyStatus,
                        C = S.domainId,
                        P = Object(E.o)().isFreePlan,
                        R = Object(E.p)().isVisible,
                        Y = Object(h.b)(),
                        L = {
                            twoStep: "IN_USE" !== A,
                            twoStepSkip: !k.ssoUse && R("twoStepSkip"),
                            supportTwoStep: R("supportTwoStep"),
                            appPassword: p.f && k.ssoUse && (j.isAdvanced || j.isBasic || j.isPremium || N.hasCoreStandard),
                            pcAppLogin: R("pcAppLogin"),
                            webConcurrentSessionLimit: p.f && !k.ssoUse,
                            loginSessionTime: !k.ssoUse
                        };
                    return p.e ? null : c.a.createElement(c.a.Fragment, null, c.a.createElement("h4", {
                        className: "sub_title"
                    }, x("accountsecurity.loginpolicy.header")), c.a.createElement("div", {
                        className: "lw_table tb_security"
                    }, L.twoStep && c.a.createElement(E.a, {
                        label: x("accountsecurity.2step.lbl"),
                        tooltip: [x("accountsecurity.2step.alert.req.tooltip01"), x("accountsecurity.2step.alert.req.tooltip02")],
                        disabled: P("twoStep")
                    }, c.a.createElement("span", {
                        className: "status"
                    }, "Y" === w.twoStepYn ? x("accountsecurity.2step.opn.req") : x("accountsecurity.2step.opn.opt")), c.a.createElement("div", {
                        className: "option_box"
                    }, c.a.createElement("div", {
                        className: "radio"
                    }, c.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "set_login",
                        id: "set_login01",
                        checked: "Y" === w.twoStepYn,
                        onChange: function() {
                            return K(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!k.userSync) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 3, Object(E.j)();
                                        case 3:
                                            e.next = 7;
                                            break;
                                        case 5:
                                            return e.next = 7, Object(E.i)();
                                        case 7:
                                            _({
                                                twoStepYn: "Y"
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), c.a.createElement("label", {
                        htmlFor: "set_login01"
                    }, x("accountsecurity.2step.opn.req"))), c.a.createElement("div", {
                        className: "radio"
                    }, c.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "set_login",
                        id: "set_login02",
                        checked: "N" === w.twoStepYn,
                        onChange: function() {
                            return _({
                                twoStepYn: "N"
                            })
                        }
                    }), c.a.createElement("label", {
                        htmlFor: "set_login02"
                    }, x("accountsecurity.2step.opn.opt"))), (L.twoStepSkip || L.supportTwoStep) && c.a.createElement("div", {
                        className: "condition_option"
                    }, L.twoStepSkip && c.a.createElement(c.a.Fragment, null, c.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "set_login03",
                        checked: "Y" === w.twoStepSkipYn,
                        onChange: function() {
                            _({
                                twoStepSkipYn: "Y" === w.twoStepSkipYn ? "N" : "Y"
                            })
                        },
                        disabled: "N" === w.fidoYn
                    }), c.a.createElement("label", {
                        htmlFor: "set_login03"
                    }, x("accountsecurity.2step.opn.skipfido"))), L.supportTwoStep && c.a.createElement("p", {
                        className: "lw_note"
                    }, x("accountsecurity.2step.workplace.desc"), " ", c.a.createElement(g.b, {
                        className: "link",
                        onClick: function() {
                            return Y.open("".concat(B, "?domainId=").concat(C))
                        }
                    }, x("accountsecurity.2step.workplace.link")))))), L.pcAppLogin && c.a.createElement(E.a, {
                        label: x("accountsecurity.easylogin.keep.lbl"),
                        tooltip: x("accountsecurity.easylogin.keep.tooltip"),
                        disabled: P("pcAppLogin")
                    }, c.a.createElement(E.b, {
                        value: "Y" === w.pcAppLoginYn ? x("common.opn.allow") : x("common.opn.notallow"),
                        checked: "Y" === w.pcAppLoginYn,
                        onChange: function() {
                            return K(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if ("Y" !== w.pcAppLoginYn) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 3, Object(E.h)();
                                        case 3:
                                            _({
                                                pcAppLoginYn: "N"
                                            });
                                        case 4:
                                            "N" === w.pcAppLoginYn && _({
                                                pcAppLoginYn: "Y"
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), L.webConcurrentSessionLimit && c.a.createElement(E.a, {
                        label: x("accountsecurity.loginpolicy.simultaneousaccess.lbl"),
                        tooltip: x("accountsecurity.loginpolicy.simultaneousaccess.tooltip"),
                        disabled: P("webConcurrentSessionLimit")
                    }, c.a.createElement(E.b, {
                        value: H[null !== (n = null === (t = w.concurrentSessionLimit) || void 0 === t ? void 0 : t.web) && void 0 !== n ? n : ""],
                        checked: 0 !== (null === (r = w.concurrentSessionLimit) || void 0 === r ? void 0 : r.web),
                        onChange: function() {
                            var e;
                            _({
                                concurrentSessionLimit: {
                                    web: 0 === (null === (e = w.concurrentSessionLimit) || void 0 === e ? void 0 : e.web) ? 2 : 0
                                }
                            })
                        }
                    }, 0 !== (null === (a = w.concurrentSessionLimit) || void 0 === a ? void 0 : a.web) && c.a.createElement("div", {
                        className: "selectbox"
                    }, c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_connect_same_time",
                        className: "lw_selectbox_label"
                    }, H[null !== (l = null === (o = w.concurrentSessionLimit) || void 0 === o ? void 0 : o.web) && void 0 !== l ? l : ""]), c.a.createElement("select", {
                        id: "selectbox_connect_same_time",
                        className: "lw_selectbox_source",
                        value: null === (s = w.concurrentSessionLimit) || void 0 === s ? void 0 : s.web,
                        onChange: function(e) {
                            var t = parseInt(e.target.value, 10);
                            _({
                                concurrentSessionLimit: {
                                    web: t
                                }
                            })
                        },
                        onClick: function(e) {
                            return e.stopPropagation()
                        }
                    }, Object.entries(H).map((function(e) {
                        var t = M(e, 2),
                            n = t[0],
                            r = t[1];
                        return c.a.createElement("option", {
                            key: n,
                            value: n
                        }, r)
                    }))))))), L.loginSessionTime && c.a.createElement(E.a, {
                        label: x("accountsecurity.loginpolicy.idlesession.lbl"),
                        tooltip: x("accountsecurity.loginpolicy.idlesession.tooltip"),
                        disabled: P("loginSessionTime")
                    }, c.a.createElement("span", {
                        className: "status"
                    }, x("accountsecurity.loginpolicy.idlesession.clientweb.lbl"), " ", c.a.createElement("em", {
                        className: "positive"
                    }, W("web", null === (u = w.loginSessionTime) || void 0 === u ? void 0 : u.web))), c.a.createElement("span", {
                        className: "status"
                    }, x("accountsecurity.loginpolicy.idlesession.clientapp.lbl"), " ", c.a.createElement("em", {
                        className: "positive"
                    }, W("mobileApp", null === (d = w.loginSessionTime) || void 0 === d ? void 0 : d.mobileApp))), c.a.createElement("div", {
                        className: "option_box"
                    }, c.a.createElement("div", {
                        className: "item"
                    }, c.a.createElement("div", {
                        className: "txt"
                    }, x("accountsecurity.loginpolicy.idlesession.clientweb.lbl")), c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_id01",
                        className: "lw_selectbox_label"
                    }, W("web", null === (y = w.loginSessionTime) || void 0 === y ? void 0 : y.web)), c.a.createElement("select", {
                        id: "selectbox_id01",
                        className: "lw_selectbox_source",
                        value: null === (f = w.loginSessionTime) || void 0 === f ? void 0 : f.web,
                        onChange: function(e) {
                            var t = e.target.value;
                            _({
                                loginSessionTime: {
                                    web: parseInt(t, 10)
                                }
                            })
                        },
                        onClick: function(e) {
                            return e.stopPropagation()
                        }
                    }, Object.entries($).map((function(e) {
                        var t = M(e, 2),
                            n = t[0],
                            r = t[1];
                        return c.a.createElement("option", {
                            key: n,
                            value: n
                        }, r)
                    }))))), c.a.createElement("div", {
                        className: "item"
                    }, c.a.createElement("div", {
                        className: "txt"
                    }, x("accountsecurity.loginpolicy.idlesession.clientapp.lbl")), c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_id02",
                        className: "lw_selectbox_label"
                    }, W("mobileApp", null === (b = w.loginSessionTime) || void 0 === b ? void 0 : b.mobileApp)), c.a.createElement("select", {
                        id: "selectbox_id02",
                        className: "lw_selectbox_source",
                        value: null === (v = w.loginSessionTime) || void 0 === v ? void 0 : v.mobileApp,
                        onChange: function(e) {
                            var t = e.target.value;
                            _({
                                loginSessionTime: {
                                    mobileApp: parseInt(t, 10)
                                }
                            })
                        },
                        onClick: function(e) {
                            return e.stopPropagation()
                        }
                    }, Object.entries(G).map((function(e) {
                        var t = M(e, 2),
                            n = t[0],
                            r = t[1];
                        return c.a.createElement("option", {
                            key: n,
                            value: n
                        }, r)
                    }))))))), L.appPassword && c.a.createElement(E.a, {
                        label: x("accountsecurity.easylogin.appPassword.lbl"),
                        tooltip: [x("accountsecurity.easylogin.appPassword.tooltip"), c.a.createElement(h.a, {
                            href: "https://docs.worksmobile.com/adm-secacct-expw-tt"
                        }, x("accountsecurity.easylogin.appPassword.helpcenter"))]
                    }, c.a.createElement(E.b, {
                        value: "Y" === w.appPasswordUseYn ? x("common.opn.allow") : x("common.opn.notallow"),
                        checked: "Y" === w.appPasswordUseYn,
                        onChange: function() {
                            return K(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if ("Y" !== w.appPasswordUseYn) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 3, Object(E.d)();
                                        case 3:
                                            _({
                                                appPasswordUseYn: "N"
                                            });
                                        case 4:
                                            if ("N" !== w.appPasswordUseYn) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.next = 7, Object(E.e)();
                                        case 7:
                                            _({
                                                appPasswordUseYn: "Y"
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), L.appPassword && "Y" === w.appPasswordUseYn && c.a.createElement(O, {
                        title: x("accountsecurity.easylogin.appPasswordLogintry.lbl"),
                        data: w.passwordMaxFailCount,
                        onChange: function(e) {
                            return _({
                                passwordMaxFailCount: e
                            })
                        }
                    })))
                },
                z = n(1692),
                Q = n(53);

            function Z(e) {
                return function(e) {
                    if (Array.isArray(e)) return ee(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ee(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ee(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var te = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                ne = function(e) {
                    return "Y" === e ? w.a.t("accountsecurity.easylogin.opn.allow") : w.a.t("accountsecurity.easylogin.opn.notallow")
                },
                re = function(e) {
                    var t = e.data,
                        n = e.mergeData,
                        r = Object(i.a)().t,
                        a = Object(m.e)().data,
                        o = a.domainSyncConfig,
                        l = a.product,
                        s = a.accessPolicyStatus,
                        u = Object(E.o)().isFreePlan,
                        d = Object(E.p)().isVisible,
                        y = {
                            phone: !o.ssoUse,
                            naver: "naver" === Q.a.TARGET && !o.ssoUse,
                            line: !p.e && !o.ssoUse && d("line"),
                            fido: !o.ssoUse && d("fido"),
                            quick: !p.e && "IN_USE" !== s && d("quick")
                        };
                    return Object.values(y).some(Boolean) ? c.a.createElement(c.a.Fragment, null, c.a.createElement("h4", {
                        className: "sub_title"
                    }, r("accountsecurity.easylogin.header")), c.a.createElement("div", {
                        className: "lw_table tb_security"
                    }, y.phone && c.a.createElement(c.a.Fragment, null, c.a.createElement(E.a, {
                        label: r("accountsecurity.easylogin.phone.lbl"),
                        tooltip: r("accountsecurity.easylogin.phone.tooltip")
                    }, c.a.createElement(E.b, {
                        value: ne(t.phoneYn),
                        checked: "Y" === t.phoneYn,
                        onChange: function() {
                            return te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (a = {
                                                    title: r("accountsecurity.easylogin.phone.alert.tit"),
                                                    description: r("accountsecurity.easylogin.phone.alert.desc"),
                                                    otherLogins: [r("accountsecurity.easylogin.alert.desc.default.id")].concat(Z(y.naver ? [r("accountsecurity.easylogin.alert.desc.default.naver")] : []), Z(y.line ? [r("accountsecurity.easylogin.alert.desc.default.line")] : []))
                                                }, "Y" !== t.phoneYn) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 4, Object(E.f)(a);
                                        case 4:
                                            n({
                                                phoneYn: "N"
                                            });
                                        case 5:
                                            if ("N" !== t.phoneYn) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 8, Object(E.h)();
                                        case 8:
                                            n({
                                                phoneYn: "Y"
                                            });
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), y.naver && c.a.createElement(E.a, {
                        label: r("accountsecurity.easylogin.alert.desc.default.naver"),
                        tooltip: r("accountsecurity.easylogin.naver.tooltip")
                    }, c.a.createElement(E.b, {
                        value: ne(t.naverYn),
                        checked: "Y" === t.naverYn,
                        onChange: function() {
                            return te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (a = {
                                                    title: r("accountsecurity.easylogin.naver.cancelalert.tit"),
                                                    description: r("accountsecurity.easylogin.naver.cancelalert.desc"),
                                                    otherLogins: [r("accountsecurity.easylogin.alert.desc.default.id"), r("accountsecurity.easylogin.alert.desc.default.phone")].concat(Z(y.line ? [r("accountsecurity.easylogin.alert.desc.default.line")] : []))
                                                }, "Y" !== t.naverYn) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 4, Object(E.f)(a);
                                        case 4:
                                            n({
                                                naverYn: "N"
                                            });
                                        case 5:
                                            if ("N" !== t.naverYn) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 8, Object(E.h)();
                                        case 8:
                                            n({
                                                naverYn: "Y"
                                            });
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), y.line && c.a.createElement(E.a, {
                        label: r("accountsecurity.easylogin.line.lbl"),
                        tooltip: r("accountsecurity.easylogin.line.tooltip")
                    }, c.a.createElement(E.b, {
                        value: ne(t.lineYn),
                        checked: "Y" === t.lineYn,
                        onChange: function() {
                            return te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (a = {
                                                    title: r("accountsecurity.easylogin.line.alert.tit"),
                                                    description: r("accountsecurity.easylogin.line.alert.desc"),
                                                    otherLogins: [r("accountsecurity.easylogin.alert.desc.default.id"), r("accountsecurity.easylogin.alert.desc.default.phone")].concat(Z(y.naver ? [r("accountsecurity.easylogin.alert.desc.default.naver")] : []))
                                                }, "Y" !== t.lineYn) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 4, Object(E.f)(a);
                                        case 4:
                                            n({
                                                lineYn: "N"
                                            });
                                        case 5:
                                            if ("N" !== t.lineYn) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 8, Object(E.h)();
                                        case 8:
                                            n({
                                                lineYn: "Y"
                                            });
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }))), y.fido && c.a.createElement(E.a, {
                        label: r("accountsecurity.easylogin.fido.lbl"),
                        tooltip: c.a.createElement(z.a, {
                            i18nKey: "accountsecurity.easylogin.fido.tooltip"
                        }),
                        disabled: u("fido")
                    }, c.a.createElement(E.b, {
                        value: ne(t.fidoYn),
                        checked: "Y" === t.fidoYn,
                        onChange: function() {
                            return te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if ("Y" !== t.fidoYn) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 3, Object(E.g)();
                                        case 3:
                                            n({
                                                fidoYn: "N"
                                            });
                                        case 4:
                                            if ("N" !== t.fidoYn) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.next = 7, Object(E.h)();
                                        case 7:
                                            n({
                                                fidoYn: "Y"
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: l.isFree
                    })), y.quick && c.a.createElement(E.a, {
                        label: r("accountsecurity.easylogin.quick.lbl"),
                        tooltip: r("accountsecurity.easylogin.quick.tooltip"),
                        disabled: u("quick")
                    }, c.a.createElement(E.b, {
                        value: ne(t.quickYn),
                        checked: "Y" === t.quickYn,
                        onChange: function() {
                            return te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if ("Y" === t.quickYn && n({
                                                    quickYn: "N"
                                                }), "N" !== t.quickYn || o.ssoUse) {
                                                e.next = 4;
                                                break
                                            }
                                            return Object(E.c)(), e.abrupt("return");
                                        case 4:
                                            if ("N" !== t.quickYn || !o.ssoUse) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.next = 7, Object(E.h)();
                                        case 7:
                                            n({
                                                quickYn: "Y"
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, c.a.createElement("p", {
                        className: "lw_note_list_head"
                    }, r("accountsecurity.easylogin.quick.desc01"), c.a.createElement("br", null), r("accountsecurity.easylogin.quick.desc04")))))) : null
                },
                ae = n(31),
                oe = n(28),
                ce = n(37),
                ie = n(2003),
                le = n(2004),
                se = n(2005),
                ue = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                pe = p.a.AUTH_URL,
                me = p.a.ADMIN_URL,
                de = function(e) {
                    var t = e.data,
                        n = e.mergeData,
                        r = Object(i.a)().t,
                        a = Object(ae.h)(),
                        o = Object(h.b)(),
                        s = Object(m.e)().data,
                        d = s.domainSyncConfig,
                        y = s.domainId,
                        f = Object(se.a)().isFreePlan,
                        b = function() {
                            n({
                                passwordType: t.passwordType === l.a.ALPHABETIC_NUMERIC ? l.a.ALPHABETIC_NUMERIC_SPECTIAL : l.a.ALPHABETIC_NUMERIC
                            })
                        },
                        v = Object(E.k)(t.passwordExpireDay),
                        g = Object(E.m)(t.passwordMinLength);
                    return d.ssoUse ? null : c.a.createElement(c.a.Fragment, null, c.a.createElement("h4", {
                        className: "sub_title"
                    }, r("accountsecurity.pwpolicy.header")), c.a.createElement("div", {
                        className: "lw_table tb_security"
                    }, !p.e && c.a.createElement(ie.a, {
                        label: r("accountsecurity.pwpolicy.format.lbl"),
                        disabled: f("password")
                    }, c.a.createElement("span", {
                        className: "status"
                    }, t.passwordType === l.a.ALPHABETIC_NUMERIC ? r("accountsecurity.pwpolicy.format.opn.charnum") : r("accountsecurity.pwpolicy.format.opn.charnumsym")), c.a.createElement("div", {
                        className: "option_box"
                    }, c.a.createElement("div", {
                        className: "radio"
                    }, c.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "pw_rule",
                        id: "pw_rule_radio1",
                        checked: t.passwordType === l.a.ALPHABETIC_NUMERIC,
                        onChange: b
                    }), c.a.createElement("label", {
                        htmlFor: "pw_rule_radio1"
                    }, r("accountsecurity.pwpolicy.format.opn.charnum"))), c.a.createElement("div", {
                        className: "radio"
                    }, c.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "pw_rule",
                        id: "pw_rule_radio2",
                        checked: t.passwordType === l.a.ALPHABETIC_NUMERIC_SPECTIAL,
                        onChange: b
                    }), c.a.createElement("label", {
                        htmlFor: "pw_rule_radio2"
                    }, r("accountsecurity.pwpolicy.format.opn.charnumsym"))))), !p.e && c.a.createElement(ie.a, {
                        label: r("accountsecurity.pwpolicy.length.lbl"),
                        disabled: f("password")
                    }, c.a.createElement("span", {
                        className: "status"
                    }, r("accountsecurity.pwpolicy.length.opn.min"), " ", "".concat(g).concat(r("accountsecurity.pwpolicy.length.opn.max"))), c.a.createElement("div", {
                        className: "option_box"
                    }, c.a.createElement("div", {
                        className: "character_limit"
                    }, c.a.createElement("span", {
                        className: "text"
                    }, r("accountsecurity.pwpolicy.length.opn.min"), " "), c.a.createElement("span", {
                        className: "counter"
                    }, c.a.createElement("button", {
                        type: "button",
                        className: "minus",
                        disabled: t.passwordMinLength <= _.a,
                        onClick: function(e) {
                            e.stopPropagation(), n({
                                passwordMinLength: t.passwordMinLength - 1
                            })
                        }
                    }, c.a.createElement("i", {
                        className: "blind"
                    }, "글자수 감소")), c.a.createElement("em", {
                        className: "count"
                    }, g), c.a.createElement("button", {
                        type: "button",
                        className: "plus",
                        disabled: t.passwordMinLength >= 20,
                        onClick: function(e) {
                            e.stopPropagation(), n({
                                passwordMinLength: t.passwordMinLength + 1
                            })
                        }
                    }, c.a.createElement("i", {
                        className: "blind"
                    }, "글자수 증가"))), c.a.createElement("span", {
                        className: "text"
                    }, " ", r("accountsecurity.pwpolicy.length.opn.max"))))), c.a.createElement(ie.a, {
                        label: r("accountsecurity.pwpolicy.expire.lbl"),
                        disabled: f("password")
                    }, p.e ? c.a.createElement(c.a.Fragment, null, c.a.createElement("span", {
                        className: "status"
                    }, r("accountsecurity.pwpolicy.expire.opn.d".concat(v))), c.a.createElement("div", {
                        className: "option_box"
                    }, c.a.createElement("div", {
                        className: "selectbox"
                    }, c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_pw_expiration",
                        className: "lw_selectbox_label"
                    }, r("accountsecurity.pwpolicy.expire.opn.d".concat(v))), c.a.createElement("select", {
                        id: "selectbox_pw_expiration",
                        className: "lw_selectbox_source",
                        value: v,
                        onChange: function(e) {
                            var t = parseInt(e.target.value, 10);
                            n({
                                passwordExpireDay: t
                            })
                        },
                        onClick: function(e) {
                            return e.stopPropagation()
                        }
                    }, _.b.GOV_EXPIRE_DAY.map((function(e) {
                        return c.a.createElement("option", {
                            key: e,
                            value: e,
                            selected: e === v
                        }, r("accountsecurity.pwpolicy.expire.opn.d".concat(e)))
                    }))))))) : c.a.createElement(le.a, {
                        value: r(0 === v ? "accountsecurity.pwpolicy.expire.opn.none" : "accountsecurity.pwpolicy.expire.opn.d".concat(v)),
                        checked: 0 !== v,
                        onChange: function() {
                            n({
                                passwordExpireDay: 0 === v ? 30 : 0
                            })
                        }
                    }, 0 !== v && c.a.createElement("div", {
                        className: "selectbox"
                    }, c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_pw_expiration",
                        className: "lw_selectbox_label"
                    }, r("accountsecurity.pwpolicy.expire.opn.d".concat(v))), c.a.createElement("select", {
                        id: "selectbox_pw_expiration",
                        className: "lw_selectbox_source",
                        value: v,
                        onChange: function(e) {
                            var t = parseInt(e.target.value, 10);
                            n({
                                passwordExpireDay: t
                            })
                        },
                        onClick: function(e) {
                            e.stopPropagation()
                        }
                    }, _.b.EXPIRE_DAY.map((function(e) {
                        return c.a.createElement("option", {
                            key: e,
                            value: e,
                            selected: e === v
                        }, r(0 === e ? "accountsecurity.pwpolicy.logintry.opn.none" : "accountsecurity.pwpolicy.expire.opn.d".concat(e)))
                    }))))))), c.a.createElement(ie.a, {
                        label: r("accountsecurity.pwpolicy.reuse.lbl"),
                        disabled: f("password")
                    }, c.a.createElement(le.a, {
                        value: 0 === t.passwordReuseDenyCount ? r("accountsecurity.pwpolicy.reuse.opn.none") : r("accountsecurity.pwpolicy.reuse.opn.lbl", {
                            n: t.passwordReuseDenyCount
                        }),
                        checked: 0 !== t.passwordReuseDenyCount,
                        onChange: function() {
                            n({
                                passwordReuseDenyCount: 0 === t.passwordReuseDenyCount ? 1 : 0
                            })
                        }
                    }, 0 !== t.passwordReuseDenyCount && c.a.createElement("div", {
                        className: "selectbox"
                    }, c.a.createElement("div", {
                        className: "lw_selectbox"
                    }, c.a.createElement("label", {
                        htmlFor: "selectbox_pw_limit",
                        className: "lw_selectbox_label"
                    }, 0 === t.passwordReuseDenyCount ? r("accountsecurity.pwpolicy.reuse.opn.none") : r("accountsecurity.pwpolicy.reuse.opn.lbl", {
                        n: t.passwordReuseDenyCount
                    })), c.a.createElement("select", {
                        id: "selectbox_pw_limit",
                        className: "lw_selectbox_source",
                        value: t.passwordReuseDenyCount,
                        onChange: function(e) {
                            n({
                                passwordReuseDenyCount: parseInt(e.target.value, 10)
                            })
                        },
                        onClick: function(e) {
                            e.stopPropagation()
                        }
                    }, _.b.REUSE_DENY.map((function(e) {
                        return c.a.createElement("option", {
                            key: e,
                            value: e
                        }, 0 === e ? r("accountsecurity.pwpolicy.reuse.opn.none") : r("accountsecurity.pwpolicy.reuse.opn.lbl", {
                            n: e
                        }))
                    }))))))), c.a.createElement(O, {
                        data: t.passwordMaxFailCount,
                        onChange: function(e) {
                            n({
                                passwordMaxFailCount: e
                            })
                        }
                    }), c.a.createElement(ie.a, {
                        label: r("accountsecurity.pwpolicy.bulkreset.lbl"),
                        tooltip: r("accountsecurity.pwpolicy.bulkreset.tooltip"),
                        disabled: f("password"),
                        canExpand: !1
                    }, c.a.createElement("span", {
                        className: "status"
                    }, r("accountsecurity.pwpolicy.bulkreset.desc")), c.a.createElement("button", {
                        type: "button",
                        className: "btn_setting",
                        onClick: function() {
                            return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(u.e)((function(e, t) {
                                                return {
                                                    title: r("accountsecurity.pwpolicy.bulkreset.resetalert.tit"),
                                                    description: c.a.createElement(c.a.Fragment, null, c.a.createElement("div", {
                                                        className: "lwds_paragraph"
                                                    }, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc01"
                                                    })), c.a.createElement("div", {
                                                        className: "lwds_paragraph"
                                                    }, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc02"
                                                    }), c.a.createElement("ul", {
                                                        className: "lw_note_list"
                                                    }, c.a.createElement("li", null, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc07"
                                                    })), c.a.createElement("li", null, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc03"
                                                    })), c.a.createElement("li", null, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc04"
                                                    })), c.a.createElement("li", null, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc05"
                                                    })), c.a.createElement("li", null, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.desc06"
                                                    }))), c.a.createElement("a", {
                                                        href: "/member/users#download",
                                                        className: "link",
                                                        onClick: Object(ce.a)((function() {
                                                            t(), a.push("/member/users#download")
                                                        }))
                                                    }, c.a.createElement(z.a, {
                                                        i18nKey: "accountsecurity.pwpolicy.bulkreset.resetalert.link"
                                                    })))),
                                                    checks: [r("accountsecurity.pwpolicy.bulkreset.resetalert.check")],
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 2:
                                            return e.prev = 2, e.next = 5, l.b.canResetPasswords(y);
                                        case 5:
                                            t = new URL("".concat(pe, "/integrate/password/bulk-reset")), n = new URLSearchParams({
                                                domainId: y,
                                                type: "all",
                                                usage: oe.a ? "mobileAdmin" : "admin",
                                                accessUrl: "".concat(me, "/assets/self-close.html")
                                            }), t.search = n.toString(), o.open(t), e.next = 16;
                                            break;
                                        case 11:
                                            if (e.prev = 11, e.t0 = e.catch(2), 429 !== e.t0.response.status) {
                                                e.next = 16;
                                                break
                                            }
                                            throw Object(u.a)({
                                                title: r("accountsecurity.pwpolicy.bulkreset.maxalert.tit"),
                                                description: r("accountsecurity.pwpolicy.bulkreset.maxalert.desc")
                                            }), new Error(e.t0);
                                        case 16:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [2, 11]
                                ])
                            })))
                        }
                    }, r("accountsecurity.pwpolicy.bulkreset.btn")))))
                },
                ye = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                fe = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                be = function(e) {
                    if (void 0 === e) return "";
                    switch (!0) {
                        case e >= F:
                            return "".concat(e / F, "y");
                        case e > Y:
                            return "".concat(e / Y, "d");
                        case e >= N:
                            return "".concat(e / N, "h");
                        case e >= S:
                            return "".concat(e / S, "m");
                        default:
                            return "no limits"
                    }
                },
                ve = function(e) {
                    var t = e.concurrentSessionLimit,
                        n = e.loginSessionTime,
                        r = fe(e, ["concurrentSessionLimit", "loginSessionTime"]),
                        a = be(null == n ? void 0 : n.web),
                        o = be(null == n ? void 0 : n.mobileApp);
                    return Object.assign(Object.assign(Object.assign({}, r), p.e || p.g ? {} : {
                        webConcurrentSessionLimit: (null == t ? void 0 : t.web) ? "".concat(t.web) : "no limit"
                    }), p.e ? {} : {
                        loginSessionTime: "Web: ".concat(a, "\nMobile App: ").concat(o)
                    })
                };

            function ge() {
                var e = this,
                    t = Object(i.a)().t,
                    n = Object(E.n)(),
                    r = n.data,
                    a = n.mergeData,
                    g = n.reloadData,
                    w = n.dataChanged,
                    h = Object(m.e)().data.domainSyncConfig,
                    _ = Object(E.o)().isFreePlan,
                    O = Object(o.useRef)({
                        remount: function() {}
                    }),
                    x = function() {
                        return ye(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(u.c)((function(e, n) {
                                            return {
                                                title: t("common.alert.confirmsave.tit"),
                                                description: t("common.alert.confirmsave.desc.five"),
                                                onConfirm: e,
                                                onCancel: n
                                            }
                                        }));
                                    case 2:
                                        if (r) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 4:
                                        return n = ve(r), e.prev = 5, d.a.show(), e.next = 9, l.b.setLoginTypePolicy({
                                            twoStepYn: p.e ? "Y" : r.twoStepYn,
                                            lineYn: p.e ? "N" : r.lineYn,
                                            naverYn: p.e ? "N" : r.naverYn,
                                            phoneYn: r.phoneYn,
                                            quickYn: p.e ? "N" : r.quickYn,
                                            fidoYn: r.fidoYn,
                                            twoStepSkipYn: r.twoStepSkipYn,
                                            appPasswordUseYn: r.appPasswordUseYn,
                                            pcAppLoginYn: r.pcAppLoginYn
                                        });
                                    case 9:
                                        if (p.e) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 12, l.b.setLoginPolicy(Object.assign({
                                            loginSessionTime: r.loginSessionTime
                                        }, p.g ? {} : {
                                            concurrentSessionLimit: r.concurrentSessionLimit
                                        }));
                                    case 12:
                                        if (_("password")) {
                                            e.next = 15;
                                            break
                                        }
                                        return e.next = 15, l.b.setPasswordPolicy({
                                            passwordExpireDay: Object(E.k)(r.passwordExpireDay),
                                            passwordMaxFailCount: Object(E.l)(r.passwordMaxFailCount),
                                            passwordMinLength: Object(E.m)(r.passwordMinLength),
                                            passwordReuseDenyCount: r.passwordReuseDenyCount,
                                            passwordType: p.e ? l.a.ALPHABETIC_NUMERIC_SPECTIAL : r.passwordType
                                        });
                                    case 15:
                                        return e.next = 17, l.b.logModifyingAccountSecurity(n);
                                    case 17:
                                        Object(b.a)(t("common.toast.saved")), O.current.remount(), e.next = 26;
                                        break;
                                    case 21:
                                        return e.prev = 21, e.t0 = e.catch(5), e.next = 25, l.b.logModifyingAccountSecurity(n, !1);
                                    case 25:
                                        console.error(e.t0);
                                    case 26:
                                        return e.prev = 26, g(), d.a.hide(), e.finish(26);
                                    case 30:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [5, 21, 26, 30]
                            ])
                        })))
                    },
                    S = function() {
                        return ye(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(v.a)();
                                    case 2:
                                        g();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    k = function() {
                        return c.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            onClick: S,
                            disabled: !w
                        }, t("common.cancel"))
                    },
                    N = function() {
                        return c.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            onClick: x,
                            disabled: !w
                        }, t("common.save"))
                    };
                return c.a.createElement(y.c, {
                    breadcrumbs: [{
                        label: t("gnb.security")
                    }],
                    banners: h.ssoUse ? [s.b.SSO_SYNC_STRICT] : void 0
                }, c.a.createElement(y.b, {
                    className: "security",
                    title: t("lnb.security.account"),
                    guide: "/adm-secacct-qm",
                    task: c.a.createElement(c.a.Fragment, null, c.a.createElement(k, null), c.a.createElement(N, null)),
                    onLeave: function(t) {
                        return ye(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!w) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(v.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, c.a.createElement(f.a, {
                    ref: O
                }, r && c.a.createElement(c.a.Fragment, null, c.a.createElement(de, {
                    data: r,
                    mergeData: a
                }), c.a.createElement(J, {
                    data: r,
                    mergeData: a
                }), c.a.createElement(re, {
                    data: r,
                    mergeData: a
                }))), c.a.createElement("div", {
                    className: "task_area_ft"
                }, c.a.createElement(N, null), c.a.createElement(k, null))))
            }
        }
    }
]);
//# sourceMappingURL=1195.8b2bd8a3c879d634919e.js.map