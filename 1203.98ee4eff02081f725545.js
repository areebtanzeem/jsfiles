(window.webpackJsonp = window.webpackJsonp || []).push([
    [1203], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            })), n.d(t, "c", (function() {
                return h
            })), n.d(t, "e", (function() {
                return N
            })), n.d(t, "d", (function() {
                return w.a
            })), n.d(t, "b", (function() {
                return A.a
            }));
            var a = n(0),
                r = n.n(a),
                l = n(214),
                i = n(21),
                o = n.n(i),
                c = n(45),
                s = n(139),
                u = n(1692),
                m = n(1699),
                d = n(142);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            var b = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        i = e.direction,
                        f = e.message,
                        b = e.children,
                        y = Object(s.a)().t,
                        v = Object(m.c)(),
                        h = p(Object(a.useState)(!1), 2),
                        g = h[0],
                        E = h[1],
                        O = Object(a.useRef)(null),
                        _ = Object(a.useRef)(!1),
                        j = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || E(!1)
                            }), 100)
                        },
                        N = c.isMobile ? {
                            onClick: function() {
                                E((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, E(!0)
                            },
                            onMouseLeave: j
                        };
                    return Object(d.e)(O, j), n ? r.a.createElement("div", Object.assign({
                        ref: O,
                        className: o()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, N), b, g && r.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(i)
                    }, "freeplan" === t ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(u.a, {
                        i18nKey: "tooltip.fr01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), r.a.createElement(l.b, {
                        onClick: v
                    }, y("tooltip.fr02"))) : f && r.a.createElement("p", {
                        className: "msg"
                    }, f))) : r.a.createElement(r.a.Fragment, null, b)
                },
                y = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) t.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (n[a[r]] = e[a[r]])
                    }
                    return n
                },
                v = function(e) {
                    var t = e.children,
                        n = e.className;
                    return r.a.createElement("div", {
                        className: n
                    }, t)
                },
                h = function(e) {
                    var t = e.children,
                        n = e.open,
                        l = e.desc,
                        i = e.close,
                        o = e.Tag,
                        c = void 0 === o ? v : o,
                        u = e.className,
                        m = void 0 === u ? "help_box" : u,
                        d = e.shouldShow,
                        p = void 0 !== d && d,
                        f = e.iconClassName,
                        b = void 0 === f ? "ico_help" : f,
                        h = e.iconDesc,
                        g = void 0 === h ? "help" : h,
                        E = e.style,
                        O = void 0 === E ? {} : E,
                        _ = y(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        j = Object(s.a)().t,
                        N = a.Fragment === c ? {} : {
                            className: m
                        },
                        w = Object(a.useRef)(null),
                        A = Object(a.useRef)(null),
                        S = Object(a.useCallback)((function(e) {
                            w.current && w.current.contains(e.target) || A.current && A.current.contains(e.target) || i()
                        }), []);
                    return Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", S),
                            function() {
                                document.body.removeEventListener("click", S)
                            }
                    }), []), r.a.createElement(c, Object.assign({}, N), r.a.createElement("a", Object.assign({
                        href: "#",
                        className: b
                    }, _, {
                        ref: w
                    }), g), t, p && r.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: A
                    }, r.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, l), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, j("common.closetooltip.label.btn")))))
                };

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function E(e, t) {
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
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != g(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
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
                        var a, r, l, i, o = [],
                            c = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function N() {
                var e = _(Object(a.useState)(!1), 2),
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
            var w = n(1701),
                A = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return f
            }));
            var a = n(0),
                r = n.n(a),
                l = n(21),
                i = n.n(l),
                o = n(12),
                c = n.n(o),
                s = n(139),
                u = n(142),
                m = n(37);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function f(e) {
                var t = e.children,
                    n = e.direction,
                    l = e.useCloseButton,
                    o = void 0 !== l && l,
                    c = e.className,
                    p = void 0 === c ? "" : c,
                    f = e.isDisabled,
                    b = void 0 !== f && f,
                    y = e.initialOpened,
                    v = void 0 !== y && y,
                    h = e.onToggle,
                    g = void 0 === h ? function() {} : h,
                    E = Object(s.a)().t,
                    O = d(Object(a.useState)(v), 2),
                    _ = O[0],
                    j = O[1],
                    N = Object(a.useRef)(),
                    w = Object(u.d)((function(e) {
                        var t = e.target;
                        N.current.contains(t) || j(!1)
                    }));
                return Object(a.useEffect)((function() {
                    g(_)
                }), [_]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: _
                    }, p),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !b && j((function(e) {
                            return !e
                        }))
                    })),
                    style: b ? {
                        cursor: "default"
                    } : null,
                    ref: N
                }, r.a.createElement("i", {
                    className: "blind"
                }, E("common.help"))), _ && r.a.createElement("div", {
                    className: i()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: w,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, o && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return j(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, E("common.closetooltip.label.btn")))))
            }
            f.propTypes = {
                children: c.a.node.isRequired,
                direction: c.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: c.a.bool,
                className: c.a.any,
                isDisabled: c.a.bool,
                initialOpened: c.a.bool,
                onToggle: c.a.func
            }
        },
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return c
            })), n.d(t, "a", (function() {
                return s
            }));
            var a = n(0),
                r = n(45),
                l = n(28),
                i = n(1723),
                o = n(1738);

            function c() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(a.useContext)(o.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    i = u(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return s(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: l.a && r.isMobile,
                        url: i || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function s(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var n = e.method || "get",
                    a = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    r = document.getElementById("downloadModuleIframe"),
                    l = document.getElementById("downloadModuleForm");
                r || (r = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), l ? l.innerHTML = "" : (l = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (r.setAttribute("style", "display:none;"), r.setAttribute("name", "download_frame"), document.body.appendChild(r)), l.setAttribute("style", "display:none;"), e.isMobile || l.setAttribute("target", "download_frame"), l.setAttribute("action", t), l.setAttribute("method", n), e.contentType && l.setAttribute("enctype", e.contentType), l = Object(i.a)(l, a || {}), document.body.appendChild(l), l.submit()
            }

            function u(e) {
                return "string" == typeof e.href
            }
        },
        1718: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return r
            }));
            var a = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return ["http:", "https:"].includes(t.protocol)
                    } catch (e) {
                        return !1
                    }
                },
                r = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return Boolean(t)
                    } catch (e) {
                        return !1
                    }
                }
        },
        1723: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return i
            }));
            var a = n(1718);

            function r(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = t.iframe,
                    r = t.form,
                    l = e.url,
                    o = e.method,
                    c = void 0 === o ? "get" : o,
                    s = e.target,
                    u = void 0 === s ? n : s,
                    m = e.contentType,
                    d = "GET" === c.toUpperCase() ? e.params : e.data;
                if (!Object(a.b)(l)) throw new Error("Invalid URL: ".concat(l));
                if (n) {
                    var p = document.getElementById(n);
                    p || ((p = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(p)), p.setAttribute("style", "display:none;"), p.setAttribute("name", "".concat(u))
                }
                var f = document.getElementById(r);
                f ? f.innerHTML = "" : ((f = document.createElement("form")).setAttribute("id", r), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("action", l), f.setAttribute("method", c), f.setAttribute("target", null != u ? u : "_self"), m && f.setAttribute("enctype", m), (f = i(f, d || {})).submit()
            }

            function l(e, t) {
                var n = document.createElement("input");
                return n.setAttribute("name", e), n.setAttribute("value", t), n
            }

            function i(e, t) {
                return Object.keys(t).forEach((function(n) {
                    var a = t[n];
                    if (Array.isArray(a)) a.forEach((function(t) {
                        e.appendChild(l(n, t))
                    }));
                    else {
                        var r = l(n, a);
                        e.appendChild(r)
                    }
                })), e
            }
        },
        1766: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return u
            }));
            var a, r = n(29),
                l = n(6),
                i = n(145),
                o = n(1704),
                c = l.a.REGION;

            function s(e) {
                return a[e] || ""
            }

            function u(e) {
                if (!e) return "-";
                var t = "kr" === c ? "main.plan.monthlybill.kr" : "main.plan.monthlybill.jp";
                return Object(i.b)(t, {
                    n: Object(o.a)(e),
                    context: r.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                })
            }! function(e) {
                e[e.January = 1] = "January", e[e.February = 2] = "February", e[e.March = 3] = "March", e[e.April = 4] = "April", e[e.May = 5] = "May", e[e.June = 6] = "June", e[e.July = 7] = "July", e[e.August = 8] = "August", e[e.September = 9] = "September", e[e.October = 10] = "October", e[e.November = 11] = "November", e[e.December = 12] = "December"
            }(a || (a = {}))
        },
        2011: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            }));
            var a = n(6),
                r = n(15),
                l = a.a.REGION;

            function i() {
                var e = Object(r.e)().data.connectionInfos;
                return "jp" === l || !!(null == e ? void 0 : e.ncp.connected)
            }
        },
        2624: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return te
            }));
            var a = n(0),
                r = n.n(a),
                l = n(85),
                i = n.n(l),
                o = n(214),
                c = n(140),
                s = n(45),
                u = n(139),
                m = n(1733),
                d = n(28),
                p = n(176),
                f = n(1752),
                b = n(1717),
                y = n(6),
                v = n(15),
                h = n(25),
                g = n(175),
                E = n(1693),
                O = n(32),
                _ = n(216),
                j = n(1705),
                N = n(1704),
                w = n(2011),
                A = n(1766),
                S = n(1930),
                I = n(84),
                M = y.a.NCP_CLOUD_URL,
                x = function() {
                    var e = Object(u.a)().t;
                    return Object(v.e)().data.connectionInfos.ncp.connected ? r.a.createElement("ul", {
                        className: "lw_note_list top_note"
                    }, r.a.createElement("li", null, e("pay.usagehistory.ncp.desc1"), r.a.createElement(I.a, {
                        href: "".concat(M, "/mypage/status/usage"),
                        externalBrowser: !0
                    }, e("pay.usagehistory.ncp.desc1_2")), e("pay.usagehistory.ncp.desc1_3")), r.a.createElement("li", null, e("pay.usagehistory.ncp.desc2"))) : null
                },
                C = n(1692),
                D = n(1700),
                T = n(10),
                P = n(145);

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return k(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var R = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function i(e) {
                            try {
                                c(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                c(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, o)
                        }
                        c((a = a.apply(e, t || [])).next())
                    }))
                },
                L = y.a.REGION,
                U = ["SUSPENDED_WITHDRAWAL", "SUSPENDED_TRIALEND", "SUSPENDED_ADMIN", "SUSPENDED_OVERDUE"],
                F = function(e, t) {
                    return U.includes(e.status) === U.includes(t.status)
                },
                G = function(e) {
                    return e.some((function(e) {
                        return e.license
                    }))
                };

            function H(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.keys(e[0]),
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function() {
                        return !0
                    },
                    a = arguments.length > 3 ? arguments[3] : void 0;
                if (!e.length) return [];
                if (a && !(null == (e = e.filter((function(e) {
                        var t = function(e) {
                            return c.DateTime.fromMillis(e).endOf("day")
                        };
                        return t(e.usageYmd) < t(a)
                    }))) ? void 0 : e.length)) return [];
                var r = e[e.length - 1].usageYmd;
                a && (r = Math.min(r, a - 864e5));
                var l = e[0];
                return (e = e.filter((function(e, a, r) {
                    if (0 === a) return !0;
                    var i = r[a - 1],
                        o = !t.every((function(t) {
                            return e[t] === i[t] && n(e, i)
                        }));
                    return o ? l = e : e.subOptionId && (l.usageEndYmd = Math.max((l.usageEndYmd, e.usageYmd))), o
                }))).map((function(e, t, n) {
                    var a;
                    if (t === n.length - 1) return Object.assign(Object.assign({}, e), {
                        usageEndYmd: r
                    });
                    var l = n[t + 1];
                    return Object.assign(Object.assign({}, e), {
                        usageEndYmd: null !== (a = e.usageEndYmd) && void 0 !== a ? a : l.usageYmd - 864e5
                    })
                })).sort((function(e, t) {
                    return e.usageYmd - t.usageYmd
                }))
            }

            function B(e) {
                return T.a.t("pay.datetime.format", {
                    datetime: c.DateTime.fromMillis(e)
                })
            }

            function q(e, t) {
                return "TRIAL" === e ? 0 : "MONTHLY" === e ? t.monthlyPrice : t.yearlyPrice
            }

            function J(e) {
                return "kr" === L ? Object(P.b)("pay.upgrade.trialtopaid.purchaseconfirm.estimatedbill_unit", {
                    n: e
                }) : "¥ ".concat(e)
            }
            var $ = y.a.PAY_URL,
                V = function(e) {
                    var t = e.query,
                        n = e.data,
                        a = Object(u.a)().t,
                        l = Object(b.b)({
                            href: "".concat($, "/usage/optionPlusCsv.download")
                        });
                    return n ? r.a.createElement(r.a.Fragment, null, r.a.createElement("h5", {
                        className: "product_title"
                    }, a("pay.usagehistory.option.lbl.optionplus2"), " ", r.a.createElement(D.d, {
                        useCloseButton: !0
                    }, r.a.createElement("strong", {
                        className: "tit"
                    }, a("pay.usagehistory.option.lbl.optionplus2")), r.a.createElement("p", {
                        className: "msg"
                    }, a("partnerjoin.optionplus.desc4")), r.a.createElement("strong", {
                        className: "tit"
                    }, a("pay.usagehistory.tooltip1.title")), r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(C.a, {
                        i18nKey: "pay.usagehistory.tooltip1.desc"
                    })))), r.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th period"
                    }, a("pay.description.option.storage.interval")), r.a.createElement("div", {
                        className: "lw_th"
                    }, a("pay.description.option.optionplus.amount")), r.a.createElement("div", {
                        className: "lw_th"
                    }, a("pay.description.option.optionplus.detail"))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td period",
                        title: a("pay.description.option.storage.interval")
                    }, B(n.startYmd), " - ", B(n.endYmd)), r.a.createElement("div", {
                        className: "lw_td",
                        title: a("pay.description.option.optionplus.amount")
                    }, a("pay.upgrade.yen", {
                        n: Object(N.a)(n.useAmount)
                    })), r.a.createElement("div", {
                        className: "lw_td",
                        title: a("pay.description.option.optionplus.detail")
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "btn_download",
                        onClick: function(e) {
                            if (e.preventDefault(), t) {
                                var n = function(e) {
                                    return {
                                        method: "get",
                                        headers: {
                                            accept: "text/csv,application/vnd.ms-excel;"
                                        },
                                        responseType: "blob",
                                        params: {
                                            year: e.year,
                                            month: e.month
                                        },
                                        paramsSerializer: function(e) {
                                            return i.a.stringify(e)
                                        }
                                    }
                                }({
                                    year: t.year,
                                    month: t.month
                                });
                                l(n)
                            }
                        }
                    }, a("archive.down.download")))))) : null
                },
                W = [O.a.DRIVE, O.a.MESSAGE_ARCHIVING, O.a.MAIL_ARCHIVING, O.a.OLD_ARCHIVING],
                z = [O.a.SHARED_STORAGE, O.a.BUSINESS_CONTACT, O.a.OLD_SHARED_STORAGE],
                K = function(e) {
                    var t = e.data,
                        n = Object(u.a)().t,
                        l = Object(v.e)().data,
                        i = l.region,
                        o = l.partnership,
                        s = Object(a.useMemo)((function() {
                            return t ? W.reduce((function(e, n) {
                                var a = H(t.filter((function(e) {
                                    return e.optionProductId === n
                                })), ["optionProductId", "plan", "member", "license"], (function(e, t) {
                                    return n = e.usageYmd, a = t.usageYmd, r = c.DateTime.fromMillis(n).startOf("day"), l = c.DateTime.fromMillis(a).startOf("day").plus({
                                        day: 1
                                    }), ["year", "month", "day"].every((function(e) {
                                        return r[e] === l[e]
                                    })) && F(e, t);
                                    var n, a, r, l
                                }));
                                return e.concat(a)
                            }), []) : []
                        }), [t]),
                        m = Object(a.useMemo)((function() {
                            return t ? z.reduce((function(e, n) {
                                var a = H(t.filter((function(e) {
                                    return e.optionProductId === n
                                })), ["optionProductId", "plan", "itemCount", "subOptionId"], (function(e, t) {
                                    return e.subOptionId === t.subOptionId && F(e, t)
                                }));
                                return e.concat(a)
                            }), []) : []
                        }), [t]),
                        d = G(s);
                    return "kr" !== i || o ? 0 === s.length && 0 === m.length ? null : r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, n("pay.description.option.header2"))), s.length > 0 && r.a.createElement(r.a.Fragment, null, r.a.createElement("h5", {
                        className: "product_title"
                    }, n("kr" === i ? "pay.description.option.archive.header" : "pay.montly-usage.option.title_1")), r.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th period"
                    }, n("pay.description.plan.lbl.period")), r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.description.maxuser.lbl.plan")), "jp" === i && r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.usage-history.price.lbl"), r.a.createElement(j.a, null, n("pay.usage-status.basic-product.tooltip"))), r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.description.plan.lbl.qty")), d && r.a.createElement("div", {
                        className: "lw_th"
                    }, n("partner.partnerjoin.billing.pay.license.lbl_single_line"))), s.map((function(e) {
                        var t = e.usageYmd,
                            a = e.usageEndYmd,
                            l = e.plan,
                            o = e.priceInfo,
                            c = e.optionProductId,
                            s = e.member,
                            u = e.license,
                            m = e.status;
                        return r.a.createElement("div", {
                            key: "".concat(c).concat(t),
                            className: "lw_tr"
                        }, r.a.createElement("div", {
                            className: "lw_td period",
                            title: n("pay.description.plan.lbl.period")
                        }, B(t), " - ", B(a), U.includes(m) && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("em", {
                            className: "emp"
                        }, n("partner.partnerjoin.billing.pay.suspention.tblaction")))), r.a.createElement("div", {
                            className: "lw_td",
                            title: n("pay.description.maxuser.lbl.plan")
                        }, S.d[c]), "jp" === i && r.a.createElement("div", {
                            className: "lw_td",
                            title: n("pay.usage-history.price.lbl")
                        }, J(Object(N.a)(q(l, o)))), r.a.createElement("div", {
                            className: "lw_td",
                            title: n("pay.description.plan.lbl.qty")
                        }, Object(N.a)(s)), d && r.a.createElement("div", {
                            className: "lw_td",
                            title: n("partner.partnerjoin.billing.pay.license.lbl_single_line")
                        }, u ? Object(N.a)(u) : "-"))
                    })))), m.length > 0 && r.a.createElement(r.a.Fragment, null, r.a.createElement("h5", {
                        className: "product_title"
                    }, n("kr" === i ? "pay.description.option.storage.header" : "pay.montly-usage.option.title_2")), r.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th period"
                    }, n("pay.description.plan.lbl.period")), r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.description.maxuser.lbl.plan")), r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.description.unit")), "jp" === i && r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.usage-history.price.lbl2"), r.a.createElement(j.a, null, n("pay.usage-status.basic-product.tooltip")))), m.map((function(e) {
                        var t, a = e.usageYmd,
                            l = e.usageEndYmd,
                            o = e.plan,
                            c = e.priceInfo,
                            s = e.optionProductId,
                            u = e.subOptionId,
                            m = e.itemCount,
                            d = e.status;
                        return r.a.createElement("div", {
                            key: "".concat(s).concat(a),
                            className: "lw_tr"
                        }, r.a.createElement("div", {
                            className: "lw_td period",
                            title: n("pay.description.plan.lbl.period")
                        }, B(a), " - ", B(l), U.includes(d) && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("em", {
                            className: "emp"
                        }, n("partner.partnerjoin.billing.pay.suspention.tblaction")))), r.a.createElement("div", {
                            className: "lw_td",
                            title: n("pay.description.maxuser.lbl.plan")
                        }, S.d[s]), r.a.createElement("div", {
                            className: "lw_td",
                            title: n("pay.description.unit")
                        }, u === O.b.OLD_SHARED_STORAGE ? n("pay.usagestatus.option.sharedstorage.desc_2", {
                            N: m
                        }) : null !== (t = S.e[u]) && void 0 !== t ? t : ""), "jp" === i && r.a.createElement("div", {
                            className: "lw_td",
                            title: n("pay.usage-history.price.lbl")
                        }, J(Object(N.a)(q(o, c)))))
                    }))))) : null
                };

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Z = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function i(e) {
                            try {
                                c(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                c(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, o)
                        }
                        c((a = a.apply(e, t || [])).next())
                    }))
                },
                ee = y.a.PAY_URL;

            function te() {
                var e, t, n = this,
                    l = Object(v.e)(),
                    y = l.data,
                    I = y.product,
                    M = y.region,
                    C = y.connectionInfos.ncp.connected,
                    D = l.ui.view,
                    T = Object(u.a)().t,
                    P = Q(Object(a.useState)(), 2),
                    k = P[0],
                    L = P[1],
                    $ = Q(Object(a.useState)(), 2),
                    W = $[0],
                    z = $[1],
                    X = Q(Object(a.useState)({
                        yearOptions: [],
                        monthOptions: []
                    }), 2),
                    te = X[0],
                    ne = X[1],
                    ae = Object(S.b)(),
                    re = Object(S.c)(M),
                    le = Q(Object(a.useState)(), 2),
                    ie = le[0],
                    oe = le[1];
                Object(a.useEffect)((function() {
                    C ? p.c.getNcpMember().then((function(e) {
                        var t = e.data;
                        oe(t)
                    })) : oe(null)
                }), [C]);
                var ce = Object(a.useMemo)((function() {
                        if (k) {
                            var e = k.usageStartYmdt,
                                t = /^\d{4}-\d{2}-\d{2}$/.test("".concat(e)) ? c.DateTime.fromMillis(Number(new Date(e))) : c.DateTime.fromMillis(e);
                            if ("MIGRATION" === (null == ie ? void 0 : ie.status)) {
                                var n = c.DateTime.local().minus({
                                    year: 5
                                });
                                if (n > t) return n
                            }
                            return t
                        }
                    }), [k, ie]),
                    se = Object(a.useMemo)((function() {
                        return "MIGRATION" === (null == ie ? void 0 : ie.status) ? c.DateTime.fromMillis(ie.regYmdt).minus({
                            day: 1
                        }) : c.DateTime.local()
                    }), [ie]);
                Object(a.useEffect)((function() {
                    R(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n, a, r, l, i;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, Promise.all([p.c.getDomain(), p.c.getSubscription()]);
                                case 2:
                                    return t = e.sent, n = Y(t, 2), a = n[0].data, r = n[1].data, l = a.domainInfo.joinYmdt, i = r.planStartYmd, e.abrupt("return", {
                                        joinYmdt: l,
                                        planStartYmd: i,
                                        usageStartYmdt: l < i ? l : i
                                    });
                                case 9:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    }))).then((function(e) {
                        return L(e)
                    }))
                }), []), Object(a.useEffect)((function() {
                    if (void 0 !== ie) {
                        var e = se.year,
                            t = se.month;
                        z({
                            year: e,
                            month: t
                        })
                    }
                }), [se, ie]), Object(a.useEffect)((function() {
                    if (ce) {
                        var e = ce.year,
                            t = se.year,
                            n = Array(t - e + 1).fill(null).map((function(t, n) {
                                return e + n
                            }));
                        ne((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                yearOptions: n
                            })
                        }))
                    }
                }), [ce, ie]), Object(a.useEffect)((function() {
                    if ((null == W ? void 0 : W.year) && ce && se) {
                        var e = ce.year,
                            t = ce.month,
                            n = se.year,
                            a = se.month,
                            r = Array(12).fill(null).map((function(e, t) {
                                return t + 1
                            }));
                        W.year === n && (r = r.filter((function(e) {
                            return e <= a
                        }))), W.year === e && (r = r.filter((function(e) {
                            return t <= e
                        }))), ne((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                monthOptions: r
                            })
                        }))
                    }
                }), [null == W ? void 0 : W.year, ce, se]);
                var ue = Q(Object(a.useState)(D !== v.d.SMALL && !s.isMobile), 2),
                    me = ue[0],
                    de = ue[1],
                    pe = Object(_.c)((function() {
                        return Z(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (W) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", []);
                                    case 2:
                                        if (void 0 !== ie) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", []);
                                    case 4:
                                        return e.next = 6, p.c.getBasicUsages(W).then((function(e) {
                                            var t = e.data,
                                                n = {};
                                            return f.a.serial(t.items.map((function(e) {
                                                return function() {
                                                    return n[e.productId] ? Object.assign(Object.assign({}, n[e.productId]), e) : p.c.getProduct(e.productId).then((function(t) {
                                                        var a = t.data;
                                                        return n[e.productId] = a, Object.assign(Object.assign({}, a), e)
                                                    }))
                                                }
                                            })))
                                        }));
                                    case 6:
                                        return t = e.sent, e.abrupt("return", H(t, ["productId", "plan", "member", "license"], F, null == ie ? void 0 : ie.regYmdt));
                                    case 8:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [W, ie], {
                        default: []
                    }),
                    fe = me ? pe : pe.slice(0, 2),
                    be = G(fe),
                    ye = Object(a.useMemo)((function() {
                        return H(pe, ["productId", "plan", "maxMember"], F).filter((function(e) {
                            return e.maxMember
                        }))
                    }), [pe]),
                    ve = Object(_.c)((function() {
                        if (W) return p.c.getOptionPlusUsage(W).catch((function() {
                            return {
                                data: void 0
                            }
                        })).then((function(e) {
                            return e.data
                        }))
                    }), [W]),
                    he = Object(_.c)((function() {
                        if (W) return g.a.show(), p.c.getOptionProductUsage(Object.values(O.a), W).then((function(e) {
                            return Promise.all(e.map((function(e) {
                                var t = e.optionProductId,
                                    n = e.subOptionId;
                                return p.c.getOptionProductDetail(t, n).then((function(t) {
                                    var n = t.data;
                                    return Object.assign(Object.assign({}, e), n)
                                }))
                            })))
                        })).finally((function() {
                            return g.a.hide()
                        }))
                    }), [W]),
                    ge = Object(b.b)({
                        href: "".concat(ee, "/usage/userHistoryCsv.download")
                    }),
                    Ee = Object(w.a)(),
                    Oe = (I.isFree || 0 === pe.length) && 0 === (null == he ? void 0 : he.length) && !ve;
                return r.a.createElement(E.c, {
                    breadcrumbs: [{
                        label: I.isChargeable ? T("gnb.purchase") : T("gnb.upgrade")
                    }]
                }, r.a.createElement(E.b, {
                    className: "upgrade",
                    title: T("lnb.purchase.usage-history"),
                    guide: Ee ? "/adm-blhistory-qm" : ""
                }, r.a.createElement("div", {
                    className: "contents_body"
                }, r.a.createElement("div", {
                    className: "product_box"
                }, r.a.createElement(x, null), (!C || "MIGRATION" === (null == ie ? void 0 : ie.status) && fe.length > 0) && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "select_area"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_year",
                    className: "lw_selectbox_label"
                }, T("pay.billinghistory.view.yr", {
                    YYYY: null !== (e = null == W ? void 0 : W.year) && void 0 !== e ? e : ""
                })), r.a.createElement("select", {
                    id: "selectbox_year",
                    className: "lw_selectbox_source",
                    onChange: function(e) {
                        if (ce && se && W) {
                            var t = Number(e.target.value),
                                n = ce.year,
                                a = ce.month,
                                r = se.year,
                                l = se.month,
                                i = W.month;
                            t === r && l < i ? i = l : t === n && i < a && (i = a), z((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    year: t,
                                    month: i
                                })
                            }))
                        }
                    },
                    value: null == W ? void 0 : W.year
                }, te.yearOptions.map((function(e) {
                    return r.a.createElement("option", {
                        key: e,
                        value: e
                    }, T("pay.billinghistory.view.yr", {
                        YYYY: e
                    }))
                })))), r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_month",
                    className: "lw_selectbox_label"
                }, T("pay.description.opn.mo", {
                    MM: h.a === d.h.en_US ? W ? Object(A.b)(W.month) : "" : null !== (t = null == W ? void 0 : W.month) && void 0 !== t ? t : ""
                })), r.a.createElement("select", {
                    id: "selectbox_month",
                    className: "lw_selectbox_source",
                    onChange: function(e) {
                        var t = e.target.value;
                        z((function(e) {
                            return e && Object.assign(Object.assign({}, e), {
                                month: t
                            })
                        }))
                    },
                    value: null == W ? void 0 : W.month
                }, te.monthOptions.map((function(e) {
                    return r.a.createElement("option", {
                        key: e,
                        value: e
                    }, T("pay.description.opn.mo", {
                        MM: h.a === d.h.en_US ? Object(A.b)(e) : e
                    }))
                }))))), !I.isFree && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "sub_header"
                }, r.a.createElement("h4", {
                    className: "sub_title"
                }, T("pay.description.plan.header")), "kr" === M && D !== v.d.SMALL && !s.isMobile && r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement(m.a, {
                    className: "link",
                    onClick: function() {
                        if (W) {
                            var e = W.year,
                                t = W.month;
                            ge({
                                method: "get",
                                headers: {
                                    accept: "text/csv,application/vnd.ms-excel;"
                                },
                                responseType: "blob",
                                params: {
                                    year: e,
                                    month: t
                                },
                                paramsSerializer: function(e) {
                                    return i.a.stringify(e)
                                }
                            })
                        }
                    }
                }, T("pay.description.btn.userchangerecord")))), r.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th period"
                }, T("pay.description.maxuser.lbl.period")), r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.description.maxuser.lbl.plan")), r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.description.option.archive.contract")), "jp" === M && r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.usage-history.price.lbl"), r.a.createElement(j.a, null, T("pay.usage-status.basic-product.tooltip"))), r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.description.plan.lbl.qty")), be && r.a.createElement("div", {
                    className: "lw_th"
                }, T("partner.partnerjoin.billing.pay.license.lbl_single_line"))), fe.map((function(e) {
                    var t = e.usageYmd,
                        n = e.usageEndYmd,
                        a = e.productId,
                        l = e.plan,
                        i = e.priceInfo,
                        o = e.member,
                        c = e.license,
                        s = e.status;
                    return r.a.createElement("div", {
                        key: "".concat(a).concat(t),
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td period",
                        title: T("pay.description.maxuser.lbl.period")
                    }, B(t), " -", " ", B(n), U.includes(s) && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("em", {
                        className: "emp"
                    }, T("partner.partnerjoin.billing.pay.suspention.tblaction")))), r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.description.maxuser.lbl.plan")
                    }, re[a]), r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.description.option.archive.contract")
                    }, ae[l]), "jp" === M && r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.usage-history.price.lbl")
                    }, J(Object(N.a)(q(l, i)))), r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.description.plan.lbl.qty")
                    }, Object(N.a)(o)), be && r.a.createElement("div", {
                        className: "lw_td",
                        title: T("partner.partnerjoin.billing.pay.license.lbl_single_line")
                    }, c ? Object(N.a)(c) : "-"))
                }))), !me && pe.length > 2 && r.a.createElement("div", {
                    className: "btn_wrap"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_more",
                    onClick: function() {
                        de(!0)
                    }
                }, T("pay.description.option.tblaction.more")))), r.a.createElement(K, {
                    data: he
                }), r.a.createElement(V, {
                    query: W,
                    data: ve
                }), pe.some((function(e) {
                    return e.maxMember
                })) && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "sub_header"
                }, r.a.createElement("h4", {
                    className: "sub_title"
                }, T("pay.description.maxuser.header"))), r.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th period"
                }, T("pay.description.option.archive.interval")), r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.description.maxuser.lbl.plan")), r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.description.option.archive.contract")), r.a.createElement("div", {
                    className: "lw_th"
                }, T("pay.description.maxuser.lbl.max"))), ye.map((function(e) {
                    var t = e.usageYmd,
                        n = e.usageEndYmd,
                        a = e.productId,
                        l = e.plan,
                        i = e.maxMember,
                        o = e.status;
                    return r.a.createElement("div", {
                        key: t,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td period",
                        title: T("pay.description.option.archive.interval")
                    }, B(t), " -", " ", B(n), U.includes(o) && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("em", {
                        className: "emp"
                    }, T("partner.partnerjoin.billing.pay.suspention.tblaction")))), r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.description.maxuser.lbl.plan")
                    }, re[a]), r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.description.option.archive.contract")
                    }, ae[l]), r.a.createElement("div", {
                        className: "lw_td",
                        title: T("pay.description.maxuser.lbl.max")
                    }, i ? Object(N.a)(i) : ""))
                })))), Oe && r.a.createElement(o.h, {
                    icon: "data",
                    desc: T("monthlyusage.nopaidproduct")
                }))))))
            }
        }
    }
]);
//# sourceMappingURL=1203.98ee4eff02081f725545.js.map