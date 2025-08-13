(window.webpackJsonp = window.webpackJsonp || []).push([
    [1212], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return E
            })), n.d(t, "e", (function() {
                return j
            })), n.d(t, "d", (function() {
                return A.a
            })), n.d(t, "b", (function() {
                return N.a
            }));
            var a = n(0),
                r = n.n(a),
                l = n(214),
                i = n(21),
                o = n.n(i),
                c = n(45),
                u = n(139),
                s = n(1692),
                d = n(1699),
                m = n(142);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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
            var p = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        i = e.direction,
                        b = e.message,
                        p = e.children,
                        v = Object(u.a)().t,
                        y = Object(d.c)(),
                        E = f(Object(a.useState)(!1), 2),
                        g = E[0],
                        h = E[1],
                        O = Object(a.useRef)(null),
                        S = Object(a.useRef)(!1),
                        w = function() {
                            S.current = !1, setTimeout((function() {
                                S.current || h(!1)
                            }), 100)
                        },
                        j = c.isMobile ? {
                            onClick: function() {
                                h((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                S.current = !0, h(!0)
                            },
                            onMouseLeave: w
                        };
                    return Object(m.e)(O, w), n ? r.a.createElement("div", Object.assign({
                        ref: O,
                        className: o()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, j), p, g && r.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(i)
                    }, "freeplan" === t ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), r.a.createElement(l.b, {
                        onClick: y
                    }, v("tooltip.fr02"))) : b && r.a.createElement("p", {
                        className: "msg"
                    }, b))) : r.a.createElement(r.a.Fragment, null, p)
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
                        l = e.desc,
                        i = e.close,
                        o = e.Tag,
                        c = void 0 === o ? y : o,
                        s = e.className,
                        d = void 0 === s ? "help_box" : s,
                        m = e.shouldShow,
                        f = void 0 !== m && m,
                        b = e.iconClassName,
                        p = void 0 === b ? "ico_help" : b,
                        E = e.iconDesc,
                        g = void 0 === E ? "help" : E,
                        h = e.style,
                        O = void 0 === h ? {} : h,
                        S = v(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        w = Object(u.a)().t,
                        j = a.Fragment === c ? {} : {
                            className: d
                        },
                        A = Object(a.useRef)(null),
                        N = Object(a.useRef)(null),
                        _ = Object(a.useCallback)((function(e) {
                            A.current && A.current.contains(e.target) || N.current && N.current.contains(e.target) || i()
                        }), []);
                    return Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", _),
                            function() {
                                document.body.removeEventListener("click", _)
                            }
                    }), []), r.a.createElement(c, Object.assign({}, j), r.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, S, {
                        ref: A
                    }), g), t, f && r.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: N
                    }, r.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, l), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: S.onClose
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w("common.closetooltip.label.btn")))))
                };

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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

            function j() {
                var e = S(Object(a.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? h(Object(n), !0).forEach((function(t) {
                            O(e, t, n[t])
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
            var A = n(1701),
                N = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var a = n(0),
                r = n.n(a),
                l = n(21),
                i = n.n(l),
                o = n(12),
                c = n.n(o),
                u = n(139),
                s = n(142),
                d = n(37);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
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

            function b(e) {
                var t = e.children,
                    n = e.direction,
                    l = e.useCloseButton,
                    o = void 0 !== l && l,
                    c = e.className,
                    f = void 0 === c ? "" : c,
                    b = e.isDisabled,
                    p = void 0 !== b && b,
                    v = e.initialOpened,
                    y = void 0 !== v && v,
                    E = e.onToggle,
                    g = void 0 === E ? function() {} : E,
                    h = Object(u.a)().t,
                    O = m(Object(a.useState)(y), 2),
                    S = O[0],
                    w = O[1],
                    j = Object(a.useRef)(),
                    A = Object(s.d)((function(e) {
                        var t = e.target;
                        j.current.contains(t) || w(!1)
                    }));
                return Object(a.useEffect)((function() {
                    g(S)
                }), [S]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: S
                    }, f),
                    onClick: Object(d.a)((function(e) {
                        e.stopPropagation(), !p && w((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: j
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("common.help"))), S && r.a.createElement("div", {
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
                }, t, o && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return w(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("common.closetooltip.label.btn")))))
            }
            b.propTypes = {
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
                return u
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
                    i = s(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return u(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: l.a && r.isMobile,
                        url: i || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function u(e) {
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

            function s(e) {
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
                    u = e.target,
                    s = void 0 === u ? n : u,
                    d = e.contentType,
                    m = "GET" === c.toUpperCase() ? e.params : e.data;
                if (!Object(a.b)(l)) throw new Error("Invalid URL: ".concat(l));
                if (n) {
                    var f = document.getElementById(n);
                    f || ((f = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("name", "".concat(s))
                }
                var b = document.getElementById(r);
                b ? b.innerHTML = "" : ((b = document.createElement("form")).setAttribute("id", r), document.body.appendChild(b)), b.setAttribute("style", "display:none;"), b.setAttribute("action", l), b.setAttribute("method", c), b.setAttribute("target", null != s ? s : "_self"), d && b.setAttribute("enctype", d), (b = i(b, m || {})).submit()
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
        1942: function(e, t, n) {
            "use strict";
            var a = n(10),
                r = n(6);

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var i, o = [{
                label: a.a.t("audit.log.receivedMail.contHeader.title"),
                link: "/audit/mail/received"
            }, {
                label: a.a.t("audit.log.sentMail.contHeader.title"),
                link: "/audit/mail/sent"
            }, {
                label: a.a.t("audit.log.deletedMail.contHeader.title"),
                link: "/audit/mail/deleted"
            }].concat(function(e) {
                if (Array.isArray(e)) return l(e)
            }(i = r.e ? [{
                label: a.a.t("audit.log.readMail.contHeader.title"),
                link: "/audit/mail/read"
            }, {
                label: a.a.t("audit.log.readReceiptMail.contHeader.title"),
                link: "/audit/mail/read-receipt"
            }] : []) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(i) || function(e, t) {
                if (e) {
                    if ("string" == typeof e) return l(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                }
            }(i) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }());
            t.a = o
        },
        2645: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return M
            }));
            var a = n(0),
                r = n.n(a),
                l = n(214),
                i = n(10),
                o = n(140),
                c = n(139),
                u = n(143),
                s = n(1715),
                d = n(1713),
                m = n(1693),
                f = n(1725),
                b = n(1721),
                p = n(1729),
                v = n(1740),
                y = n(1942),
                E = n(1717),
                g = n(6),
                h = n(15),
                O = n(1700),
                S = function(e) {
                    return /(Blocked|Returned|rejected)/.test(e)
                };

            function w(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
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
            var A = function(e, t, n, a) {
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
                N = g.a.AUDIT_URL,
                _ = function() {
                    var e = Object(c.a)().t,
                        t = Object(m.g)().state,
                        n = Object(h.e)().data,
                        l = n.domainId,
                        i = n.isTenantTopManager,
                        o = n.tenantId,
                        s = t || {},
                        d = s.allAttachCountsDesc,
                        f = s.subject,
                        p = s.envfrom,
                        v = s.envfromName,
                        y = s.fromName,
                        g = s.fromEmail,
                        j = s.date,
                        _ = s.fileCnt,
                        C = s.mailSize,
                        I = s.mailsn,
                        R = s.messageid,
                        T = s.receiverList,
                        k = s.isBigsize,
                        U = s.rl,
                        M = s.domainId,
                        D = s.sessionid,
                        P = Object(b.d)().isMultiInstance,
                        L = w(Object(a.useState)(), 2),
                        H = L[0],
                        x = L[1];
                    return Object(a.useEffect)((function() {
                        var e = {
                            domainId: M || l,
                            tenantId: o,
                            rangeName: P || !i ? "domain" : "tenant",
                            messageId: R,
                            mailRcptInfos: T.map((function(e) {
                                return {
                                    from: e.email,
                                    sessionId: D
                                }
                            }))
                        };
                        u.c.getMailForwardInfos(e).then((function(e) {
                            x(e.data.result)
                        }))
                    }), []), r.a.createElement(m.d, {
                        className: "audit",
                        title: e("audit.mon.layer.detail.lyrtit"),
                        task: k && r.a.createElement("button", {
                            type: "button",
                            className: "btn_download",
                            onClick: function() {
                                return A(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, u.b.checkSessionId();
                                            case 2:
                                                Object(E.a)({
                                                    url: "".concat(N, "/audit/watch/log/api/sent-mail/rcptInfoList"),
                                                    method: "get",
                                                    params: {
                                                        id: R,
                                                        rl: U,
                                                        domainId: M
                                                    }
                                                });
                                            case 3:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, e("common.receiverList.downloadAll"))
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, e("audit.log.mail.detail.mailInfo")), r.a.createElement("div", {
                        className: "detail_info"
                    }, r.a.createElement("strong", {
                        className: "tit"
                    }, f), r.a.createElement("dl", null, r.a.createElement("dt", null, e("audit.listHeader.sender")), r.a.createElement("dd", null, r.a.createElement("span", {
                        className: "name"
                    }, y), r.a.createElement("span", {
                        className: "email"
                    }, g)), r.a.createElement("dt", null, e("audit.log.mail.detail.originalsender")), r.a.createElement("dd", null, r.a.createElement("span", {
                        className: "name"
                    }, v), r.a.createElement("span", {
                        className: "email"
                    }, p)), r.a.createElement("dt", null, e("audit.listHeader.sentDate")), r.a.createElement("dd", null, j), r.a.createElement("dt", null, e("audit.listHeader.file")), r.a.createElement("dd", null, null != d ? d : e("cm_option8", {
                        number: _
                    })), r.a.createElement("dt", null, e("audit.log.mail.detail.size")), r.a.createElement("dd", null, C), r.a.createElement("dt", null, e("audit.log.mail.detail.mailSN")), r.a.createElement("dd", null, I))), r.a.createElement("h4", {
                        className: "sub_title"
                    }, e("audit.log.mail.detail.sendList")), k && r.a.createElement(O.d, {
                        useCloseButton: !0
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("audit.log.mail.detail.tooltip.desc"))), r.a.createElement("div", {
                        className: "lw_table tb_cols_detail"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th time"
                    }, e("audit.log.mail.detail.time")), r.a.createElement("div", {
                        className: "lw_th receiver"
                    }, e("audit.listHeader.receiver")), r.a.createElement("div", {
                        className: "lw_th status"
                    }, e("audit.log.mail.detail.result")), r.a.createElement("div", {
                        className: "lw_th msg"
                    }, e("audit.log.mail.detail.message")), r.a.createElement("div", {
                        className: "lw_th forward"
                    }, e("audit.log.mail.detail.autoForward"))), r.a.createElement("div", {
                        className: "tbody"
                    }, T && T.map((function(e) {
                        return r.a.createElement("div", {
                            key: e.email,
                            className: "lw_tr"
                        }, r.a.createElement("div", {
                            className: "lw_td time"
                        }, e.date), r.a.createElement("div", {
                            className: "lw_td receiver"
                        }, e.name, r.a.createElement("span", {
                            className: "email"
                        }, e.email)), r.a.createElement("div", {
                            className: "lw_td status"
                        }, S(e.result) ? r.a.createElement("strong", {
                            className: "fail"
                        }, e.result) : e.result), r.a.createElement("div", {
                            className: "lw_td msg"
                        }, e.message), r.a.createElement("div", {
                            className: "lw_td forward"
                        }, null == H ? void 0 : H[e.email].map((function(e, t) {
                            return r.a.createElement(r.a.Fragment, {
                                key: e
                            }, !!t && r.a.createElement("br", null), e)
                        }))))
                    })))))
                };

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return I(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? I(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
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
                T = {
                    QUEUED: "Sending",
                    QUEUED_NORMAL: "Sending",
                    QUEUED_REPLY: "Sending",
                    QUEUED_FORWARD: "Sending",
                    QUEUED_SENDONLY: "Sending",
                    QUEUED_UNKNOWN: "Sending",
                    FINISH_TOME: "Added to Memo",
                    FINISH_RESERVE: "Reserved",
                    FINISH_DELAY: "Waiting to be Sent",
                    FINISH_TEMPLATE: "Save Template",
                    SUCCESS: "Success",
                    DISCARD: "Blocked",
                    REQUEUE: "Sending",
                    AUDIT_APPROVAL: "Waiting for Approval",
                    AUDIT_DISCARD: "Audit Blocked",
                    AUDIT_APPROVAL_REJECT: "Approval rejected",
                    LOCAL_SAVE_SUCCESS: "Success",
                    LOCAL_SAVE_DISCARD: "Blocked",
                    REVISE: "Sending",
                    REMOTE_QUEUED_SUCCESS: "Sending",
                    REJECT: "Blocked",
                    ENQUE: "Sending",
                    BOUNCE: "Returned",
                    RETURN: "Returned",
                    "-": "No Response"
                },
                k = function(e) {
                    var t = "true" === e.isBigsize,
                        n = Object.keys(e.rcptResult),
                        a = t ? -1 : parseInt(e.request || 0, 10),
                        r = {};
                    t || (Object.values(e.rcptResult).forEach((function(e) {
                        var t = e.action,
                            n = void 0 === t ? "" : t,
                            a = T[n] || n;
                        r[a] ? r[a]++ : r[a] = 1
                    })), 0 === Object.keys(e.rcptResult).length && (r[T[e.action] || e.action] = 1));
                    var l = Object.values(e.rcptResult).map((function(e) {
                        return {
                            email: null == e ? void 0 : e.rcptto,
                            name: e.rcpttoName,
                            date: o.DateTime.fromMillis(e.timestamp).toFormat(v.a),
                            result: T[e.action] || e.action,
                            message: e.msg
                        }
                    }));
                    l.length || l.push({
                        date: e.date,
                        result: T[e.action] || e.action,
                        email: e.fromaddr,
                        name: e.fromname,
                        message: "-"
                    });
                    var i = !t && a > 0 ? e.rcptResult[n[0]].rcpttoName : "",
                        c = !t && a > 0 ? n[0] : "";
                    return Object.assign(Object.assign({}, e), {
                        fromName: e.fromname,
                        fromEmail: e.fromaddr,
                        receiverCount: a,
                        receiverName: i,
                        receiverEmail: c,
                        mailSN: e.mailsn,
                        mailSize: e.mailsize ? e.mailsize.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "-",
                        result: r,
                        receiverList: l,
                        isBigsize: t
                    })
                };

            function U() {
                var e = this,
                    t = Object(c.a)().t,
                    n = Object(m.f)(),
                    a = Object(b.d)(),
                    o = a.ready,
                    s = a.openDownloadLayer,
                    v = a.data,
                    E = a.error,
                    g = a.handleSubmitSearchForm,
                    h = a.initialQueryParams,
                    O = a.getClickedItem,
                    w = a.validateSearchForm,
                    j = a.handleErrorSearchForm,
                    A = a.listRef,
                    N = a.isFreePlan,
                    I = v && 0 === v.logItems.length;
                return r.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: t("gnb.audit")
                    }]
                }, r.a.createElement(m.b, {
                    className: "audit fix_layout",
                    title: t("audit.log.mail.contHeader.title"),
                    guide: "/adm-adml-qm",
                    warnningRibbon: t("audit.policy.guidemessage"),
                    task: r.a.createElement(l.d, {
                        label: t("audit.btn.downloadLogs"),
                        type: "outlined",
                        size: "large",
                        onClick: function() {
                            s()
                        },
                        disabled: I || N
                    }),
                    tabs: y.a
                }, o && r.a.createElement(r.a.Fragment, null, r.a.createElement(l.s, null, r.a.createElement(d.b, {
                    initialValues: h,
                    validate: w,
                    onError: j,
                    onSubmit: g
                }, r.a.createElement(f.d, null, r.a.createElement(l.o.Item, {
                    label: t("audit.listHeader.sender")
                }, r.a.createElement(d.a, {
                    type: f.f,
                    name: "email",
                    initialValue: ""
                })), r.a.createElement(l.o.Item, {
                    label: t("audit.listHeader.svctype")
                }, r.a.createElement(d.a, {
                    type: f.e,
                    name: "serviceType",
                    initialValue: "",
                    options: [{
                        id: "",
                        label: i.a.t("audit.label.all")
                    }, {
                        id: "WEB",
                        label: i.a.t("audit.log.drive.serviceType.WEB")
                    }, {
                        id: "SMTP",
                        label: "SMTP"
                    }, {
                        id: "OPENAPI",
                        label: i.a.t("audit.log.drive.serviceType.OpenAPI")
                    }, {
                        id: "SYSTEM",
                        label: i.a.t("audit.log.calendar.serviceType.system")
                    }]
                })))), v && r.a.createElement(l.s.Head, {
                    style: {
                        paddingRight: "2px"
                    }
                }, r.a.createElement(l.s.Row, null, r.a.createElement(l.s.Cell, null, t("audit.label.title")), r.a.createElement(l.s.Cell, {
                    size: "xlarge"
                }, t("audit.listHeader.sender")), r.a.createElement(l.s.Cell, {
                    size: "xlarge"
                }, t("audit.listHeader.receiver")), r.a.createElement(l.s.Cell, {
                    size: "large"
                }, t("audit.listHeader.date")), r.a.createElement(l.s.Cell, {
                    size: "large"
                }, t("audit.log.mail.detail.result")), r.a.createElement(l.s.Cell, {
                    size: "small"
                }, t("audit.listHeader.file")), r.a.createElement(l.s.Cell, {
                    size: "small"
                }, t("audit.listHeader.svctype")))), E && r.a.createElement(p.d, null), I && r.a.createElement(p.c, null), v && v.logItems.length > 0 && r.a.createElement(l.s.Body, {
                    ref: A
                }, v.logItems.map((function(a) {
                    var i;
                    return r.a.createElement(l.s.Row, {
                        key: a.id
                    }, r.a.createElement(l.s.Cell, null, r.a.createElement(l.b, {
                        className: "ellipsis bold ellipsis_fix",
                        onClick: function() {
                            var t;
                            t = a.id, R(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, u.b.checkSessionId();
                                        case 2:
                                            n.push("#detail/".concat(t), O(t));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, a.subject)), r.a.createElement(l.s.Cell, {
                        size: "xlarge",
                        cellTitle: t("audit.listHeader.sender")
                    }, r.a.createElement(p.e, {
                        name: a.fromName,
                        email: a.fromEmail,
                        newLine: !0
                    })), r.a.createElement(l.s.Cell, {
                        size: "xlarge",
                        cellTitle: t("audit.listHeader.receiver")
                    }, a.isBigsize && r.a.createElement("span", null, t("audit.log.mail.list.500over")), 0 === a.receiverCount && null, 1 === a.receiverCount && r.a.createElement(p.e, {
                        name: a.receiverName,
                        email: a.receiverEmail,
                        newLine: !0
                    }), a.receiverCount > 1 && r.a.createElement("span", null, t("audit.lbl.count", {
                        n: a.receiverCount
                    }))), r.a.createElement(l.s.Cell, {
                        size: "large",
                        cellTitle: t("audit.listHeader.date")
                    }, r.a.createElement("span", null, r.a.createElement(p.a, {
                        date: a.date
                    }))), r.a.createElement(l.s.Cell, {
                        size: "large",
                        cellTitle: t("audit.log.mail.detail.result")
                    }, a.isBigsize ? t("audit.log.mail.list.detailconfirm") : Object.entries(a.result).map((function(e) {
                        var n = C(e, 2),
                            a = n[0],
                            l = n[1];
                        return S(a) ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                            key: a,
                            className: "color_red"
                        }, "".concat(a, ": ").concat(l).concat(t("audit.mon.lbl.total"))), r.a.createElement("br", null)) : r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                            key: a
                        }, "".concat(a, ": ").concat(l).concat(t("audit.mon.lbl.total"))), r.a.createElement("br", null))
                    }))), r.a.createElement(l.s.Cell, {
                        size: "small",
                        pcOnly: !0
                    }, r.a.createElement("span", null, null !== (i = a.allAttachCounts) && void 0 !== i ? i : a.fileCnt)), r.a.createElement(l.s.Cell, {
                        size: "small",
                        pcOnly: !0
                    }, r.a.createElement("span", null, a.serviceType)))
                })))), r.a.createElement(b.a, null))), r.a.createElement(m.e, {
                    hash: "#detail/:id"
                }, r.a.createElement(_, null)))
            }

            function M() {
                return r.a.createElement(s.b, null, r.a.createElement(b.b, {
                    serviceCode: "sent-mail",
                    logToItem: k
                }, r.a.createElement(U, null)))
            }
        }
    }
]);
//# sourceMappingURL=1212.f22d3fbd72a524c9c3b5.js.map