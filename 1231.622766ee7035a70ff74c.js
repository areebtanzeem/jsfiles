(window.webpackJsonp = window.webpackJsonp || []).push([
    [1231], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "e", (function() {
                return S
            })), n.d(t, "d", (function() {
                return A.a
            })), n.d(t, "b", (function() {
                return _.a
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                l = n(21),
                c = n.n(l),
                i = n(45),
                u = n(139),
                s = n(1692),
                m = n(1699),
                f = n(142);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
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
            var b = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        l = e.direction,
                        y = e.message,
                        b = e.children,
                        d = Object(u.a)().t,
                        v = Object(m.c)(),
                        g = p(Object(r.useState)(!1), 2),
                        h = g[0],
                        E = g[1],
                        O = Object(r.useRef)(null),
                        N = Object(r.useRef)(!1),
                        j = function() {
                            N.current = !1, setTimeout((function() {
                                N.current || E(!1)
                            }), 100)
                        },
                        S = i.isMobile ? {
                            onClick: function() {
                                E((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                N.current = !0, E(!0)
                            },
                            onMouseLeave: j
                        };
                    return Object(f.e)(O, j), n ? a.a.createElement("div", Object.assign({
                        ref: O,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, S), b, h && a.a.createElement("div", {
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
                    }, d("tooltip.fr02"))) : y && a.a.createElement("p", {
                        className: "msg"
                    }, y))) : a.a.createElement(a.a.Fragment, null, b)
                },
                d = function(e, t) {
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
                        l = e.close,
                        c = e.Tag,
                        i = void 0 === c ? v : c,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        f = e.shouldShow,
                        p = void 0 !== f && f,
                        y = e.iconClassName,
                        b = void 0 === y ? "ico_help" : y,
                        g = e.iconDesc,
                        h = void 0 === g ? "help" : g,
                        E = e.style,
                        O = void 0 === E ? {} : E,
                        N = d(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        j = Object(u.a)().t,
                        S = r.Fragment === i ? {} : {
                            className: m
                        },
                        A = Object(r.useRef)(null),
                        _ = Object(r.useRef)(null),
                        w = Object(r.useCallback)((function(e) {
                            A.current && A.current.contains(e.target) || _.current && _.current.contains(e.target) || l()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", w),
                            function() {
                                document.body.removeEventListener("click", w)
                            }
                    }), []), a.a.createElement(i, Object.assign({}, S), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: b
                    }, N, {
                        ref: A
                    }), h), t, p && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: _
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, o), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: N.onClose
                    }, a.a.createElement("i", {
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

            function E(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function O(e, t, n) {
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

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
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
                var e = N(Object(r.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? E(Object(n), !0).forEach((function(t) {
                            O(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : E(Object(n)).forEach((function(t) {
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
                _ = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                c = n(12),
                i = n.n(c),
                u = n(139),
                s = n(142),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function y(e) {
                var t = e.children,
                    n = e.direction,
                    o = e.useCloseButton,
                    c = void 0 !== o && o,
                    i = e.className,
                    p = void 0 === i ? "" : i,
                    y = e.isDisabled,
                    b = void 0 !== y && y,
                    d = e.initialOpened,
                    v = void 0 !== d && d,
                    g = e.onToggle,
                    h = void 0 === g ? function() {} : g,
                    E = Object(u.a)().t,
                    O = f(Object(r.useState)(v), 2),
                    N = O[0],
                    j = O[1],
                    S = Object(r.useRef)(),
                    A = Object(s.d)((function(e) {
                        var t = e.target;
                        S.current.contains(t) || j(!1)
                    }));
                return Object(r.useEffect)((function() {
                    h(N)
                }), [N]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: l()("ico_help", {
                        on: N
                    }, p),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !b && j((function(e) {
                            return !e
                        }))
                    })),
                    style: b ? {
                        cursor: "default"
                    } : null,
                    ref: S
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.help"))), N && a.a.createElement("div", {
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
                }, t, c && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return j(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.closetooltip.label.btn")))))
            }
            y.propTypes = {
                children: i.a.node.isRequired,
                direction: i.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: i.a.bool,
                className: i.a.any,
                isDisabled: i.a.bool,
                initialOpened: i.a.bool,
                onToggle: i.a.func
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

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
                    var o = l(a, 2),
                        c = o[0],
                        s = o[1];
                    n(e[c], s) || (r = null != r ? r : {}, "object" === i(e[c]) && "object" === i(s) ? r[c] = u(e[c], t[c], n) : r[c] = s)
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
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
            var p = {
                added: null,
                removed: null
            };
            var y = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    l = a[0],
                    c = a[1],
                    i = Object(r.useState)(p),
                    f = m(i, 2),
                    y = f[0],
                    b = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== s(e) || "object" !== s(l) ? e === l ? void b(p) : void b({
                            added: e,
                            removed: l
                        }) : void b({
                            added: u(l, e, t),
                            removed: u(e, l, t)
                        });
                        c(e)
                    }
                }), [e]);
                var d = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), b(p)
                };
                return [y, d, l]
            }
        },
        2138: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(1691);
            t.a = [{
                label: a.a.createElement(o.a, null, (function(e) {
                    return e("groupcompany.tabtit.diagram")
                })),
                link: "/general/tenant/groups"
            }, {
                label: a.a.createElement(o.a, null, (function(e) {
                    return e("groupcompany.tabtit.share")
                })),
                link: "/general/tenant/sharing-settings"
            }]
        },
        2616: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return D
            }));
            var r = n(0),
                a = n.n(r),
                o = n(139),
                l = n(1692),
                c = n(141);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
            var s = {},
                m = function(e, t, n) {
                    var a = i(Object(r.useState)(!0), 2)[1],
                        o = function() {
                            return a((function(e) {
                                return !e
                            }))
                        },
                        l = function() {
                            s[e] = {}, o()
                        };
                    if (!t) return [void 0, void 0, l];
                    Object.prototype.hasOwnProperty.call(s, e) || (s[e] = {}), Object.prototype.hasOwnProperty.call(s[e], t) || (s[e][t] = n);
                    return [s[e][t], function(n) {
                        s[e][t] = n.constructor === Function ? n(s[e][t]) : n, o()
                    }, l]
                },
                f = n(44),
                p = n(1702),
                y = n(15),
                b = n(1693),
                d = n(1697),
                v = n(1700),
                g = n(1698),
                h = n(2138),
                E = n(21),
                O = n.n(E),
                N = n(144),
                j = function(e) {
                    var t = e.value,
                        n = Object(o.a)().t;
                    return a.a.createElement("strong", {
                        className: "status"
                    }, "NONE" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.orgchart.status.different"
                    })), "TENANT" === t && a.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: n("groupcompany.displayrange.groupcompany.lbl")
                        }
                    }), "DOMAIN" === t && a.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: n("groupcompany.displayrange.incompany.lbl")
                        }
                    }))
                },
                S = function(e) {
                    var t = e.value;
                    return a.a.createElement("span", {
                        className: "status"
                    }, "TENANT" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.orgchart.status.nolimit",
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "selected_option"
                        })]
                    })), "DOMAIN" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.orgchart.status.affiliatedcompany",
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "selected_option"
                        })]
                    })))
                },
                A = function(e) {
                    var t = e.value;
                    return e.isOverallSetting ? a.a.createElement(j, {
                        value: t
                    }) : a.a.createElement(S, {
                        value: t
                    })
                },
                _ = function(e) {
                    var t = e.value,
                        n = Object(o.a)().t;
                    return a.a.createElement("strong", {
                        className: "status"
                    }, "NONE" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.autocomplete.status.different"
                    })), "TENANT_CONCURRENT" === t && a.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: n("groupcompany.totalsearch.allcompany.lbl")
                        }
                    }), "TENANT_PRIMARY" === t && a.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: n("groupcompany.totalsearch.primary.lbl")
                        }
                    }), "DOMAIN" === t && a.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: n("groupcompany.totalsearch.incompany.lbl")
                        }
                    }))
                },
                w = function(e) {
                    var t = e.value;
                    return a.a.createElement("span", {
                        className: "status"
                    }, "TENANT_CONCURRENT" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.autocomplete.status.nolimit",
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "selected_option"
                        })]
                    })), "TENANT_PRIMARY" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.autocomplete.status.principal",
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "selected_option"
                        })]
                    })), "DOMAIN" === t && a.a.createElement("span", null, a.a.createElement(l.a, {
                        i18nKey: "groupcompany.share.autocomplete.status.affiliatedcompany",
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "selected_option"
                        })]
                    })))
                },
                T = function(e) {
                    var t = e.value;
                    return e.isOverallSetting ? a.a.createElement(_, {
                        value: t
                    }) : a.a.createElement(w, {
                        value: t
                    })
                },
                C = function(e) {
                    var t = e.type,
                        n = e.value,
                        r = e.isOverallSetting;
                    return "SEARCH" === t ? a.a.createElement(T, {
                        value: n,
                        isOverallSetting: r
                    }) : a.a.createElement(A, {
                        value: n,
                        isOverallSetting: r
                    })
                };

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return R(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var k = function(e) {
                var t = e.type,
                    n = e.name,
                    r = e.value,
                    l = e.onChange,
                    c = e.isOverallSetting,
                    i = void 0 !== c && c,
                    u = Object(o.a)().t,
                    s = Object(N.b)(),
                    f = I(m("SETTING_ITEM/EXPANDED", s, !1), 2),
                    p = f[0],
                    y = f[1];
                return a.a.createElement("div", {
                    className: O()("lw_tr", {
                        expanded: p
                    }),
                    onClick: function() {
                        return y((function(e) {
                            return !e
                        }))
                    }
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, n), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement(C, {
                    type: t,
                    value: r,
                    isOverallSetting: i
                }), a.a.createElement("button", {
                    type: "button",
                    className: "btn_expand"
                }, u("groupcompany.optionclosed.btn")), a.a.createElement("div", {
                    className: "option_box"
                }, a.a.createElement("div", {
                    className: "option"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    name: s,
                    id: "".concat(s, "_1"),
                    checked: "TENANT" === r || "TENANT_CONCURRENT" === r,
                    onChange: function() {
                        return l("SEARCH" === t ? "TENANT_CONCURRENT" : "TENANT")
                    }
                }), a.a.createElement("label", {
                    htmlFor: "".concat(s, "_1")
                }, u("SEARCH" === t ? "groupcompany.share.autocomplete.opn.nolimit" : "groupcompany.share.orgchart.opn.nolimit"))), "SEARCH" === t && a.a.createElement("div", {
                    className: "option"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    name: s,
                    id: "".concat(s, "_2"),
                    checked: "TENANT_PRIMARY" === r,
                    onChange: function() {
                        return l("TENANT_PRIMARY")
                    }
                }), a.a.createElement("label", {
                    htmlFor: "".concat(s, "_2")
                }, u("groupcompany.share.autocomplete.opn.principal"))), a.a.createElement("div", {
                    className: "option"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    name: s,
                    id: "".concat(s, "_3"),
                    checked: "DOMAIN" === r,
                    onChange: function() {
                        return l("DOMAIN")
                    }
                }), a.a.createElement("label", {
                    htmlFor: "".concat(s, "_3")
                }, u("groupcompany.share.autocomplete.opn.affcom")))), i && "NONE" !== r && a.a.createElement("p", {
                    className: "desc"
                }, ("TENANT" === r || "TENANT_CONCURRENT" === r) && u("SEARCH" === t ? "groupcompany.share.autocomplete.indicator.nolimit" : "groupcompany.share.orgchart.indicator.nolimit"), "TENANT_PRIMARY" === r && u("groupcompany.share.autocomplete.indicator.principal"), "DOMAIN" === r && u("groupcompany.share.autocomplete.indicator.affiliatedcompany"))))
            };

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return x(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? x(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var P = function(e, t, n, r) {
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
            };

            function D() {
                var e = this,
                    t = Object(o.a)().t,
                    n = Object(y.e)().data.isMultiDomain,
                    i = Object(b.f)(),
                    u = M(Object(r.useState)(), 2),
                    s = u[0],
                    E = u[1],
                    O = M(Object(p.a)(s), 3),
                    N = O[0],
                    j = O[1],
                    S = O[2],
                    A = Object(r.useMemo)((function() {
                        return !(!N.added && !N.removed)
                    }), [N]),
                    _ = M(m("SETTING_ITEM/EXPANDED"), 3)[2],
                    w = M(Object(r.useState)("NONE"), 2),
                    T = w[0],
                    C = w[1],
                    I = M(Object(r.useState)("NONE"), 2),
                    R = I[0],
                    x = I[1];
                Object(r.useEffect)((function() {
                    n ? c.f.getTenantSharingOption().then((function(e) {
                        var t = e.data.results;
                        E(t)
                    })) : i.replace("/general/tenant/groups")
                }), []), Object(r.useEffect)((function() {
                    if (s && 0 !== s.length) {
                        var e = s[0],
                            t = e.searchRange,
                            n = e.organizationRange,
                            r = s.every((function(e) {
                                return e.searchRange === t
                            }));
                        C(r ? t : "NONE");
                        var a = s.every((function(e) {
                            return e.organizationRange === n
                        }));
                        x(a ? n : "NONE")
                    }
                }), [s]);
                var D = function() {
                        return P(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (A) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", _());
                                    case 2:
                                        return e.next = 4, Object(g.a)();
                                    case 4:
                                        _(), E(S);
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    H = function() {
                        return P(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (s) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, Object(f.c)((function(e, n) {
                                            return {
                                                title: t("common.alert.confirmsave.tit"),
                                                onCancel: n,
                                                onConfirm: e
                                            }
                                        }));
                                    case 4:
                                        return e.next = 6, c.f.setTenantSharingOption(s);
                                    case 6:
                                        _(), j(), Object(d.a)(t("common.toast.saved"));
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    U = function(e) {
                        return function(t) {
                            var n = null == s ? void 0 : s.map((function(n) {
                                return n.domainId !== e ? n : Object.assign(Object.assign({}, n), {
                                    searchRange: t
                                })
                            }));
                            E(n)
                        }
                    },
                    K = function(e) {
                        return function(t) {
                            var n = null == s ? void 0 : s.map((function(n) {
                                return n.domainId !== e ? n : Object.assign(Object.assign({}, n), {
                                    organizationRange: t
                                })
                            }));
                            E(n)
                        }
                    },
                    L = function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            disabled: !A,
                            onClick: D
                        }, t("common.cancel"))
                    },
                    F = function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            disabled: !A,
                            onClick: H
                        }, t("common.save"))
                    };
                return n ? a.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: t("gnb.settings")
                    }]
                }, a.a.createElement(b.b, {
                    className: "general",
                    title: t("groupcompany.pgtit"),
                    tabs: h.a,
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement(L, null), a.a.createElement(F, null)),
                    onLeave: function(t) {
                        return P(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!A) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(g.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, s && a.a.createElement("div", {
                    className: "group_management"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, t("groupcompany.share.autocomplete.header"), a.a.createElement(v.d, {
                    useCloseButton: !0
                }, a.a.createElement("p", {
                    className: "msg"
                }, a.a.createElement(l.a, {
                    i18nKey: "groupcompany.share.tooltip1",
                    components: [a.a.createElement("span", {
                        key: "0",
                        className: "point"
                    })]
                })))), a.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, a.a.createElement(k, {
                    type: "SEARCH",
                    name: t("groupcompany.share.autocomplete.lbl.all"),
                    value: T,
                    onChange: function(e) {
                        C(e);
                        var t = null == s ? void 0 : s.map((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                searchRange: e
                            })
                        }));
                        E(t)
                    },
                    isOverallSetting: !0
                }), s.map((function(e) {
                    var t = e.domainId,
                        n = e.organization,
                        r = e.searchRange;
                    return a.a.createElement(k, {
                        type: "SEARCH",
                        key: t,
                        name: n,
                        value: r,
                        onChange: U(t)
                    })
                }))), a.a.createElement("h4", {
                    className: "sub_title"
                }, t("groupcompany.share.orgchart.header"), a.a.createElement(v.d, {
                    useCloseButton: !0
                }, a.a.createElement("p", {
                    className: "msg"
                }, a.a.createElement(l.a, {
                    i18nKey: "groupcompany.share.tooltip2",
                    components: [a.a.createElement("span", {
                        key: "0",
                        className: "point"
                    })]
                })))), a.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, a.a.createElement(k, {
                    type: "ORGANIZATION",
                    name: t("groupcompany.share.autocomplete.lbl.all"),
                    value: R,
                    onChange: function(e) {
                        x(e);
                        var t = null == s ? void 0 : s.map((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                organizationRange: e
                            })
                        }));
                        E(t)
                    },
                    isOverallSetting: !0
                }), s.map((function(e) {
                    var t = e.domainId,
                        n = e.organization,
                        r = e.organizationRange;
                    return a.a.createElement(k, {
                        type: "ORGANIZATION",
                        key: t,
                        name: n,
                        value: r,
                        onChange: K(t)
                    })
                })))), a.a.createElement("div", {
                    className: "task_area_ft"
                }, a.a.createElement(F, null), a.a.createElement(L, null)))) : null
            }
        }
    }
]);
//# sourceMappingURL=1231.622766ee7035a70ff74c.js.map