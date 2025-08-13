(window.webpackJsonp = window.webpackJsonp || []).push([
    [1206], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return g
            })), n.d(t, "c", (function() {
                return v
            })), n.d(t, "e", (function() {
                return O
            })), n.d(t, "d", (function() {
                return j.a
            })), n.d(t, "b", (function() {
                return C.a
            }));
            var a = n(0),
                l = n.n(a),
                r = n(214),
                i = n(21),
                c = n.n(i),
                o = n(45),
                s = n(139),
                u = n(1692),
                m = n(1699),
                p = n(142);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var g = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        i = e.direction,
                        y = e.message,
                        g = e.children,
                        f = Object(s.a)().t,
                        b = Object(m.c)(),
                        v = d(Object(a.useState)(!1), 2),
                        E = v[0],
                        h = v[1],
                        N = Object(a.useRef)(null),
                        _ = Object(a.useRef)(!1),
                        w = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || h(!1)
                            }), 100)
                        },
                        O = o.isMobile ? {
                            onClick: function() {
                                h((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, h(!0)
                            },
                            onMouseLeave: w
                        };
                    return Object(p.e)(N, w), n ? l.a.createElement("div", Object.assign({
                        ref: N,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, O), g, E && l.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(i)
                    }, "freeplan" === t ? l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                        className: "msg"
                    }, l.a.createElement(u.a, {
                        i18nKey: "tooltip.fr01",
                        components: [l.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), l.a.createElement(r.b, {
                        onClick: b
                    }, f("tooltip.fr02"))) : y && l.a.createElement("p", {
                        className: "msg"
                    }, y))) : l.a.createElement(l.a.Fragment, null, g)
                },
                f = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var l = 0;
                        for (a = Object.getOwnPropertySymbols(e); l < a.length; l++) t.indexOf(a[l]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[l]) && (n[a[l]] = e[a[l]])
                    }
                    return n
                },
                b = function(e) {
                    var t = e.children,
                        n = e.className;
                    return l.a.createElement("div", {
                        className: n
                    }, t)
                },
                v = function(e) {
                    var t = e.children,
                        n = e.open,
                        r = e.desc,
                        i = e.close,
                        c = e.Tag,
                        o = void 0 === c ? b : c,
                        u = e.className,
                        m = void 0 === u ? "help_box" : u,
                        p = e.shouldShow,
                        d = void 0 !== p && p,
                        y = e.iconClassName,
                        g = void 0 === y ? "ico_help" : y,
                        v = e.iconDesc,
                        E = void 0 === v ? "help" : v,
                        h = e.style,
                        N = void 0 === h ? {} : h,
                        _ = f(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        w = Object(s.a)().t,
                        O = a.Fragment === o ? {} : {
                            className: m
                        },
                        j = Object(a.useRef)(null),
                        C = Object(a.useRef)(null),
                        S = Object(a.useCallback)((function(e) {
                            j.current && j.current.contains(e.target) || C.current && C.current.contains(e.target) || i()
                        }), []);
                    return Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", S),
                            function() {
                                document.body.removeEventListener("click", S)
                            }
                    }), []), l.a.createElement(o, Object.assign({}, O), l.a.createElement("a", Object.assign({
                        href: "#",
                        className: g
                    }, _, {
                        ref: j
                    }), E), t, d && l.a.createElement("div", {
                        className: "ly_tooltip",
                        style: N,
                        ref: C
                    }, l.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, r), l.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, l.a.createElement("i", {
                        className: "blind"
                    }, w("common.closetooltip.label.btn")))))
                };

            function E(e) {
                return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function h(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function N(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != E(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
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
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function O() {
                var e = _(Object(a.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? h(Object(n), !0).forEach((function(t) {
                            N(e, t, n[t])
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
            var j = n(1701),
                C = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var a = n(0),
                l = n.n(a),
                r = n(21),
                i = n.n(r),
                c = n(12),
                o = n.n(c),
                s = n(139),
                u = n(142),
                m = n(37);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function y(e) {
                var t = e.children,
                    n = e.direction,
                    r = e.useCloseButton,
                    c = void 0 !== r && r,
                    o = e.className,
                    d = void 0 === o ? "" : o,
                    y = e.isDisabled,
                    g = void 0 !== y && y,
                    f = e.initialOpened,
                    b = void 0 !== f && f,
                    v = e.onToggle,
                    E = void 0 === v ? function() {} : v,
                    h = Object(s.a)().t,
                    N = p(Object(a.useState)(b), 2),
                    _ = N[0],
                    w = N[1],
                    O = Object(a.useRef)(),
                    j = Object(u.d)((function(e) {
                        var t = e.target;
                        O.current.contains(t) || w(!1)
                    }));
                return Object(a.useEffect)((function() {
                    E(_)
                }), [_]), l.a.createElement("div", {
                    className: "tooltip_cover"
                }, l.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: _
                    }, d),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !g && w((function(e) {
                            return !e
                        }))
                    })),
                    style: g ? {
                        cursor: "default"
                    } : null,
                    ref: O
                }, l.a.createElement("i", {
                    className: "blind"
                }, h("common.help"))), _ && l.a.createElement("div", {
                    className: i()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: j,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, c && l.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return w(!1)
                    }
                }, l.a.createElement("i", {
                    className: "blind"
                }, h("common.closetooltip.label.btn")))))
            }
            y.propTypes = {
                children: o.a.node.isRequired,
                direction: o.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: o.a.bool,
                className: o.a.any,
                isDisabled: o.a.bool,
                initialOpened: o.a.bool,
                onToggle: o.a.func
            }
        },
        1925: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "f", (function() {
                return l
            })), n.d(t, "g", (function() {
                return r
            })), n.d(t, "d", (function() {
                return i
            })), n.d(t, "e", (function() {
                return c
            })), n.d(t, "c", (function() {
                return o
            })), n.d(t, "a", (function() {
                return s
            }));
            var a = "/pay/p/pay/v1/company",
                l = "/pay/p/pay/v1/subscription",
                r = "".concat(l, "/renewal"),
                i = "/pay/p/pay/v1/products",
                c = "/pay/p/pay/v1/subscription/renewal",
                o = {
                    en_US: "LL.dd.yyyy",
                    ja_JP: "yyyy/LL/dd",
                    ko_KR: "yyyy.LL.dd",
                    zh_CN: "yyyy.LL.dd",
                    zh_TW: "yyyy.LL.dd"
                },
                s = {
                    CORPORATE_BUSINESS: "CORPORATE_BUSINESS",
                    INDIVIDUAL_BUSINESS: "INDIVIDUAL_BUSINESS",
                    PUBLIC_INSTITUTION: "PUBLIC_INSTITUTION",
                    ETC: "ETC"
                }
        },
        1957: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return u
            })), n.d(t, "b", (function() {
                return m
            })), n.d(t, "f", (function() {
                return p
            })), n.d(t, "g", (function() {
                return d
            })), n.d(t, "d", (function() {
                return y
            })), n.d(t, "h", (function() {
                return g
            })), n.d(t, "e", (function() {
                return f
            })), n.d(t, "c", (function() {
                return b
            }));
            var a = n(7),
                l = n.n(a),
                r = n(140),
                i = n(28),
                c = n(1925);

            function o(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return s(e, t);
                                var n = {}.toString.call(e).slice(8, -1);
                                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var a = 0,
                            l = function() {};
                        return {
                            s: l,
                            n: function() {
                                return a >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[a++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: l
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var r, i = !0,
                    c = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return i = e.done, e
                    },
                    e: function(e) {
                        c = !0, r = e
                    },
                    f: function() {
                        try {
                            i || null == n.return || n.return()
                        } finally {
                            if (c) throw r
                        }
                    }
                }
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function u(e, t) {
                var n, a = new FormData,
                    r = o(t);
                try {
                    for (r.s(); !(n = r.n()).done;) {
                        var i = n.value,
                            c = l.a.get(e, i);
                        l.a.isNil(c) || a.append(i, l.a.isString(c) ? encodeURI(c) : c)
                    }
                } catch (e) {
                    r.e(e)
                } finally {
                    r.f()
                }
                return a
            }

            function m(e, t) {
                if (!e) return "";
                var n = c.c[t];
                return e instanceof r.DateTime ? e.toFormat(n) : r.DateTime.fromMillis(e).toFormat(n)
            }

            function p(e) {
                return /^[\w~\-.]+@[\w~-]+(\.[\w~-]+)+$/.test(e)
            }

            function d(e) {
                return !!e && "" !== e.trim()
            }

            function y(e) {
                var t = e.replace(/\s/g, "").toLowerCase();
                return !i.b.includes(t) && "" !== t
            }

            function g(e) {
                return /^[0-9\-*#+PT]+$/.test(e)
            }

            function f(e) {
                return /^[0-9]{10}$/.test(e)
            }

            function b(e) {
                return !!e && !(e.size > 5242880)
            }
        },
        1994: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return m
            }));
            var a = n(0),
                l = n.n(a),
                r = n(12),
                i = n.n(r),
                c = n(175),
                o = n(1693),
                s = n(84),
                u = n(37);

            function m(e) {
                var t = e.pageTitle,
                    n = e.title,
                    r = e.description,
                    i = e.linkLabel,
                    m = e.linkUrl,
                    p = e.loadingContent,
                    d = e.redirectOnMount,
                    y = void 0 === d || d,
                    g = Object(s.b)({
                        externalBrowser: !0
                    });
                Object(a.useEffect)((function() {
                    y && m && (c.a.show({
                        content: p
                    }), setTimeout((function() {
                        c.a.hide(), g.open(m, "_blank")
                    }), 2e3))
                }), []);
                return l.a.createElement(o.b, {
                    className: "member fix_layout",
                    bodyClassName: "ly_support",
                    title: t
                }, l.a.createElement("div", {
                    className: "error_wrap not_support"
                }, l.a.createElement("div", {
                    className: "inner_cover"
                }, l.a.createElement("div", {
                    className: "hero"
                }, n), l.a.createElement("p", {
                    className: "msg"
                }, r), l.a.createElement("div", {
                    className: "btn_cover"
                }, m && l.a.createElement("a", {
                    href: m,
                    className: "lw_btn",
                    onClick: Object(u.a)((function() {
                        g.open(m, "_blank")
                    }))
                }, i)))))
            }
            m.propTypes = {
                pageTitle: i.a.node.isRequired,
                title: i.a.node,
                description: i.a.node,
                linkLabel: i.a.node,
                linkUrl: i.a.string,
                loadingContent: i.a.node,
                redirectOnMount: i.a.bool
            }
        },
        2055: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            }));
            var a = function(e) {
                if (!e) return "-";
                switch (e.paymentMethod) {
                    case "CREDIT_CARD":
                        return "".concat(e.cardName, " ").concat(e.payNo);
                    case "LINE_PAY":
                        return "LINE Pay";
                    case "PAY_PAL":
                        return "Paypal";
                    default:
                        return "-"
                }
            }
        },
        2560: function(e, t) {
            String.prototype.padEnd || (String.prototype.padEnd = function(e, t) {
                return e >>= 0, t = String(void 0 !== t ? t : " "), this.length > e ? String(this) : ((e -= this.length) > t.length && (t += t.repeat(e / t.length)), String(this) + t.slice(0, e))
            })
        },
        2598: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return we
            }));
            var a = n(0),
                l = n.n(a),
                r = n(139),
                i = n(1692),
                c = n(6),
                o = n(15),
                s = n(1693),
                u = n(1994),
                m = n(7),
                p = n.n(m),
                d = n(107),
                y = n(176),
                g = n(28),
                f = n(25),
                b = n(1704),
                v = n(2055),
                E = n(21),
                h = n.n(E),
                N = n(1696),
                _ = n(44),
                w = n(84),
                O = n(37),
                j = n(12),
                C = n.n(j);
            n(2560);

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return A(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function T(e, t) {
                return e.padEnd(t, "-")
            }

            function D(e) {
                return e.replace(/-/g, "")
            }
            var k = l.a.memo(I);

            function I(e) {
                var t = e.value,
                    n = e.onChange,
                    r = e.valid,
                    i = Object(a.useRef)(),
                    c = Object(a.useRef)(),
                    o = Object(a.useRef)(),
                    s = function() {
                        var e = S(Object(a.useState)({}), 2),
                            t = e[0],
                            n = e[1];
                        return Object(a.useLayoutEffect)((function() {
                                if (t.ref) {
                                    var e = t.pos || 0;
                                    t.ref.current.focus(), t.ref.current.setSelectionRange(e, e)
                                }
                            }), [t]),
                            function(e, t) {
                                return n({
                                    ref: e,
                                    pos: t
                                })
                            }
                    }(),
                    u = function() {
                        n(t)
                    };
                return l.a.createElement("div", {
                    className: "fm_nums"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", {
                        invalid: !r
                    }),
                    ref: i,
                    value: D(t.slice(0, 3)),
                    onChange: function(e) {
                        var a = e.currentTarget.value.replace(/[^0-9]/g, "");
                        i.current.selectionEnd >= 5 ? s(o, i.current.selectionEnd - 5) : i.current.selectionEnd >= 3 ? s(c, i.current.selectionEnd - 3) : s(i, i.current.selectionEnd), a.length >= 3 ? n("".concat(a).concat(t.slice(a.length)).slice(0, 10)) : n("".concat(T(a, 3)).concat(t.slice(3)))
                    },
                    onBlur: u
                }), l.a.createElement("span", null, "-"), l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", {
                        invalid: !r
                    }),
                    ref: c,
                    value: D(t.slice(3, 5)),
                    onChange: function(e) {
                        var a = e.currentTarget.value.replace(/[^0-9]/g, "");
                        c.current.selectionEnd >= 2 ? s(o, c.current.selectionEnd - 2) : s(c, c.current.selectionEnd), a.length >= 2 ? n("".concat(t.slice(0, 3)).concat(a).concat(t.slice(3 + a.length)).slice(0, 10)) : n("".concat(t.slice(0, 3)).concat(T(a, 2)).concat(t.slice(5)))
                    },
                    onBlur: u
                }), l.a.createElement("span", null, "-"), l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input full", {
                        invalid: !r
                    }),
                    ref: o,
                    value: D(t.slice(5)),
                    onChange: function(e) {
                        var a = e.currentTarget.value.replace(/[^0-9]/g, "");
                        s(o, o.current.selectionEnd), n("".concat(t.slice(0, 5)).concat(T(a, 5)).slice(0, 10))
                    },
                    onBlur: u
                }))
            }
            I.propTypes = {
                value: C.a.string.isRequired,
                onChange: C.a.func.isRequired,
                valid: C.a.bool.isRequired
            };
            var L = n(144),
                x = ["name", "value", "onChange", "options", "disabled"];

            function U() {
                return (U = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function P(e) {
                var t = e.name,
                    n = e.value,
                    a = e.onChange,
                    r = e.options,
                    i = e.disabled,
                    c = function(e, t) {
                        if (null == e) return {};
                        var n, a, l = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var r = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < r.length; a++) n = r[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (l[n] = e[n])
                        }
                        return l
                    }(e, x),
                    o = Object(L.b)(),
                    s = r.find((function(e) {
                        return e.value === n
                    }));
                return l.a.createElement("div", {
                    className: h()("lw_selectbox", {
                        disabled: i
                    })
                }, l.a.createElement("label", {
                    className: "lw_selectbox_label",
                    htmlFor: o
                }, null == s ? void 0 : s.label), l.a.createElement("select", U({
                    className: "lw_selectbox_source",
                    id: o,
                    name: t,
                    value: n,
                    onChange: a,
                    disabled: i
                }, c), r.map((function(e) {
                    return l.a.createElement("option", {
                        key: e.value,
                        value: e.value
                    }, e.label)
                }))))
            }

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            P.propTypes = {
                name: C.a.string,
                value: C.a.any,
                onChange: C.a.func.isRequired,
                options: C.a.arrayOf(C.a.object).isRequired,
                disabled: C.a.bool
            };
            var F = ["naver.com", "daum.net", "gmail.com"];

            function B(e) {
                var t = e.name,
                    n = e.value,
                    i = e.onChange,
                    c = e.onBlur,
                    o = void 0 === c ? function() {} : c,
                    s = e.invalid,
                    u = void 0 !== s && s,
                    m = Object(r.a)().t,
                    p = M(Object(a.useState)(), 2),
                    d = p[0],
                    y = p[1],
                    g = M(Object(a.useState)(), 2),
                    f = g[0],
                    b = g[1];
                Object(a.useEffect)((function() {
                    if (n) {
                        var e = M(n.split("@"), 2),
                            t = e[0],
                            a = e[1],
                            l = void 0 === a ? "" : a;
                        y(t), b(l)
                    }
                }), [n]);
                var v = function(e) {
                    var t = e.target.value;
                    b(t)
                };
                Object(a.useEffect)((function() {
                    if (void 0 !== d && void 0 !== f) {
                        var e = "".concat(d || "", "@").concat(f || "");
                        i({
                            target: {
                                name: t,
                                value: e
                            }
                        })
                    }
                }), [d, f]);
                var E = function() {
                    o({
                        target: {
                            name: t,
                            value: n
                        }
                    })
                };
                return l.a.createElement("div", {
                    className: h()("fm_email", {
                        custom_type: !F.includes(f)
                    })
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", "email_id", {
                        invalid: u
                    }),
                    value: null != d ? d : "",
                    onChange: function(e) {
                        var t = e.target.value;
                        y(t)
                    },
                    onBlur: E
                }), l.a.createElement("span", null, "@"), l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", "email_pw", {
                        invalid: u
                    }),
                    value: null != f ? f : "",
                    onChange: v,
                    onBlur: E
                }), l.a.createElement(P, {
                    options: [{
                        value: "naver.com",
                        label: "naver.com"
                    }, {
                        value: "daum.net",
                        label: "daum.net"
                    }, {
                        value: "gmail.com",
                        label: "gmail.com"
                    }, {
                        value: "",
                        label: m("pay.settingmanagement.mailreception.manageremail.plh")
                    }],
                    value: F.includes(f) ? f : "",
                    onChange: v
                }))
            }
            B.propTypes = {
                name: C.a.string,
                value: C.a.string.isRequired,
                onChange: C.a.func.isRequired,
                onBlur: C.a.func,
                invalid: C.a.bool
            };
            var Y = n(1925),
                H = n(1957);

            function K(e) {
                return function(e) {
                    if (Array.isArray(e)) return z(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || $(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || $(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                if (e) {
                    if ("string" == typeof e) return z(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? z(e, t) : void 0
                }
            }

            function z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var G = c.a.GUIDE_DOCS_URL,
                J = ["companyName", "companyPhone", "managerEmail", "businessDetail.businessType", "businessDetail.address", "businessDetail.president"],
                W = ["companyName", "companyPhone", "managerEmail", "businessDetail.businessType", "businessDetail.customerTaxReference", "businessDetail.address", "businessDetail.president", "businessDetail.businessClass", "businessDetail.businessCategory", "businessDetail.accountManagerName", "businessDetail.accountManagerPhone", "businessDetail.accountManagerEmail", "businessDetail.certifyFile", "businessDetail.certifyFileName"],
                V = function(e, t, n) {
                    switch (e) {
                        case "companyName":
                            return Object(H.g)(t) && Object(H.d)(t);
                        case "businessDetail.customerTaxReference":
                            return Object(H.g)(t) && Object(H.e)(t);
                        case "businessDetail.accountManagerEmail":
                            return Object(H.g)(t) && Object(H.f)(t);
                        case "businessDetail._certifyFile":
                            return Object(H.c)(n[0]);
                        case "businessDetail.accountManagerPhone":
                            return Object(H.g)(t) && Object(H.h)(t);
                        default:
                            return Object(H.g)(t)
                    }
                };

            function Q() {
                var e, t, n, c, o, u, m, d, y, g, f, b = Object(r.a)().t,
                    v = Object(s.g)().goToBack,
                    E = Object(w.b)(),
                    j = Object(N.c)(),
                    C = q(Object(a.useState)(), 2),
                    S = C[0],
                    A = C[1];
                Object(a.useEffect)((function() {
                    j.get(Y.b).then((function(e) {
                        var t = e.data;
                        return A(t)
                    }))
                }), []);
                var T = function(e) {
                        var t = e.target,
                            n = t.name,
                            a = t.value,
                            l = t.files;
                        L(V(n, a, l) ? p.a.without(I, n) : [].concat(K(I), [n]))
                    },
                    D = q(Object(a.useState)([]), 2),
                    I = D[0],
                    L = D[1],
                    x = function(e) {
                        var t = e.target,
                            n = t.name,
                            a = t.value,
                            l = t.files;
                        if ("businessDetail._certifyFile" === n && l[0].size > 5242880) Object(_.c)({
                            type: "alert",
                            title: b("pay.upgrade.trialtopaid.companyinfo.alert.filesize"),
                            onConfirm: _.c.close
                        });
                        else {
                            L(V(n, a, l) ? p.a.without(I, n) : [].concat(K(I), [n]));
                            var r = p.a.cloneDeep(S),
                                i = p.a.set(r, n, a);
                            switch (n) {
                                case "businessDetail.businessType":
                                    L([]);
                                    break;
                                case "businessDetail._certifyFile":
                                    var c = q(l, 1)[0];
                                    p.a.set(i, "businessDetail.certifyFile", c), p.a.set(i, "businessDetail.certifyFileName", c.name)
                            }
                            A(i)
                        }
                    };
                return S ? l.a.createElement(s.d, {
                    title: S.businessDetail.businessType === Y.a.ETC ? b("pay.settingmanagement.invoiceinfo.page.pgtit") : b("pay.settingmanagement.taxinvoice.page.pgtit"),
                    className: "upgrade",
                    task: l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: v
                    }, b("common.cancel")), l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            var e, t = S.businessDetail.businessType === Y.a.ETC ? J : W,
                                n = function(e, t) {
                                    var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                    if (!n) {
                                        if (Array.isArray(e) || (n = $(e)) || t && e && "number" == typeof e.length) {
                                            n && (e = n);
                                            var a = 0,
                                                l = function() {};
                                            return {
                                                s: l,
                                                n: function() {
                                                    return a >= e.length ? {
                                                        done: !0
                                                    } : {
                                                        done: !1,
                                                        value: e[a++]
                                                    }
                                                },
                                                e: function(e) {
                                                    throw e
                                                },
                                                f: l
                                            }
                                        }
                                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                                    }
                                    var r, i = !0,
                                        c = !1;
                                    return {
                                        s: function() {
                                            n = n.call(e)
                                        },
                                        n: function() {
                                            var e = n.next();
                                            return i = e.done, e
                                        },
                                        e: function(e) {
                                            c = !0, r = e
                                        },
                                        f: function() {
                                            try {
                                                i || null == n.return || n.return()
                                            } finally {
                                                if (c) throw r
                                            }
                                        }
                                    }
                                }(t);
                            try {
                                for (n.s(); !(e = n.n()).done;) {
                                    var a = e.value;
                                    if (!p.a.trim(p.a.get(S, a))) {
                                        if ("businessDetail.certifyFile" === a && S.businessDetail.certifyFileUrl) continue;
                                        return void Object(_.c)({
                                            type: "alert",
                                            title: b("pay.upgrade.freetopaid.companyinfo.commonalert_info"),
                                            onConfirm: _.c.close
                                        })
                                    }
                                }
                            } catch (e) {
                                n.e(e)
                            } finally {
                                n.f()
                            }
                            if (S.businessDetail.businessType === Y.a.ETC || Object(H.f)(S.businessDetail.accountManagerEmail))
                                if (S.businessDetail.businessType === Y.a.ETC || Object(H.e)(S.businessDetail.customerTaxReference))
                                    if (I.includes("businessDetail.accountManagerPhone")) Object(_.c)({
                                        type: "alert",
                                        title: b("pay.upgrade.freetopaid.companyinfo.commonalert_telno"),
                                        onConfirm: _.c.close
                                    });
                                    else {
                                        var l = Object(H.a)(S, t);
                                        j.post(Y.b, l).then((function() {
                                            Object(_.c)({
                                                type: "confirm",
                                                title: b("pay.settingmanagement.invoiceinfo.page.alert.complete"),
                                                onConfirm: function() {
                                                    v(), _.c.close()
                                                }
                                            })
                                        }))
                                    }
                            else Object(_.c)({
                                type: "alert",
                                title: S.businessDetail.businessType === Y.a.PUBLIC_INSTITUTION ? b("pay.upgrade.trialtopaid.companyinfo.alert.taxid") : b("pay.upgrade.trialtopaid.companyinfo.alert.bizlicense"),
                                onConfirm: _.c.close
                            });
                            else Object(_.c)({
                                type: "alert",
                                title: b("pay.upgrade.freetopaid.companyinfo.commonalert_mailaddress"),
                                onConfirm: _.c.close
                            })
                        }
                    }, b("common.save")))
                }, l.a.createElement("p", {
                    className: "tx_infor"
                }, S.businessDetail.businessType === Y.a.ETC ? b("pay.settingmanagement.invoiceinfo.page.notify1") : b("pay.settingmanagement.taxinvoice.page.notify")), l.a.createElement("div", {
                    className: "set_invoice lw_step_box"
                }, l.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.type")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement(P, {
                    name: "businessDetail.businessType",
                    value: null !== (e = S.businessDetail.businessType) && void 0 !== e ? e : Y.a.ETC,
                    options: [{
                        value: Y.a.ETC,
                        label: b("pay.upgrade.trialtopaid.companyinfo.type_etc")
                    }],
                    disabled: !0,
                    onChange: x
                }), l.a.createElement("p", {
                    className: "txt"
                }, b("pay.upgrade.trialtopaid.companyinfo.type_notify")))), S.businessDetail.businessType === Y.a.ETC ? null : l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S.businessDetail.businessType === Y.a.PUBLIC_INSTITUTION ? b("pay.settingmanagement.taxinvoice.page.taxid") : b("pay.settingmanagement.taxinvoice.page.corpno")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement(k, {
                    value: null !== (t = S.businessDetail.customerTaxReference) && void 0 !== t ? t : "",
                    onChange: function(e) {
                        x({
                            target: {
                                name: "businessDetail.customerTaxReference",
                                value: e
                            }
                        })
                    },
                    valid: !I.includes("businessDetail.customerTaxReference")
                }), l.a.createElement("p", {
                    className: "note"
                }, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.taxinvoice.page.corpno_notify",
                    components: [l.a.createElement("a", {
                        key: "0",
                        href: "#",
                        onClick: Object(O.a)((function() {
                            E.open("".concat(G, "/adm-blset-invoice"))
                        }))
                    }), l.a.createElement("button", {
                        key: "1",
                        type: "button",
                        className: "ico_help",
                        onClick: Object(O.a)((function() {
                            E.open("".concat(G, "/adm-blset-invoice"))
                        }))
                    }, b("common.help"))]
                })))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S.businessDetail.businessType === Y.a.ETC ? l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.taxinvoice.page.orgname"
                }) : l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.invoiceinfo.corpname"
                })), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", "half", {
                        invalid: I.includes("companyName")
                    }),
                    name: "companyName",
                    value: null !== (n = S.companyName) && void 0 !== n ? n : "",
                    onChange: x,
                    onBlur: T
                }), Object(H.g)(S.companyName) && l.a.createElement("span", {
                    className: "msg"
                }, b("pay.upgrade.freetopaid.companyinfo.commonalert_companyname")))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.ceo")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", "half", {
                        invalid: I.includes("businessDetail.president")
                    }),
                    name: "businessDetail.president",
                    value: null !== (c = S.businessDetail.president) && void 0 !== c ? c : "",
                    onChange: x,
                    onBlur: T
                }))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S.businessDetail.businessType === Y.a.ETC ? b("pay.settingmanagement.taxinvoice.page.repaddress") : b("pay.settingmanagement.taxinvoice.page.corpaddress")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", {
                        invalid: I.includes("businessDetail.address")
                    }),
                    name: "businessDetail.address",
                    value: null !== (o = S.businessDetail.address) && void 0 !== o ? o : "",
                    onChange: x,
                    onBlur: T
                }))), S.businessDetail.businessType === Y.a.ETC ? null : l.a.createElement(l.a.Fragment, null, l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.bizcondition")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", {
                        invalid: I.includes("businessDetail.businessClass")
                    }),
                    placeholder: b("pay.upgrade.trialtopaid.companyinfo.plh_bizcondition"),
                    name: "businessDetail.businessClass",
                    value: null !== (u = S.businessDetail.businessClass) && void 0 !== u ? u : "",
                    onChange: x,
                    onBlur: T
                }))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.bizcategory")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", {
                        invalid: I.includes("businessDetail.businessCategory")
                    }),
                    placeholder: b("pay.upgrade.trialtopaid.companyinfo.plh_bizcategory"),
                    name: "businessDetail.businessCategory",
                    value: null !== (m = S.businessDetail.businessCategory) && void 0 !== m ? m : "",
                    onChange: x,
                    onBlur: T
                }))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S.businessDetail.businessType === Y.a.PUBLIC_INSTITUTION ? b("pay.settingmanagement.taxinvoice.page.taxid_copy") : b("pay.upgrade.trialtopaid.companyinfo.bizlicense_copy")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("div", {
                    className: "fm_file"
                }, l.a.createElement("label", {
                    htmlFor: "slct_file",
                    className: h()("filename", {
                        invalid: I.includes("businessDetail._certifyFile")
                    })
                }, null !== (d = S.businessDetail.certifyFileName) && void 0 !== d ? d : ""), l.a.createElement("input", {
                    name: "businessDetail._certifyFile",
                    type: "file",
                    id: "slct_file",
                    onClick: function(e) {
                        e.target.value = null
                    },
                    onChange: x,
                    onBlur: T
                }), l.a.createElement("label", {
                    htmlFor: "slct_file",
                    className: "btn_find"
                }, b("pay.settingmanagement.taxinvoice.page.btn_find"))), l.a.createElement("p", {
                    className: "note"
                }, "*", " ", b("pay.settingmanagement.taxinvoice.page.bizlicense_notify1")), l.a.createElement("br", null), l.a.createElement("p", {
                    className: "note"
                }, "*", " ", l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.taxinvoice.page.bizlicense_notify2",
                    components: [l.a.createElement("i", {
                        key: "0"
                    })]
                })))))), S.businessDetail.businessType === Y.a.ETC ? null : l.a.createElement("div", {
                    className: "lw_table tb_rows_drop tb_sub"
                }, l.a.createElement("h4", {
                    className: "tb_tit has_desc"
                }, b("pay.settingmanagement.taxinvoice.page.am.header")), l.a.createElement("p", {
                    className: "tb_desc"
                }, b("pay.settingmanagement.taxinvoice.page.am.desc")), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.am.name")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", "half", {
                        invalid: I.includes("businessDetail.accountManagerName")
                    }),
                    name: "businessDetail.accountManagerName",
                    value: null !== (y = S.businessDetail.accountManagerName) && void 0 !== y ? y : "",
                    onChange: x,
                    onBlur: T
                }))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.am.contact")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("input", {
                    type: "text",
                    className: h()("lw_input", "half", {
                        invalid: I.includes("businessDetail.accountManagerPhone")
                    }),
                    name: "businessDetail.accountManagerPhone",
                    value: null !== (g = S.businessDetail.accountManagerPhone) && void 0 !== g ? g : "",
                    onChange: x,
                    onBlur: T
                }))), l.a.createElement("div", {
                    className: "lw_tr has_input"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, b("pay.settingmanagement.taxinvoice.page.am.email")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement(B, {
                    name: "businessDetail.accountManagerEmail",
                    value: null !== (f = S.businessDetail.accountManagerEmail) && void 0 !== f ? f : "",
                    onChange: x,
                    onBlur: T,
                    invalid: I.includes("businessDetail.accountManagerEmail")
                }))))), S.businessDetail.businessType === Y.a.ETC ? null : l.a.createElement("ul", {
                    className: "lw_note_list"
                }, S.businessDetail.businessType === Y.a.PUBLIC_INSTITUTION ? l.a.createElement(l.a.Fragment, null, l.a.createElement("li", null, b("pay.settingmanagement.taxinvoice.page.desc3")), l.a.createElement("li", null, b("pay.settingmanagement.taxinvoice.page.desc4"))) : l.a.createElement("li", null, b("pay.settingmanagement.taxinvoice.page.desc1")), l.a.createElement("li", null, b("pay.settingmanagement.taxinvoice.page.desc2")))) : null
            }
            var X = n(215),
                Z = n(1694);

            function ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return te(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? te(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function te(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var ne = c.a.GUIDE_DOCS_URL;

            function ae() {
                var e = Object(r.a)().t,
                    t = Object(o.e)().data.product,
                    n = Object(s.g)().goToBack,
                    c = Object(w.b)(),
                    u = Object(N.c)(),
                    m = ee(Object(a.useState)(0), 2),
                    p = m[0],
                    y = m[1],
                    g = ee(Object(a.useState)(0), 2),
                    f = g[0],
                    v = g[1];
                Object(a.useEffect)((function() {
                    u.get(Y.f).then((function(e) {
                        var t, n = e.data;
                        return y(null !== (t = n.license) && void 0 !== t ? t : 0)
                    })), u.get("".concat(Y.d, "/").concat(t.code)).then((function(e) {
                        var t = e.data;
                        return v(t.priceInfo.yearlyPrice)
                    }))
                }), []);
                var E = ee(Object(a.useState)(""), 2),
                    h = E[0],
                    j = E[1],
                    C = p + Number(h),
                    S = C * f,
                    A = ee(Object(a.useState)(!1), 2),
                    T = A[0],
                    D = A[1],
                    k = function() {
                        return D(!1)
                    };
                return l.a.createElement(s.d, {
                    title: e("pay.settingmanagement.license.page.pgtit"),
                    className: "upgrade",
                    task: l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: n
                    }, e("common.cancel")), l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            if ("" === h.trim() || /[^0-9]+/.test(h)) Object(_.c)({
                                type: "alert",
                                title: e("pay.settingmanagement.renew.page.alert.onlyno"),
                                onConfirm: _.c.close
                            });
                            else {
                                var t = parseInt(h, 10);
                                t > 1e6 ? Object(_.c)({
                                    type: "alert",
                                    title: e("pay.settingmanagement.renew.page.alert.max100mil"),
                                    onConfirm: _.c.close
                                }) : 0 !== t ? t + p > 1e6 ? Object(_.c)({
                                    type: "alert",
                                    title: e("pay.settingmanagement.renew.page.alert.max100mil_total"),
                                    onConfirm: _.c.close
                                }) : D(!0) : Object(_.c)({
                                    type: "alert",
                                    title: e("pay.settingmanagement.renew.page.alert.min1"),
                                    onConfirm: _.c.close
                                })
                            }
                        }
                    }, e("common.save")))
                }, l.a.createElement("p", {
                    className: "tx_infor"
                }, e("pay.settingmanagement.license.page.notify", {
                    count: Object(b.a)(p)
                })), l.a.createElement("div", {
                    className: "lw_table tb_rows_drop tb_set3"
                }, l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, e("pay.settingmanagement.license.page.add")), l.a.createElement("div", {
                    className: "lw_td set_license"
                }, l.a.createElement("input", {
                    type: "number",
                    className: "lw_input",
                    value: h,
                    min: "1",
                    max: "1000000",
                    onChange: function(e) {
                        var t = e.target.value;
                        return j(t)
                    }
                }), e("stat.sharedstorage.usage.filecount.per.lbl"), l.a.createElement("span", {
                    className: "infor"
                }, e("pay.settingmanagement.license.page.sum", {
                    count: Object(b.a)(C)
                })))), l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, e("pay.settingmanagement.license.page.estimatedbill")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("strong", null, e("pay.billinghistory.contents.yen", {
                    n: Object(b.a)(S)
                })), l.a.createElement("p", {
                    className: "lw_note"
                }, e("pay.settingmanagement.license.page.estimatedbil_desc"))))), l.a.createElement("div", {
                    className: "tx_infor tx_foot"
                }, l.a.createElement("p", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.license.page.desc1",
                    components: [l.a.createElement(d.b, {
                        key: "0",
                        to: "/pay/usage-status",
                        className: "link",
                        style: {
                            textDecoration: "underline"
                        }
                    })]
                })), l.a.createElement("p", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.license.page.desc2",
                    components: [l.a.createElement("a", {
                        key: "0",
                        className: "link",
                        href: "#",
                        onClick: Object(O.a)((function() {
                            c.open("".concat(ne, "/adm-blset-license-help"))
                        }))
                    })]
                }))), T && l.a.createElement(Z.a, null, l.a.createElement(X.a, {
                    className: "ly_common ly_add_license"
                }, l.a.createElement("h3", {
                    className: "tit"
                }, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.license.alert.tit",
                    values: {
                        count: Object(b.a)(h)
                    },
                    components: [l.a.createElement("em", {
                        key: "0"
                    })]
                })), l.a.createElement("div", {
                    className: "scroller"
                }, l.a.createElement("ul", {
                    className: "tb_license"
                }, l.a.createElement("li", null, l.a.createElement("i", {
                    className: "hd"
                }, e("pay.settingmanagement.license.alert.sum")), l.a.createElement("strong", null, e("pay.upgrade.freetopaid.chooseplan.license_count", {
                    N: Object(b.a)(C)
                }))), l.a.createElement("li", null, l.a.createElement("i", {
                    className: "hd"
                }, e("pay.settingmanagement.license.page.estimatedbill")), l.a.createElement("strong", null, e("pay.billinghistory.contents.yen", {
                    n: Object(b.a)(S)
                })))), l.a.createElement("p", {
                    className: "txt"
                }, e("pay.settingmanagement.license.alert.desc")), l.a.createElement("div", {
                    className: "btn_box"
                }, l.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: k
                }, e("common.cancel")), l.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        u.patch("".concat(Y.f, "/license"), {
                            addLicense: h
                        }).then((function() {
                            Object(_.c)({
                                type: "confirm",
                                title: l.a.createElement(i.a, {
                                    i18nKey: "pay.settingmanagement.license.alert.addcomplete"
                                }),
                                onConfirm: function() {
                                    n(), _.c.close()
                                }
                            })
                        }))
                    }
                }, e("common.confirm")))), l.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: k
                }, e("common.close")))))
            }
            var le = n(140),
                re = n(1700);

            function ie(e) {
                return (ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ce(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function oe(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ce(Object(n), !0).forEach((function(t) {
                        se(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ce(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function se(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ie(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != ie(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ie(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return me(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? me(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function me(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var pe = c.a.GUIDE_DOCS_URL;

            function de() {
                var e, t = Object(r.a)().t,
                    n = Object(o.e)().data.product,
                    c = Object(s.g)().goToBack,
                    u = Object(N.c)(),
                    m = Object(w.b)(),
                    y = ue(Object(a.useState)(), 2),
                    g = y[0],
                    v = y[1],
                    E = ue(Object(a.useState)(), 2),
                    h = E[0],
                    j = E[1];
                Object(a.useEffect)((function() {
                    u.get(Y.f).then((function(e) {
                        var t, n = e.data;
                        v(n);
                        var a = "REDUCE" === n.renewal.option ? "ANNUAL_LICENSE_REDUCE" : null !== (t = n.renewal.plan) && void 0 !== t ? t : n.plan;
                        T(a)
                    })), u.get("".concat(Y.d, "/").concat(n.code)).then((function(e) {
                        var t = e.data;
                        return j(t.priceInfo)
                    })), u.get(Y.e).then((function(e) {
                        var t = e.data.license;
                        t && P((function(e) {
                            return oe(oe({}, e), {}, {
                                license: t
                            })
                        }))
                    }))
                }), []);
                var C = le.DateTime.fromMillis(null !== (e = null == g ? void 0 : g.planEndYmd) && void 0 !== e ? e : 0),
                    S = ue(Object(a.useState)(), 2),
                    A = S[0],
                    T = S[1],
                    D = function(e) {
                        u.patch(Y.g, e).then((function() {
                            Object(_.c)({
                                type: "confirm",
                                title: t("pay.settingmanagement.renew.page.alert.complete", {
                                    date: Object(H.b)(C, f.a)
                                }),
                                onConfirm: function() {
                                    c(), _.c.close()
                                }
                            })
                        }))
                    },
                    k = ue(Object(a.useState)(!1), 2),
                    I = k[0],
                    L = k[1],
                    x = ue(Object(a.useState)({
                        license: "",
                        confirmed: !1
                    }), 2),
                    U = x[0],
                    P = x[1],
                    M = function(e) {
                        var t = e.target,
                            n = t.name,
                            a = t.value,
                            l = t.type,
                            r = t.checked,
                            i = p.a.cloneDeep(U),
                            c = p.a.set(i, n, "checkbox" === l ? r : a);
                        P(c)
                    };
                return g && h ? l.a.createElement(s.d, {
                    title: t("pay.settingmanagement.renew.page.pgtit"),
                    className: "upgrade",
                    task: I ? l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: c
                    }, t("common.cancel")), l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            if ("" === U.license.trim() || /[^0-9]+/.test(U.license)) Object(_.c)({
                                type: "alert",
                                title: t("pay.settingmanagement.renew.page.alert.onlyno"),
                                onConfirm: _.c.close
                            });
                            else {
                                var e = parseInt(U.license, 10);
                                e > 1e6 ? Object(_.c)({
                                    type: "alert",
                                    title: t("pay.settingmanagement.renew.page.alert.max100mil"),
                                    onConfirm: _.c.close
                                }) : e < g.member ? Object(_.c)({
                                    type: "alert",
                                    title: t("pay.settingmanagement.renew.page.alert.highernorequire"),
                                    onConfirm: _.c.close
                                }) : !1 !== U.confirmed ? D({
                                    option: "CHANGE",
                                    plan: "ANNUAL_LICENSE",
                                    license: e
                                }) : Object(_.c)({
                                    type: "alert",
                                    title: t("pay.settingmanagement.renew.page.alert.check"),
                                    onConfirm: _.c.close
                                })
                            }
                        }
                    }, t("common.confirm"))) : l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: c
                    }, t("common.cancel")), "MONTHLY" === g.plan && "ANNUAL_LICENSE" === A ? l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            L(!0)
                        }
                    }, t("common.next")) : l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return A === g.plan ? D({
                                option: "STAY"
                            }) : "ANNUAL_LICENSE_REDUCE" === A ? D({
                                option: "REDUCE"
                            }) : "ANNUAL_LICENSE" === A ? D({
                                option: "CHANGE",
                                plan: "ANNUAL_LICENSE",
                                license: g.renewal.license
                            }) : void D({
                                option: "CHANGE",
                                plan: A
                            })
                        }
                    }, t("common.save")))
                }, I ? l.a.createElement(l.a.Fragment, null, l.a.createElement("table", {
                    width: "100%",
                    border: "0",
                    cellPadding: "0",
                    cellSpacing: "0",
                    className: "row_type"
                }, l.a.createElement("tbody", null, l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.page.input.contract")), l.a.createElement("td", null, t("pay.upgrade.btn.viewannual"), " ", l.a.createElement("span", {
                    className: "desc"
                }, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.input.contract_desc",
                    components: [l.a.createElement(w.a, {
                        key: "0",
                        href: "".concat(pe, "/adm-blset-renewal-pnty")
                    })]
                })))), l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.page.input.term")), l.a.createElement("td", null, Object(H.b)(C.plus({
                    days: 1
                }), f.a), " ~", " ", Object(H.b)(C.plus({
                    years: 1
                }), f.a))), l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.page.input.license"), l.a.createElement("div", {
                    className: "tooltip_cover"
                }, l.a.createElement(w.a, {
                    href: "".concat(pe, "/adm-blset-license-help"),
                    className: "ico_help"
                }, l.a.createElement("i", {
                    className: "blind"
                }, t("common.help"))))), l.a.createElement("td", null, l.a.createElement("p", {
                    className: "fm_license"
                }, l.a.createElement("input", {
                    type: "number",
                    className: "lw_input",
                    min: g.member + 1,
                    max: "1000000",
                    name: "license",
                    value: U.license,
                    onChange: M
                }), l.a.createElement("strong", null, t("mail.general.attachment.common.count.lbl")), l.a.createElement("span", {
                    className: "infor"
                }, t("pay.settingmanagement.renew.page.input.currentmember", {
                    count: g.member
                }))), l.a.createElement("ul", {
                    className: "lw_note_list"
                }, l.a.createElement("li", null, t("pay.settingmanagement.renew.page.input.license_desc1")), l.a.createElement("li", null, t("pay.settingmanagement.renew.page.input.license_desc2"))))), l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.page.input.estimatedbill"), l.a.createElement(re.b, null, t("pay.settingmanagement.renew.page.input.estimatedbill_tooltip"))), l.a.createElement("td", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.input.unit",
                    values: {
                        price: Object(b.a)(h.yearlyPrice * U.license)
                    },
                    components: {
                        span: l.a.createElement("span", null)
                    }
                }))), l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.page.input.regular")), l.a.createElement("td", null, t("pay.settingmanagement.renew.page.input.firstday"))))), l.a.createElement("div", {
                    className: "agree_box"
                }, l.a.createElement("p", null, l.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_upgrade",
                    name: "confirmed",
                    checked: U.confirmed,
                    onChange: M
                }), l.a.createElement("label", {
                    htmlFor: "chk_upgrade"
                }, t("pay.settingmanagement.renew.page.input.confirm"))))) : l.a.createElement(l.a.Fragment, null, l.a.createElement("table", {
                    width: "100%",
                    border: "0",
                    cellPadding: "0",
                    cellSpacing: "0",
                    className: "row_type"
                }, l.a.createElement("tbody", null, l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.enddate")), l.a.createElement("td", null, Object(H.b)(g.planEndYmd, f.a))), l.a.createElement("tr", null, l.a.createElement("th", {
                    scope: "row"
                }, t("pay.settingmanagement.renew.page.renew")), l.a.createElement("td", null, Object(H.b)(C.plus({
                    days: 1
                }), f.a), " ~", " ", "MONTHLY" === A ? Object(H.b)(C.plus({
                    days: 1
                }).endOf("month"), f.a) : Object(H.b)(C.plus({
                    years: 1
                }), f.a))))), l.a.createElement("div", {
                    className: "plan_option"
                }, "ANNUAL_LICENSE" === g.plan && l.a.createElement(l.a.Fragment, null, l.a.createElement(ye, {
                    title: t("pay.settingmanagement.renewal.option_1"),
                    price: "¥ ".concat(Object(b.a)(h.yearlyPrice)),
                    descriptions: [l.a.createElement(i.a, {
                        key: "0",
                        i18nKey: "pay.settingmanagement.renew.page.annualauto_desc1",
                        components: [l.a.createElement("em", {
                            key: "0"
                        })]
                    }), t("pay.settingmanagement.renew.page.annualauto_desc2"), t("pay.settingmanagement.renew.page.annualauto_desc3")],
                    selected: "ANNUAL_LICENSE" === A,
                    onClick: function() {
                        return T("ANNUAL_LICENSE")
                    }
                }), l.a.createElement(ye, {
                    title: t("pay.settingmanagement.renew.page.annualreduce"),
                    price: "¥ ".concat(Object(b.a)(h.yearlyPrice)),
                    descriptions: [l.a.createElement(i.a, {
                        key: "0",
                        i18nKey: "pay.settingmanagement.renew.page.annualreduce_desc"
                    })],
                    selected: "ANNUAL_LICENSE_REDUCE" === A,
                    onClick: function() {
                        return T("ANNUAL_LICENSE_REDUCE")
                    }
                }), l.a.createElement(ye, {
                    title: t("pay.settingmanagement.renew.page.annualtomonthly"),
                    price: "¥ ".concat(Object(b.a)(h.monthlyPrice)),
                    descriptions: [t("pay.settingmanagement.renew.page.annualtomonthly_desc1"), t("pay.settingmanagement.renew.page.annualtomonthly_desc2"), t("pay.settingmanagement.renew.page.annualtomonthly_desc3")],
                    selected: "MONTHLY" === A,
                    onClick: function() {
                        return T("MONTHLY")
                    }
                })), "MONTHLY" === g.plan && l.a.createElement(l.a.Fragment, null, l.a.createElement(ye, {
                    title: t("pay.settingmanagement.renew.page.monthlytoannaul"),
                    price: "¥ ".concat(Object(b.a)(h.yearlyPrice)),
                    descriptions: [t("pay.settingmanagement.renew.page.monthlytoannau_desc1"), l.a.createElement(i.a, {
                        key: "0",
                        i18nKey: "pay.settingmanagement.renew.page.monthlytoannau_desc2"
                    }), t("pay.settingmanagement.renew.page.monthlytoannau_desc3")],
                    selected: "ANNUAL_LICENSE" === A,
                    onClick: function() {
                        return T("ANNUAL_LICENSE")
                    }
                }), l.a.createElement(ye, {
                    title: t("pay.settingmanagement.renew.page.monthlyauto"),
                    price: "¥ ".concat(Object(b.a)(h.monthlyPrice)),
                    descriptions: [l.a.createElement(i.a, {
                        key: "0",
                        i18nKey: "pay.settingmanagement.renew.page.monthlyauto_desc1",
                        components: [l.a.createElement("em", {
                            key: "0"
                        })]
                    }), t("pay.settingmanagement.renew.page.monthlyauto_desc2"), t("pay.settingmanagement.renew.page.monthlyauto_desc3")],
                    selected: "MONTHLY" === A,
                    onClick: function() {
                        return T("MONTHLY")
                    }
                }))), l.a.createElement("div", {
                    className: "tx_infor tx_foot"
                }, l.a.createElement("p", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.desc1",
                    components: [l.a.createElement(d.b, {
                        key: "0",
                        to: "/pay/usage-status",
                        className: "link",
                        style: {
                            textDecoration: "underline"
                        }
                    })]
                })), l.a.createElement("p", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.desc2",
                    components: [l.a.createElement("a", {
                        key: "0",
                        className: "link",
                        href: "#",
                        onClick: Object(O.a)((function() {
                            m.open("".concat(pe, "/adm-blset-renewal-help"))
                        }))
                    })]
                })), l.a.createElement("p", null, t("pay.settingmanagement.renew.page.desc3"))))) : null
            }

            function ye(e) {
                var t = e.title,
                    n = e.price,
                    a = e.descriptions,
                    i = e.selected,
                    c = e.onClick,
                    o = Object(r.a)().t;
                return l.a.createElement("div", {
                    className: h()("option_box", {
                        selected: i
                    }),
                    onClick: c
                }, l.a.createElement("a", {
                    href: "#",
                    className: "option",
                    onClick: Object(O.a)()
                }, l.a.createElement("strong", {
                    className: "title"
                }, t), l.a.createElement("div", {
                    className: "plan_price"
                }, l.a.createElement("span", {
                    className: "price"
                }, n), l.a.createElement("span", {
                    className: "unit"
                }, o("pay.plan.unit.monthly"))), l.a.createElement("ul", {
                    className: "lw_note_list"
                }, null == a ? void 0 : a.map((function(e, t) {
                    return l.a.createElement("li", {
                        key: t
                    }, e)
                })))))
            }

            function ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            ye.propTypes = {
                title: C.a.string.isRequired,
                price: C.a.string.isRequired,
                descriptions: C.a.arrayOf(C.a.string).isRequired,
                selected: C.a.bool.isRequired,
                onClick: C.a.func.isRequired
            };
            var be = c.a.GUIDE_DOCS_URL;

            function ve() {
                var e, t = Object(r.a)().t,
                    n = Object(o.e)().data.product,
                    c = Object(s.g)().goToBack,
                    u = Object(N.c)(),
                    m = Object(w.b)(),
                    p = ge(Object(a.useState)(), 2),
                    y = p[0],
                    g = p[1],
                    v = ge(Object(a.useState)(), 2),
                    E = v[0],
                    h = v[1];
                Object(a.useEffect)((function() {
                    u.get(Y.f).then((function(e) {
                        var t, n = e.data;
                        g(n), A(null !== (t = n.renewal.plan) && void 0 !== t ? t : n.plan)
                    })), u.get("".concat(Y.d, "/").concat(n.code)).then((function(e) {
                        var t = e.data;
                        return h(t.priceInfo)
                    }))
                }), []);
                var j = le.DateTime.fromMillis(null !== (e = null == y ? void 0 : y.planEndYmd) && void 0 !== e ? e : 0),
                    C = ge(Object(a.useState)(), 2),
                    S = C[0],
                    A = C[1],
                    T = function(e) {
                        var t = e.target.value;
                        A(t)
                    },
                    D = function(e) {
                        u.patch(Y.g, e).then((function() {
                            Object(_.c)({
                                type: "confirm",
                                title: t("pay.settingmanagement.renew.page.alert.complete", {
                                    date: Object(H.b)(j, f.a)
                                }),
                                onConfirm: function() {
                                    c(), _.c.close()
                                }
                            })
                        }))
                    };
                return y && E ? l.a.createElement(s.d, {
                    title: t("pay.settingmanagement.renew.page.pgtit"),
                    className: "upgrade",
                    task: l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: c
                    }, t("common.cancel")), l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            if (S === (null == y ? void 0 : y.plan)) return D({
                                option: "STAY"
                            });
                            D({
                                option: "CHANGE",
                                plan: S
                            })
                        }
                    }, t("common.save")))
                }, l.a.createElement("div", {
                    className: "lw_table tb_rows_drop tb_set4"
                }, l.a.createElement("div", {
                    className: "option_box"
                }, l.a.createElement("div", {
                    className: "option"
                }, l.a.createElement("p", {
                    className: "headline option_year_auto"
                }, l.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "product2_year",
                    name: "newRenewalPlan",
                    value: "ANNUAL",
                    checked: "ANNUAL" === S,
                    onChange: T
                }), l.a.createElement("label", {
                    htmlFor: "product2_year"
                }, l.a.createElement("strong", {
                    className: "point"
                }, "ANNUAL" === y.plan && t("pay.settingmanagement.renew.page.annualauto"), "MONTHLY" === y.plan && t("pay.settingmanagement.renew.page.monthlytoannaul")), l.a.createElement("strong", null, t("pay.settingmanagement.renew.page.unit.won", {
                    price: Object(b.a)(E.yearlyPrice)
                })))), l.a.createElement("ul", {
                    className: "lw_note_list"
                }, "ANNUAL" === y.plan && l.a.createElement("li", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.annualauto_desc1",
                    components: [l.a.createElement("em", {
                        key: "0"
                    })]
                })), "MONTHLY" === y.plan && l.a.createElement(l.a.Fragment, null, l.a.createElement("li", null, t("pay.settingmanagement.renew.page.monthlytoannau_desc1")), l.a.createElement("li", null, t("pay.settingmanagement.renew.page.monthlytoannau_desc4")), l.a.createElement("li", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.monthlytoannau_desc5",
                    components: [l.a.createElement("b", {
                        key: "0"
                    })]
                }))))), l.a.createElement("div", {
                    className: "option"
                }, l.a.createElement("p", {
                    className: "headline option_month"
                }, l.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "product2_month",
                    name: "newRenewalPlan",
                    value: "MONTHLY",
                    checked: "MONTHLY" === S,
                    onChange: T
                }), l.a.createElement("label", {
                    htmlFor: "product2_month"
                }, l.a.createElement("strong", {
                    className: "point"
                }, "ANNUAL" === y.plan && t("pay.settingmanagement.renew.page.annualtomonthly"), "MONTHLY" === y.plan && t("pay.settingmanagement.renew.page.monthlyauto")), l.a.createElement("strong", null, t("pay.settingmanagement.renew.page.unit.won", {
                    price: Object(b.a)(E.monthlyPrice)
                })))), l.a.createElement("ul", {
                    className: "lw_note_list"
                }, "ANNUAL" === y.plan && l.a.createElement(l.a.Fragment, null, l.a.createElement("li", null, t("pay.settingmanagement.renew.page.annualtomonthly_desc1")), l.a.createElement("li", null, t("pay.settingmanagement.renew.page.annualtomonthly_desc2")), l.a.createElement("li", null, t("pay.settingmanagement.renew.page.annualtomonthly_desc4"))), "MONTHLY" === y.plan && l.a.createElement(l.a.Fragment, null, l.a.createElement("li", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.monthlyauto_desc1",
                    components: [l.a.createElement("em", {
                        key: "0"
                    })]
                })), l.a.createElement("li", null, t("pay.settingmanagement.renew.page.monthlyauto_desc2")), l.a.createElement("li", null, t("pay.settingmanagement.renew.page.monthlyauto_desc3")))))), l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, t("pay.settingmanagement.renew.enddate")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("strong", null, Object(H.b)(y.planEndYmd, f.a)))), l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, t("pay.settingmanagement.renew.page.renew")), l.a.createElement("div", {
                    className: "lw_td"
                }, l.a.createElement("strong", null, Object(H.b)(j.plus({
                    days: 1
                }), f.a), " ~", " ", "MONTHLY" === S ? Object(H.b)(j.plus({
                    days: 1
                }).endOf("month"), f.a) : Object(H.b)(j.plus({
                    years: 1
                }), f.a))))), l.a.createElement("div", {
                    className: "tx_infor tx_foot"
                }, l.a.createElement("p", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.desc1",
                    components: [l.a.createElement(d.b, {
                        key: "0",
                        to: "/pay/usage-status",
                        className: "link",
                        style: {
                            textDecoration: "underline"
                        }
                    })]
                })), l.a.createElement("p", null, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.renew.page.desc2",
                    components: [l.a.createElement("a", {
                        key: "0",
                        className: "link",
                        href: "#",
                        onClick: Object(O.a)((function() {
                            m.open("".concat(be, "/adm-blset-renewal-help"))
                        }))
                    })]
                })))) : null
            }

            function Ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return he(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? he(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Ne() {
                var e, t, n, c, u, m, E, h, N, _, w, O, j, C, S = Object(r.a)().t,
                    A = Object(s.f)(),
                    T = Object(o.e)().data,
                    D = T.product.isFree,
                    k = Ee(Object(a.useState)(), 2),
                    I = k[0],
                    L = k[1],
                    x = Ee(Object(a.useState)(), 2),
                    U = x[0],
                    P = x[1],
                    M = Ee(Object(a.useState)(), 2),
                    R = M[0],
                    F = M[1],
                    B = "kr" === T.region,
                    K = "jp" === T.region,
                    q = T.domainStatusCode !== g.e.WITHDRAW_STANDBY,
                    $ = R && p.a.isEmpty(R),
                    z = function(e) {
                        return function() {
                            e(), A.push("/pay/settings")
                        }
                    };
                return Object(a.useEffect)((function() {
                    void 0 === I && y.c.getCompanyInfo().then((function(e) {
                        var t = e.data;
                        return L(t)
                    }))
                }), [I]), Object(a.useEffect)((function() {
                    void 0 === U && y.c.getSubscription().then((function(e) {
                        var t = e.data;
                        return P(t)
                    }))
                }), [U]), Object(a.useEffect)((function() {
                    y.c.getPaymentMethod().then((function(e) {
                        return F(e)
                    }))
                }), []), l.a.createElement(l.a.Fragment, null, l.a.createElement(s.b, {
                    className: "upgrade",
                    title: S("pay.settingmanagement.pgtit"),
                    guide: "/adm-blset-qm"
                }, l.a.createElement("div", {
                    className: "settings"
                }, l.a.createElement("div", {
                    className: "sub_header"
                }, l.a.createElement("h4", {
                    className: "sub_title"
                }, B && (null == I ? void 0 : I.businessDetail.businessType) !== Y.a.ETC ? S("pay.settingmanagement.taxinvoice.header") : S("pay.settingmanagement.invoiceinfo.header")), l.a.createElement("div", {
                    className: "task"
                }, l.a.createElement(d.b, {
                    to: B ? "/pay/settings#invoice" : "/pay/payment-method",
                    className: "link"
                }, (null == I ? void 0 : I.companyName) ? S("pay.settingmanagement.tblaction.modify") : S("audit.log.admin.actionType.add")))), l.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.taxinvoice.page.corpname"
                })), l.a.createElement("div", {
                    className: "lw_td"
                }, null !== (e = null == I ? void 0 : I.companyName) && void 0 !== e ? e : "-"))), l.a.createElement("h4", {
                    className: "sub_title"
                }, S("pay.settingmanagement.mailreception.header")), l.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S("pay.settingmanagement.mailreception.manageraddress")), B && l.a.createElement("div", {
                    className: "lw_td"
                }, null !== (t = null == I ? void 0 : I.managerEmail) && void 0 !== t ? t : "-"), K && l.a.createElement("div", {
                    className: "lw_td ui_rspsv"
                }, l.a.createElement("p", null, null !== (n = null == I ? void 0 : I.managerEmail) && void 0 !== n ? n : "-"), l.a.createElement("p", {
                    className: "float"
                }, l.a.createElement(d.b, {
                    to: "/pay/payment-method",
                    className: "link"
                }, (null == I ? void 0 : I.managerEmail) ? S("pay.settingmanagement.tblaction.modify") : S("audit.log.admin.actionType.add")))))), B && l.a.createElement("p", {
                    className: "desc"
                }, l.a.createElement(i.a, {
                    i18nKey: "pay.settingmanagement.mailreception.desc",
                    components: [l.a.createElement(d.b, {
                        to: "/member/users",
                        key: "0"
                    })]
                })), K && "ANNUAL_LICENSE" === (null == U ? void 0 : U.plan) && l.a.createElement(l.a.Fragment, null, l.a.createElement("h4", {
                    className: "sub_title"
                }, S("pay.settingmanagement.license.header")), l.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S("pay.settingmanagement.license.count")), l.a.createElement("div", {
                    className: "lw_td ui_rspsv"
                }, l.a.createElement("p", null, S("pay.upgrade.freetopaid.chooseplan.license_count", {
                    N: Object(b.a)(null !== (c = null == U ? void 0 : U.license) && void 0 !== c ? c : 0)
                })), q && l.a.createElement("p", {
                    className: "float"
                }, l.a.createElement("a", {
                    href: "/pay/settings#license",
                    className: "link"
                }, S("pay.settingmanagement.tblaction.add"))))))), l.a.createElement("h4", {
                    className: "sub_title"
                }, S("pay.settingmanagement.renew.header")), l.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S("pay.settingmanagement.renew.status")), l.a.createElement("div", {
                    className: "lw_td ui_rspsv"
                }, D ? l.a.createElement("p", null, "-") : l.a.createElement(l.a.Fragment, null, l.a.createElement("p", null, B && "MONTHLY" === (null == U ? void 0 : U.plan) && !(null === (u = null == U ? void 0 : U.renewal) || void 0 === u ? void 0 : u.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.monthlyauto")), B && "MONTHLY" === (null == U ? void 0 : U.plan) && "ANNUAL" === (null === (m = null == U ? void 0 : U.renewal) || void 0 === m ? void 0 : m.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.monthlytoannaul")), B && "ANNUAL" === (null == U ? void 0 : U.plan) && !(null === (E = null == U ? void 0 : U.renewal) || void 0 === E ? void 0 : E.plan) && l.a.createElement("strong", null, S("pay.usagestatus.purchaseinfo.contstat.yr")), B && "ANNUAL" === (null == U ? void 0 : U.plan) && "MONTHLY" === (null === (h = null == U ? void 0 : U.renewal) || void 0 === h ? void 0 : h.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.annualtomonthly")), K && "MONTHLY" === (null == U ? void 0 : U.plan) && !(null === (N = null == U ? void 0 : U.renewal) || void 0 === N ? void 0 : N.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.monthlyauto")), K && "MONTHLY" === (null == U ? void 0 : U.plan) && "ANNUAL_LICENSE" === (null === (_ = null == U ? void 0 : U.renewal) || void 0 === _ ? void 0 : _.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.monthlytoannaul")), K && "ANNUAL_LICENSE" === (null == U ? void 0 : U.plan) && "STAY" === (null === (w = null == U ? void 0 : U.renewal) || void 0 === w ? void 0 : w.option) && !(null === (O = null == U ? void 0 : U.renewal) || void 0 === O ? void 0 : O.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.annualauto")), K && "ANNUAL_LICENSE" === (null == U ? void 0 : U.plan) && "REDUCE" === (null === (j = null == U ? void 0 : U.renewal) || void 0 === j ? void 0 : j.option) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.annualreduce")), K && "ANNUAL_LICENSE" === (null == U ? void 0 : U.plan) && "MONTHLY" === (null === (C = null == U ? void 0 : U.renewal) || void 0 === C ? void 0 : C.plan) && l.a.createElement("strong", null, S("pay.settingmanagement.renew.page.annualtomonthly"))), q && l.a.createElement("p", {
                    className: "float"
                }, l.a.createElement("a", {
                    href: "/pay/settings#renewal",
                    className: "link"
                }, S("pay.settingmanagement.tblaction.change")))))), l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S("pay.settingmanagement.renew.enddate")), l.a.createElement("div", {
                    className: "lw_td"
                }, D ? "-" : Object(H.b)(null == U ? void 0 : U.planEndYmd, f.a)))), l.a.createElement("h4", {
                    className: "sub_title"
                }, S("pay.settingmanagement.regularpayment.header")), l.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S("pay.settingmanagement.regularpayment.currnet")), l.a.createElement("div", {
                    className: "lw_td ui_rspsv"
                }, l.a.createElement("p", null, l.a.createElement("strong", null, Object(v.a)(R))), l.a.createElement("p", {
                    className: "float"
                }, l.a.createElement(d.b, {
                    to: "/pay/payment-method",
                    className: "link"
                }, S($ ? "audit.log.admin.actionType.add" : "pay.settingmanagement.tblaction.change"))))), l.a.createElement("div", {
                    className: "lw_tr"
                }, l.a.createElement("div", {
                    className: "lw_th"
                }, S("pay.settingmanagement.regularpayment.recentupdate")), l.a.createElement("div", {
                    className: "lw_td"
                }, $ ? "-" : Object(H.b)(null == R ? void 0 : R.lastUpdateYmdt, f.a)))))), l.a.createElement(s.e, {
                    hash: "#invoice",
                    onBack: z((function() {
                        return L(void 0)
                    }))
                }, B && l.a.createElement(Q, null)), l.a.createElement(s.e, {
                    hash: "#license",
                    onBack: z((function() {
                        return P(void 0)
                    }))
                }, K && l.a.createElement(ae, null)), l.a.createElement(s.e, {
                    hash: "#renewal",
                    onBack: z((function() {
                        return P(void 0)
                    }))
                }, B && l.a.createElement(ve, null), K && l.a.createElement(de, null)))
            }
            var _e = c.a.NCP_CLOUD_URL;

            function we() {
                var e = Object(r.a)().t,
                    t = Object(o.e)().data,
                    n = t.connectionInfos,
                    a = t.product;
                return l.a.createElement(s.c, {
                    breadcrumbs: [{
                        label: a.isNonChargeable ? e("gnb.upgrade") : e("gnb.purchase")
                    }]
                }, n.ncp.connected ? l.a.createElement(u.a, {
                    pageTitle: e("pay.settingmanagement.pgtit"),
                    title: e("pay.move.ncp.notsupport"),
                    description: e("pay.move.ncp_mypage.msg"),
                    linkLabel: e("pay.move.ncp_mypage.btn"),
                    linkUrl: "".concat(_e, "/mypage/manage/info"),
                    loadingContent: l.a.createElement(i.a, {
                        i18nKey: "pay.move.ncp_mypage.loading"
                    })
                }) : l.a.createElement(Ne, null))
            }
        }
    }
]);
//# sourceMappingURL=1206.a8eb336575a424a81ff1.js.map