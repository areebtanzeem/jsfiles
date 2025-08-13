(window.webpackJsonp = window.webpackJsonp || []).push([
    [1202], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return h
            })), n.d(t, "e", (function() {
                return j
            })), n.d(t, "d", (function() {
                return w.a
            })), n.d(t, "b", (function() {
                return S.a
            }));
            var a = n(0),
                r = n.n(a),
                c = n(214),
                o = n(21),
                l = n.n(o),
                i = n(45),
                u = n(139),
                s = n(1692),
                m = n(1699),
                f = n(142);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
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
                        o = e.direction,
                        b = e.message,
                        p = e.children,
                        y = Object(u.a)().t,
                        v = Object(m.c)(),
                        h = d(Object(a.useState)(!1), 2),
                        E = h[0],
                        g = h[1],
                        O = Object(a.useRef)(null),
                        N = Object(a.useRef)(!1),
                        _ = function() {
                            N.current = !1, setTimeout((function() {
                                N.current || g(!1)
                            }), 100)
                        },
                        j = i.isMobile ? {
                            onClick: function() {
                                g((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                N.current = !0, g(!0)
                            },
                            onMouseLeave: _
                        };
                    return Object(f.e)(O, _), n ? r.a.createElement("div", Object.assign({
                        ref: O,
                        className: l()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, j), p, E && r.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(o)
                    }, "freeplan" === t ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), r.a.createElement(c.b, {
                        onClick: v
                    }, y("tooltip.fr02"))) : b && r.a.createElement("p", {
                        className: "msg"
                    }, b))) : r.a.createElement(r.a.Fragment, null, p)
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
                        c = e.desc,
                        o = e.close,
                        l = e.Tag,
                        i = void 0 === l ? v : l,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        f = e.shouldShow,
                        d = void 0 !== f && f,
                        b = e.iconClassName,
                        p = void 0 === b ? "ico_help" : b,
                        h = e.iconDesc,
                        E = void 0 === h ? "help" : h,
                        g = e.style,
                        O = void 0 === g ? {} : g,
                        N = y(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        _ = Object(u.a)().t,
                        j = a.Fragment === i ? {} : {
                            className: m
                        },
                        w = Object(a.useRef)(null),
                        S = Object(a.useRef)(null),
                        C = Object(a.useCallback)((function(e) {
                            w.current && w.current.contains(e.target) || S.current && S.current.contains(e.target) || o()
                        }), []);
                    return Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", C),
                            function() {
                                document.body.removeEventListener("click", C)
                            }
                    }), []), r.a.createElement(i, Object.assign({}, j), r.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, N, {
                        ref: w
                    }), E), t, d && r.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: S
                    }, r.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, c), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: N.onClose
                    }, r.a.createElement("i", {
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

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function j() {
                var e = N(Object(a.useState)(!1), 2),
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
            var w = n(1701),
                S = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var a = n(0),
                r = n.n(a),
                c = n(21),
                o = n.n(c),
                l = n(12),
                i = n.n(l),
                u = n(139),
                s = n(142),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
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

            function b(e) {
                var t = e.children,
                    n = e.direction,
                    c = e.useCloseButton,
                    l = void 0 !== c && c,
                    i = e.className,
                    d = void 0 === i ? "" : i,
                    b = e.isDisabled,
                    p = void 0 !== b && b,
                    y = e.initialOpened,
                    v = void 0 !== y && y,
                    h = e.onToggle,
                    E = void 0 === h ? function() {} : h,
                    g = Object(u.a)().t,
                    O = f(Object(a.useState)(v), 2),
                    N = O[0],
                    _ = O[1],
                    j = Object(a.useRef)(),
                    w = Object(s.d)((function(e) {
                        var t = e.target;
                        j.current.contains(t) || _(!1)
                    }));
                return Object(a.useEffect)((function() {
                    E(N)
                }), [N]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: N
                    }, d),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !p && _((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: j
                }, r.a.createElement("i", {
                    className: "blind"
                }, g("common.help"))), N && r.a.createElement("div", {
                    className: o()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: w,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, l && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return _(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, g("common.closetooltip.label.btn")))))
            }
            b.propTypes = {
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
                return b
            }));
            var a = n(0),
                r = n(7),
                c = n.n(r);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var a = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(r) {
                    var c = o(r, 2),
                        l = c[0],
                        s = c[1];
                    n(e[l], s) || (a = null != a ? a : {}, "object" === i(e[l]) && "object" === i(s) ? a[l] = u(e[l], t[l], n) : a[l] = s)
                })), a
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
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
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
            var d = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.a.isEqual,
                    n = Object(a.useState)(e),
                    r = m(n, 2),
                    o = r[0],
                    l = r[1],
                    i = Object(a.useState)(d),
                    f = m(i, 2),
                    b = f[0],
                    p = f[1];
                Object(a.useEffect)((function() {
                    if (null != e) {
                        if (null != o) return "object" !== s(e) || "object" !== s(o) ? e === o ? void p(d) : void p({
                            added: e,
                            removed: o
                        }) : void p({
                            added: u(o, e, t),
                            removed: u(e, o, t)
                        });
                        l(e)
                    }
                }), [e]);
                var y = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), p(d)
                };
                return [b, y, o]
            }
        },
        1716: function(e, t, n) {
            "use strict";
            var a = n(1708),
                r = n(4),
                c = {
                    board: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    message: {
                        type: a.d.SOME_FREE
                    },
                    "message-folder": {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.DRIVE]
                    },
                    calendar: {
                        type: a.d.SOME_FREE
                    },
                    contact: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: a.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: a.d.ALL_FREE
                    },
                    drive: {
                        type: a.d.ALL_FREE
                    },
                    form: {
                        type: a.d.SOME_FREE
                    },
                    bot: {
                        type: a.d.SOME_FREE
                    },
                    template: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "video-conference": {
                        type: a.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(a.e)({
                    freePlanInfo: c
                })
            }
        },
        1739: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return m
            }));
            var a = n(0),
                r = n.n(a),
                c = n(12),
                o = n.n(c),
                l = n(1761),
                i = n(37),
                u = ["value"];

            function s() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                return e.find((function(e) {
                    return e.value === t
                })) || {}
            }

            function m(e) {
                var t = e.id,
                    n = e.name,
                    a = e.onChange,
                    c = e.selectOptions,
                    o = s(c, e.selectedValue),
                    m = Object(l.a)(o);
                return r.a.createElement("div", {
                    className: "lw_selectbox",
                    title: m
                }, r.a.createElement("label", {
                    htmlFor: t,
                    className: "lw_selectbox_label"
                }, m), r.a.createElement("select", {
                    id: t,
                    name: n || t,
                    className: "lw_selectbox_source",
                    value: o.value,
                    onClick: Object(i.b)(),
                    onChange: a
                }, c.filter((function(e) {
                    return !e.disabled
                })).map((function(e) {
                    var t = e.value,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, a, r = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var a in e)
                                    if ({}.hasOwnProperty.call(e, a)) {
                                        if (-1 !== t.indexOf(a)) continue;
                                        n[a] = e[a]
                                    } return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var c = Object.getOwnPropertySymbols(e);
                                for (a = 0; a < c.length; a++) n = c[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                            }
                            return r
                        }(e, u);
                    return r.a.createElement("option", {
                        key: t,
                        value: t
                    }, Object(l.a)(n))
                }))))
            }
            m.propTypes = {
                id: o.a.string.isRequired,
                name: o.a.string,
                selectOptions: o.a.arrayOf(o.a.shape({
                    value: o.a.any,
                    label: o.a.node,
                    createLabel: o.a.func,
                    labelKey: o.a.string,
                    labelInterpolation: o.a.object
                })),
                onChange: o.a.func,
                selectedValue: o.a.any
            }, m.defaultProp = {
                selectOptions: []
            }
        },
        2049: function(e, t, n) {
            "use strict";
            var a = n(139),
                r = n(15),
                c = n(1711),
                o = n(2016);

            function l(e) {
                return function(e) {
                    if (Array.isArray(e)) return i(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            t.a = function() {
                var e = Object(a.a)().t,
                    t = Object(o.a)().isVisible,
                    n = Object(r.e)().data,
                    i = n.optionProducts,
                    u = n.productTypeCodes;
                return [{
                    label: e("contact.general.tabtit"),
                    link: "/service/contact/general"
                }].concat(l(t("shared-contact") ? [{
                    label: e("contact.customer.tabtit"),
                    link: "/service/contact/shared"
                }] : []), l(Object(c.d)("/service/contact/cxtalk")({
                    optionProducts: i,
                    productTypeCodes: u
                }) ? [{
                    label: e("cstalk_contact_admin"),
                    link: "/service/contact/cxtalk"
                }] : []))
            }
        },
        2151: function(e, t, n) {
            "use strict";
            var a = n(1739);
            n.d(t, "a", (function() {
                return a.a
            }))
        },
        2576: function(e, t, n) {
            "use strict";
            n.r(t);
            var a = n(0),
                r = n.n(a),
                c = n(214),
                o = n(45),
                l = n(139),
                i = n(44),
                u = n(1693),
                s = n(1706),
                m = n(2049),
                f = n(146),
                d = n(141),
                b = n(145),
                p = n(1697),
                y = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                };

            function v(e, t) {
                return y(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                    return regeneratorRuntime.wrap((function(n) {
                        for (;;) switch (n.prev = n.next) {
                            case 0:
                                if (!t) {
                                    n.next = 8;
                                    break
                                }
                                return n.next = 3, Object(i.a)((function(t, n) {
                                    return {
                                        title: Object(b.b)("contact.customer.cleanup.alert.delete.title", {
                                            N: e.length
                                        }),
                                        description: Object(b.b)("contact.customer.cleanup.alert.delete.desc"),
                                        checks: Object(b.b)("contact.customer.cleanup.alert.delete.check1"),
                                        onConfirm: t,
                                        onCancel: n
                                    }
                                }));
                            case 3:
                                return n.next = 5, d.f.deleteSharedContacts(e, !0);
                            case 5:
                                Object(p.a)(Object(b.b)("contact.customer.cleanup.toast.delete")), n.next = 13;
                                break;
                            case 8:
                                return n.next = 10, Object(i.a)((function(e, t) {
                                    return {
                                        title: Object(b.b)("contact.alert.delete.tit"),
                                        description: r.a.createElement(r.a.Fragment, null, Object(b.b)("contact.alert.delete.desc1"), r.a.createElement("br", null), "(", Object(b.b)("contact.customer.alert.deletecontact"), ")", r.a.createElement("br", null), Object(b.b)("contact.alert.delete.desc.external")),
                                        onConfirm: e,
                                        onCancel: t
                                    }
                                }));
                            case 10:
                                return n.next = 12, d.f.deleteSharedContacts(e);
                            case 12:
                                Object(p.a)(Object(b.b)("contact.toast.deleted"));
                            case 13:
                            case "end":
                                return n.stop()
                        }
                    }), n)
                })))
            }
            var h = n(1716);

            function E(e) {
                return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g(e, t, n) {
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

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var _, j = function() {
                    var e = Object(h.a)().isFreePlan;
                    return {
                        masterChangeable: !e("contact"),
                        isMasterChangeableQuery: function(t) {
                            var n = t.filter,
                                a = t.search;
                            return !e("contact") && (a ? !!a.MASTER : !!n && ["HAS_NO_MEMBER", "HAS_NO_MASTER"].includes(n))
                        }
                    }
                },
                w = n(215),
                S = n(1694),
                C = n(1719),
                A = n(10),
                x = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                };

            function k(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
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
            }! function(e) {
                e.LINE_WORKS = "worksat", e.LINE = "line"
            }(_ || (_ = {}));
            var T = function(e) {
                    var t = e.contacts,
                        n = e.onClose,
                        o = Object(l.a)().t,
                        u = t.some((function(e) {
                            return e.worksAtType === _.LINE_WORKS
                        })),
                        s = k(Object(a.useState)(), 2),
                        m = s[0],
                        f = s[1],
                        b = k(Object(a.useState)(u), 2),
                        y = b[0],
                        v = b[1],
                        h = Object(a.useRef)(null),
                        E = Object(a.useMemo)((function() {
                            var e = t.find((function(e) {
                                var t;
                                return !!(null === (t = e.master) || void 0 === t ? void 0 : t.name)
                            }));
                            return e ? e.master : null
                        }), [t]);
                    return r.a.createElement(S.a, null, r.a.createElement(w.a, {
                        className: "ly_common chage_master ly_page"
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, o("contact.customer.cngmaster.title"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return n(!1)
                        }
                    }, o("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: !m,
                        onClick: function() {
                            m && (m.id !== (null == E ? void 0 : E.targetId) ? function(e) {
                                return x(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, Object(i.a)((function(e, t) {
                                                    return {
                                                        title: A.a.t("contact.customer.cngmaster.alert.confirm"),
                                                        description: A.a.t("contact.customer.cngmaster.desc3"),
                                                        onConfirm: e,
                                                        onCancel: t
                                                    }
                                                }));
                                            case 2:
                                                return t.prev = 2, t.next = 5, d.f.setSharedContactMaster(e);
                                            case 5:
                                                Object(p.a)(A.a.t("contact.customer.cngmaster.complete")), t.next = 11;
                                                break;
                                            case 8:
                                                t.prev = 8, t.t0 = t.catch(2), Object(i.c)(Object.assign({
                                                    type: "alert",
                                                    onConfirm: i.c.close
                                                }, (n = t.t0, a = void 0, c = void 0, o = void 0, l = void 0, u = void 0, o = null !== (c = null === (a = n.response) || void 0 === a ? void 0 : a.data) && void 0 !== c ? c : {}, l = o.code, u = o.message, "INVALID" === l && "addAsBuddy" === u ? {
                                                    title: A.a.t("contact_changemaster_error6")
                                                } : "NOT_ALLOWED" === l && "contactIds" === u ? {
                                                    title: A.a.t("contact.customer.alert.servererror"),
                                                    description: A.a.t("contact.customer.search_alert")
                                                } : "NOT_FOUND" === l ? "contactIds" === u ? {
                                                    title: A.a.t("cts_rst_error_noti01")
                                                } : {
                                                    title: A.a.t("contact.alert.nomember")
                                                } : "EXCEEDED" === l ? {
                                                    title: A.a.t("contact.alert.exceeded_master.tit"),
                                                    description: A.a.t("contact.alert.exceeded_members.desc", {
                                                        N: "50,000"
                                                    })
                                                } : {
                                                    title: A.a.t("common.exception.tit"),
                                                    description: r.a.createElement(r.a.Fragment, null, A.a.t("common.exception.desc"), r.a.createElement("br", null), "code: ".concat(l, ", message: ").concat(u))
                                                })));
                                            case 11:
                                            case "end":
                                                return t.stop()
                                        }
                                        var n, a, c, o, l, u
                                    }), t, null, [
                                        [2, 8]
                                    ])
                                })))
                            }({
                                contactIds: t.map((function(e) {
                                    return e.contactId
                                })),
                                masterUserId: m.id,
                                addAsBuddy: y
                            }).finally((function() {
                                return n(!0)
                            })) : Object(i.c)({
                                type: "alert",
                                title: o("contact.customer.alert.delegation"),
                                onConfirm: i.c.close
                            }))
                        }
                    }, o("common.save"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "description"
                    }, o("contact.customer.cngmaster.desc")), E && r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("label", {
                        htmlFor: "current_master",
                        className: "master_label"
                    }, o("contact.customer.currentmaster")), r.a.createElement("input", {
                        id: "current_master",
                        type: "text",
                        value: "".concat(E.name, "(").concat(E.email, ")"),
                        className: "lw_input",
                        disabled: !0
                    })), r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("label", {
                        htmlFor: "new_master",
                        className: "master_label"
                    }, o("contact.customer.newmaster")), m ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                        className: "lw_input"
                    }, m.name, !!m.email && "(".concat(m.email, ")")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            return f(void 0)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, o("org.blind.cancelsearch.btn")))) : r.a.createElement(C.f, {
                        inputRef: h,
                        id: "new_master",
                        name: "keyword",
                        onChange: function(e) {
                            var t = e.target.value,
                                n = h.current;
                            "string" != typeof t && (n && n.blur(), f(t || void 0))
                        },
                        placeholder: o("org.advanced.mailinglist.designate.search.plhd"),
                        getValueFromItem: function(e) {
                            return e
                        },
                        usePhoto: !0
                    })), r.a.createElement("p", {
                        className: "note"
                    }, "*", o("contact.customer.cngmaster.desc2")), u && r.a.createElement(c.e, {
                        label: o("contact.customer.contact.masterchange_option"),
                        checked: y,
                        onChange: function(e) {
                            var t = e.currentTarget.checked;
                            v(t)
                        }
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return n(!1)
                        }
                    }, o("common.close"))))
                },
                R = function() {
                    var e = Object(l.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th check"
                    }, r.a.createElement(s.c, {
                        hiddenLabel: e("common.selectall.lbl")
                    })), r.a.createElement("div", {
                        className: "lw_th profile"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, e("profile.picture"))), r.a.createElement("div", {
                        className: "lw_th user_name"
                    }, e("contact.customer.contact.name")), r.a.createElement("div", {
                        className: "lw_th company"
                    }, e("contact.customer.company")), r.a.createElement("div", {
                        className: "lw_th master"
                    }, e("contact.customer.contact.master")), r.a.createElement("div", {
                        className: "lw_th member"
                    }, e("contact.customer.share"))))
                },
                M = n(15),
                P = n(21),
                L = n.n(P),
                U = n(28);

            function D(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? F(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function B(e) {
                var t = Object(l.a)().t,
                    n = D(Object(a.useState)(""), 2),
                    r = n[0],
                    c = n[1];
                return Object(a.useEffect)((function() {
                    e.isCounselContact ? c(t("cs_list_agent")) : e.opening ? c(t("contact.customer.opn.all")) : e.hasNoMember ? c(t("contact.customer.nopublic")) : c(t("contact.customer.opn.mmbr"))
                }), [e, t]), r
            }
            var H = n(1949),
                G = n(1702),
                $ = n(216),
                W = n(1698);

            function V(e) {
                return function(e) {
                    if (Array.isArray(e)) return K(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return K(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var q = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, c) {
                    function o(e) {
                        try {
                            i(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            i(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(o, l)
                    }
                    i((a = a.apply(e, t || [])).next())
                }))
            };

            function z(e) {
                var t, n, a = null !== (n = null === (t = e.response) || void 0 === t ? void 0 : t.data) && void 0 !== n ? n : {},
                    r = a.code,
                    c = a.message;
                if ("INVALID" === r) {
                    if ("members" === c) return {
                        title: A.a.t("contact.alert.cannotsave.tit"),
                        description: A.a.t("contact.alert.cannotsave.desc")
                    };
                    if ("addAsBuddy" === c) return {
                        title: A.a.t("contact_changemaster_error6")
                    }
                }
                return "NOT_FOUND" === r ? ["contactId", "contactIds"].includes(null != c ? c : "") ? {
                    title: A.a.t("cts_rst_error_noti01")
                } : "masterUserId" === c ? {
                    title: A.a.t("contact.alert.nomember")
                } : {
                    title: A.a.t("contact.alert.noteam")
                } : "EXCEEDED" === r ? {
                    title: A.a.t("contact.alert.max")
                } : "INSUFFICIENT" === r ? {
                    title: A.a.t("contact.alert.min")
                } : {
                    title: A.a.t("org.alert.error.unknown.tit"),
                    description: "code: ".concat(r, ", message: ").concat(c)
                }
            }

            function Q(e, t) {
                var n, a = t.master,
                    c = t.members,
                    o = t.opening,
                    l = t.addAsBuddy,
                    u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                return q(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    var s, m, f, b;
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                if (a) {
                                    t.next = 4;
                                    break
                                }
                                return t.next = 3, Object(i.c)((function(e, t) {
                                    return {
                                        title: A.a.t("contact.customer.alert.min"),
                                        onConfirm: t
                                    }
                                }));
                            case 3:
                                return t.abrupt("return");
                            case 4:
                                if (!(null == e ? void 0 : e.master) || e.master.targetId === (null == a ? void 0 : a.targetId)) {
                                    t.next = 7;
                                    break
                                }
                                return t.next = 7, Object(i.a)((function(e, t) {
                                    return {
                                        title: A.a.t("contact.customer.cngmaster.alert.confirm"),
                                        description: A.a.t("contact.customer.cngmaster.desc3"),
                                        onConfirm: e,
                                        onCancel: t
                                    }
                                }));
                            case 7:
                                if (e.opening === o || !o) {
                                    t.next = 10;
                                    break
                                }
                                return t.next = 10, Object(i.a)((function(e, t) {
                                    return {
                                        title: A.a.t("contact.alert.changetoall.tit"),
                                        onConfirm: e,
                                        onCancel: t
                                    }
                                }));
                            case 10:
                                if (!o) {
                                    t.next = 21;
                                    break
                                }
                                if (t.t0 = !e.opening, !t.t0) {
                                    t.next = 16;
                                    break
                                }
                                return t.next = 15, d.f.checkDomainPublicSharedContactExceed();
                            case 15:
                                t.t0 = t.sent;
                            case 16:
                                if (!t.t0) {
                                    t.next = 19;
                                    break
                                }
                                return t.next = 19, Object(i.a)((function(e, t) {
                                    return {
                                        title: A.a.t("contact.alert.exceeded_domain.tit"),
                                        description: A.a.t("contact.alert.exceeded_domain.desc", {
                                            N: "50,000"
                                        }),
                                        onConfirm: t
                                    }
                                }));
                            case 19:
                                t.next = 31;
                                break;
                            case 21:
                                if (s = [a].concat(V(c)), e.opening || (m = [e.master].concat(V(u)), s = s.filter((function(e) {
                                        return m.every((function(t) {
                                            return (null == t ? void 0 : t.targetId) !== e.targetId
                                        }))
                                    }))), !(s.length > 0)) {
                                    t.next = 31;
                                    break
                                }
                                return t.next = 26, d.f.getExceedMembersForSharedContact(s);
                            case 26:
                                if (!((f = t.sent).length > 0)) {
                                    t.next = 31;
                                    break
                                }
                                return b = null === (n = [a].concat(V(c)).find((function(e) {
                                    return f.includes(e.targetId)
                                }))) || void 0 === n ? void 0 : n.name, t.next = 31, Object(i.a)((function(e, t) {
                                    return {
                                        title: A.a.t("contact.alert.exceeded_member.tit"),
                                        description: r.a.createElement(r.a.Fragment, null, f.length > 1 ? A.a.t("contact.alert.multiple_members", {
                                            name: b,
                                            N: f.length
                                        }) : b, "(", A.a.t("contact.alert.exceeded_members.desc", {
                                            N: "50,000"
                                        }), ")"),
                                        onConfirm: t
                                    }
                                }));
                            case 31:
                                return t.prev = 31, t.next = 34, d.f.setSharedContacts({
                                    contactId: e.contactId,
                                    masterUserId: null == a ? void 0 : a.targetId,
                                    members: o ? [] : (c.length ? c : [a]).map((function(e) {
                                        return {
                                            targetId: e.targetId,
                                            targetType: e.targetType
                                        }
                                    })),
                                    opening: o,
                                    addAsBuddy: l
                                });
                            case 34:
                                Object(p.a)(o ? A.a.t("common.toast.saved") : A.a.t("contact.customer.modifycontact_done")), t.next = 40;
                                break;
                            case 37:
                                t.prev = 37, t.t1 = t.catch(31), Object(i.c)(Object.assign({
                                    type: "alert",
                                    onConfirm: i.c.close
                                }, z(t.t1)));
                            case 40:
                            case "end":
                                return t.stop()
                        }
                    }), t, null, [
                        [31, 37]
                    ])
                })))
            }

            function X(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var J = function(e) {
                    var t = e.contact,
                        n = X(Object(a.useState)(), 2),
                        c = n[0],
                        o = n[1],
                        l = Object(a.useMemo)((function() {
                            return "group" === t.targetType || "orgunit" === t.targetType ? U.c : U.d
                        }), [t]);
                    return Object(a.useEffect)((function() {
                        o(t.photoExistence && t.photoUrl || l)
                    }), [t]), r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thmb_area"
                    }, r.a.createElement("img", {
                        src: c,
                        loading: "lazy",
                        alt: t.name,
                        onError: function() {
                            l !== c && o(l)
                        }
                    })))
                },
                Z = function(e) {
                    var t = e.contact,
                        n = e.onClickEdit,
                        a = e.onClickDelete,
                        c = e.onClickClose,
                        o = e.isInTrash,
                        i = Object(l.a)().t,
                        u = B(t),
                        s = t.master;
                    return r.a.createElement(S.a, null, r.a.createElement(w.a, {
                        className: "ly_common ly_page ly_member_detail"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, i("contact.customer.contact.info")), r.a.createElement("div", {
                        className: "btn_box full"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_alert aside_btn",
                        onClick: a
                    }, i(o ? "contact.customer.cleanup.type.delete_permanently" : "common.delete")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: c
                    }, i("audit.btn.close")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: n,
                        disabled: o
                    }, i("mmbr.dash.security.btn.modify"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "member main"
                    }, r.a.createElement(J, {
                        contact: t
                    }), r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("h4", {
                        className: "name"
                    }, t.name)))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, i("contact.customer.contact.name")), r.a.createElement("p", null, t.name)), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, i("audit.listHeader.email")), r.a.createElement("p", null, t.email || i("common.none"))), s && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, i("contact.customer.contact.master")), s.deleted ? r.a.createElement("p", {
                        className: "retire"
                    }, s.name, " (", i("archive.register.retire"), ")") : r.a.createElement("p", null, s.name, !!s.email && " (".concat(s.email, ")"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, i("contact.customer.contact.privacyset")), r.a.createElement("p", null, u))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: c
                    }, i("common.close"))))
                },
                ee = n(1708),
                te = n(1703);

            function ne(e) {
                var t = e.title,
                    n = e.maxCount,
                    c = void 0 === n ? 1 : n,
                    o = e.memberOnly,
                    i = void 0 === o || o,
                    u = e.onSelect,
                    s = Object(l.a)().t,
                    m = Object(te.g)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: m.close
                        }, s("common.cancel")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                u(e.selectedItems), m.close()
                            }
                        }, s("common.confirm")))
                    }), {
                        title: t || void 0,
                        max: c,
                        withOrgUnit: !i,
                        withGroup: !i
                    });
                return Object(a.useCallback)((function() {
                    m.open()
                }), [m])
            }
            var ae, re = function(e) {
                var t = e.member,
                    n = e.isMaster,
                    c = void 0 !== n && n,
                    o = e.disabled,
                    i = void 0 !== o && o,
                    u = e.onClickDelete,
                    s = Object(l.a)().t,
                    m = Object(a.useMemo)((function() {
                        return t.levelName && t.positionName ? "".concat(t.positionName, "/").concat(t.levelName) : t.levelName || t.positionName || ""
                    }), [t]);
                return r.a.createElement("li", {
                    className: L()("has_thmb", {
                        disabled: t.deleted || i
                    })
                }, r.a.createElement(J, {
                    contact: t
                }), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name",
                    title: t.name
                }, t.name), t.i18nName && r.a.createElement("span", {
                    lang: "en",
                    className: "lang",
                    title: t.i18nName
                }, t.i18nName), t.nickName && r.a.createElement("span", {
                    className: "nick",
                    title: t.nickName
                }, "[", t.nickName, "]"), c && r.a.createElement("span", {
                    className: "master"
                }, r.a.createElement("i", {
                    className: "blind"
                }, s("contact.customer.contact.master")))), r.a.createElement("div", {
                    className: "txt"
                }, m && r.a.createElement("span", {
                    className: "position",
                    title: m
                }, t.executive ? r.a.createElement("em", null, m) : m), t.orgUnitName && r.a.createElement("span", {
                    className: "team",
                    title: t.orgUnitName
                }, t.orgUnitName), t.organizationName && r.a.createElement("span", {
                    className: "corp",
                    title: t.organizationName
                }, t.organizationName), t.email && r.a.createElement("span", {
                    className: "email",
                    title: t.email
                }, t.email))), u && r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function(e) {
                        return u(e, t)
                    },
                    disabled: i
                }, r.a.createElement("i", null, s("bot.common.cancelselect.btn"))))
            };

            function ce(e) {
                return function(e) {
                    if (Array.isArray(e)) return ie(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || le(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || le(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function le(e, t) {
                if (e) {
                    if ("string" == typeof e) return ie(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ie(e, t) : void 0
                }
            }

            function ie(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }! function(e) {
                e.User = "DOMAIN_USER", e.Group = "DOMAIN_GROUPS", e.OrgUnit = "DOMAIN_ORGUNIT"
            }(ae || (ae = {}));
            var ue = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, c) {
                    function o(e) {
                        try {
                            i(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            i(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(o, l)
                    }
                    i((a = a.apply(e, t || [])).next())
                }))
            };

            function se(e) {
                var t;
                switch (e.kind) {
                    case ae.Group:
                        t = "group";
                        break;
                    case ae.OrgUnit:
                        t = "orgunit";
                        break;
                    default:
                        t = "contact"
                }
                return Object.assign(Object.assign({}, e), {
                    targetId: e.id,
                    targetType: t,
                    photoExistence: !!e.photoUrl,
                    photoUrl: e.photoUrl || ""
                })
            }
            var me = {
                    kinds: ["DOMAIN_ORGUNIT", "DOMAIN_GROUPS", "DOMAIN_USER"],
                    excludeStatues: ["RESIGN", "AWAITING"]
                },
                fe = function(e) {
                    var t = e.opening,
                        n = e.setOpening,
                        c = e.master,
                        o = e.members,
                        u = e.setMembers,
                        s = Object(l.a)().t,
                        m = Object(a.useMemo)((function() {
                            var e = c && o.some((function(e) {
                                return e.targetId === c.targetId
                            }));
                            return o.length + (c && !e ? 1 : 0)
                        }), [c, o]),
                        f = Object(a.useCallback)((function(e) {
                            return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (e.length) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            if (n = o.reduce((function(e, t) {
                                                    return e.add(t.targetId), e
                                                }), new Set), a = e.reduce((function(e, t) {
                                                    return n.has(t.id) || (null == c ? void 0 : c.targetId) === t.id || e.push(se(t)), e
                                                }), []), !(500 < m + a.length)) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 7, Object(i.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: s("contact.alert.max"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 7:
                                            if (a.length) {
                                                t.next = 10;
                                                break
                                            }
                                            return t.next = 10, Object(i.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: s("grp.mailinglist.duplicate.mmbr"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 10:
                                            u(a.concat(o));
                                        case 11:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }), [null == c ? void 0 : c.targetId, m, o, u, s]),
                        d = ne({
                            maxCount: Math.max(1, 500 - m),
                            memberOnly: !1,
                            onSelect: f
                        }),
                        b = oe(Object(a.useState)(0), 2),
                        p = b[0],
                        y = b[1],
                        v = Object(a.useCallback)((function(e) {
                            return e
                        }), []),
                        h = Object(a.useCallback)((function(e) {
                            var t = e.target.value;
                            "string" != typeof t && (f([t]), window.setTimeout((function() {
                                y((function(e) {
                                    return e + 1
                                }))
                            }), 100))
                        }), [f]),
                        E = Object(a.useCallback)((function(e, t) {
                            var n = o.indexOf(t);
                            u([].concat(ce(o.slice(0, n)), ce(o.slice(n + 1))))
                        }), [o, u]);
                    return r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement("em", {
                        className: "emp"
                    }, s("org.noti.requireditem.lbl")), s("contact.customer.privacyset")), r.a.createElement("div", {
                        className: "box range"
                    }, r.a.createElement("div", {
                        className: "public_option"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "public_option",
                        id: "public_option1",
                        checked: t,
                        onChange: function() {
                            return n(!0)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "public_option1"
                    }, s("contact.customer.opn.all"))), r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "public_option",
                        id: "public_option2",
                        checked: !t,
                        onChange: function() {
                            return n(!1)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "public_option2"
                    }, s("contact.customer.opn.mmbr")))), t ? r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, s("contact.change.desc3"))) : r.a.createElement(r.a.Fragment, null, r.a.createElement(C.e, {
                        id: "contactNewMember",
                        name: "keyword",
                        onChange: h,
                        placeholder: s("contact.change.search"),
                        getValueFromItem: v,
                        removeLabelFlag: p,
                        params: me,
                        usePhoto: !0
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_contact",
                        onClick: d
                    }, s("lnb.service.contact"))), r.a.createElement("ul", {
                        className: "member_list results"
                    }, c && r.a.createElement(re, {
                        member: c,
                        isMaster: !0
                    }), c || m ? o.reduce((function(e, t) {
                        return (null == c ? void 0 : c.targetId) !== t.targetId && e.push(r.a.createElement(re, {
                            key: t.targetId,
                            member: t,
                            onClickDelete: E
                        })), e
                    }), []) : r.a.createElement("li", {
                        className: "empty"
                    }, r.a.createElement("p", null, s("contact.change.nommbr")))), r.a.createElement("p", {
                        className: "caption ft"
                    }, r.a.createElement("span", {
                        className: "txt",
                        dangerouslySetInnerHTML: {
                            __html: s("archive.receivers.result_desc", {
                                n: "<strong>".concat(m, "</strong>")
                            })
                        }
                    })), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, s("contact.change.desc1")), r.a.createElement("li", null, s("contact.change.desc2"))))))
                };

            function de(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return be(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? be(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function be(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var pe = function(e) {
                var t = e.isLineWorksContact,
                    n = e.member,
                    o = e.addAsBuddy,
                    i = e.setMember,
                    u = e.setAddAsBuddy,
                    s = Object(l.a)().t,
                    m = j().masterChangeable,
                    f = de(Object(a.useState)(0), 2),
                    d = f[0],
                    b = f[1],
                    p = ne({
                        title: s("contact.customer.cngmaster.header"),
                        maxCount: 1,
                        onSelect: function(e) {
                            e.length && i(se(e[0]))
                        }
                    });
                return r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, s("org.noti.requireditem.lbl")), s("contact.customer.contact.master"), " ", !m && r.a.createElement(ee.a, null)), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement(C.f, {
                    id: "contactNewMaster",
                    name: "keyword",
                    onChange: function(e) {
                        var t = e.target.value;
                        "string" != typeof t && (i(se(t)), window.setTimeout((function() {
                            b((function(e) {
                                return e + 1
                            }))
                        }), 100))
                    },
                    placeholder: s("org.advanced.mailinglist.designate.search.plhd"),
                    getValueFromItem: function(e) {
                        return e
                    },
                    removeLabelFlag: d,
                    usePhoto: !0,
                    params: {
                        excludeStatues: ["RESIGN", "AWAITING"]
                    },
                    disabled: !m
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: p,
                    disabled: !m
                }, s("lnb.service.contact"))), n && r.a.createElement("ul", {
                    className: "member_list results"
                }, r.a.createElement(re, {
                    member: n,
                    onClickDelete: function() {
                        i(void 0)
                    },
                    disabled: !m
                })), r.a.createElement("p", {
                    className: "caption ft"
                }, r.a.createElement("em", {
                    className: "msg_alert"
                }, "* ", s("contact.customer.alert.onlyonemaster"))), t && r.a.createElement(c.e, {
                    label: s("contact.customer.contact.masterchange_option"),
                    checked: o,
                    disabled: !m,
                    onChange: function(e) {
                        var t = e.currentTarget.checked;
                        u(t)
                    }
                })))
            };

            function ye(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ve(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ve(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var he = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Ee = function(e) {
                    var t = e.contact,
                        n = e.onChange,
                        c = e.onClose,
                        o = e.isInTrash,
                        i = Object(l.a)().t,
                        u = ye(Object($.d)(null), 3),
                        s = u[0],
                        m = u[1],
                        f = u[2],
                        b = ye(Object(a.useState)(!1), 2),
                        p = b[0],
                        y = b[1],
                        h = ye(Object(G.a)(s), 3),
                        E = h[0],
                        g = h[1],
                        O = h[2],
                        N = !(!E.added && !E.removed),
                        j = t.worksAtType === _.LINE_WORKS;
                    Object(H.a)({
                        excludeStatues: ["RESIGN", "AWAITING"]
                    }), Object(a.useEffect)((function() {
                        var e = {
                            master: t.master,
                            opening: t.opening,
                            members: [],
                            addAsBuddy: j
                        };
                        d.f.getMembersWhoCanAccessSharedContacts(t).then((function(t) {
                            var n = t.data;
                            e.members = n, f(e), g(e)
                        }))
                    }), [t]);
                    var C = Object(a.useCallback)((function() {
                            return he(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, v([t.contactId], o).then(n);
                                        case 2:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), [t, n]),
                        A = Object(a.useCallback)((function() {
                            return he(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (s) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return", null);
                                        case 2:
                                            return e.next = 4, Q(t, s, null == O ? void 0 : O.members);
                                        case 4:
                                            n();
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), [t, s, n, O]),
                        x = Object(a.useCallback)((function() {
                            return he(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!N) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(W.a)();
                                        case 3:
                                            f(O), y(!1);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), [N, O]);
                    return Object(a.useEffect)((function() {
                        return y(!1)
                    }), [t]), p ? s ? r.a.createElement(S.a, null, r.a.createElement(w.a, {
                        className: "ly_common ly_page ly_fadein ly_member_modify"
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, i("contact.customer.modifycontact"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: x
                    }, i("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: A
                    }, i("audit.btn.save"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "noti"
                    }, r.a.createElement("em", {
                        className: "emp"
                    }, i("org.noti.requireditem.lbl"))), r.a.createElement("div", {
                        className: "fm_members group_box"
                    }, r.a.createElement("div", {
                        className: "member"
                    }, r.a.createElement(J, {
                        contact: t
                    }), r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("table", {
                        className: "tb_user_info"
                    }, r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("th", null, r.a.createElement("label", {
                        htmlFor: "contactName"
                    }, i("contact.customer.contact.name"))), r.a.createElement("td", null, r.a.createElement("input", {
                        id: "contactName",
                        type: "text",
                        value: t.name,
                        className: "lw_input",
                        disabled: !0
                    }))), r.a.createElement("tr", null, r.a.createElement("th", null, r.a.createElement("label", {
                        htmlFor: "contactEmail"
                    }, i("audit.listHeader.email"))), r.a.createElement("td", null, r.a.createElement("input", {
                        id: "contactEmail",
                        type: "text",
                        value: t.email || i("common.none").toString(),
                        className: "lw_input",
                        disabled: !0
                    }))))))), r.a.createElement("div", {
                        className: "body"
                    }, r.a.createElement(pe, {
                        isLineWorksContact: j,
                        member: s.master,
                        setMember: function(e) {
                            return m({
                                master: e
                            })
                        },
                        addAsBuddy: s.addAsBuddy,
                        setAddAsBuddy: function(e) {
                            return m({
                                addAsBuddy: e
                            })
                        }
                    }), r.a.createElement(fe, {
                        master: s.master,
                        members: s.members,
                        setMembers: function(e) {
                            return m({
                                members: e
                            })
                        },
                        opening: s.opening,
                        setOpening: function(e) {
                            return m({
                                opening: e
                            })
                        }
                    })))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: x
                    }, i("common.close")))) : null : r.a.createElement(Z, {
                        contact: t,
                        onClickEdit: function() {
                            return y(!0)
                        },
                        onClickDelete: C,
                        onClickClose: c,
                        isInTrash: o
                    })
                };

            function ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Oe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Oe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Ne = function(e) {
                    var t = e.contact,
                        n = e.onChange,
                        c = e.query,
                        o = Object(l.a)().t,
                        i = Object(a.useRef)(null),
                        u = t.contactId,
                        m = t.name,
                        d = t.email,
                        b = t.master,
                        p = t.organizationName,
                        y = t.worksAtId,
                        v = t.worksAtType,
                        h = ge(Object(a.useState)(!1), 2),
                        E = h[0],
                        g = h[1],
                        O = ge(Object(a.useState)(t.photoExistence ? t.photoUrl : U.d), 2),
                        N = O[0],
                        j = O[1],
                        w = Object(a.useCallback)((function(e) {
                            var t;
                            (null === (t = i.current) || void 0 === t ? void 0 : t.contains(e.target)) || g(!0)
                        }), []),
                        S = Object(a.useCallback)((function() {
                            g(!1)
                        }), []),
                        C = Object(a.useCallback)((function() {
                            U.d !== N && j(U.d)
                        }), [N]),
                        A = B(t);
                    return Object(f.c)((function() {
                        return E
                    })), r.a.createElement("div", {
                        className: "lw_tr",
                        onClick: w,
                        onKeyPress: w
                    }, r.a.createElement("div", {
                        className: "lw_td check",
                        ref: i
                    }, r.a.createElement(s.b, {
                        id: u,
                        item: t,
                        hiddenLabel: o("common.select")
                    })), r.a.createElement("div", {
                        className: "lw_td profile"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: N,
                        loading: "lazy",
                        alt: t.name,
                        onError: C
                    }))), r.a.createElement("div", {
                        className: "lw_td user_name"
                    }, r.a.createElement("span", {
                        role: "link"
                    }, r.a.createElement("span", {
                        className: "name_cover"
                    }, y && r.a.createElement("span", {
                        className: L()({
                            ico_lineworks: v === _.LINE_WORKS,
                            ico_line: v === _.LINE
                        })
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, o("grp.btn.add.opn.extgrp"))), r.a.createElement("span", {
                        className: "name"
                    }, m)), d && r.a.createElement("span", {
                        className: "email"
                    }, d))), r.a.createElement("div", {
                        className: "lw_td company"
                    }, p), r.a.createElement("div", {
                        className: "lw_td master"
                    }, r.a.createElement("span", null, (null == b ? void 0 : b.name) || "")), r.a.createElement("div", {
                        className: "lw_td member"
                    }, A), E && r.a.createElement(Ee, {
                        contact: t,
                        onChange: n,
                        onClose: S,
                        isInTrash: "TRASH" === (null == c ? void 0 : c.filter)
                    }))
                },
                _e = function(e) {
                    var t = e.contacts,
                        n = e.onChange,
                        o = e.query,
                        i = Object(l.a)().t,
                        u = Object(M.e)().ui.view,
                        s = Object(a.useRef)(null),
                        m = !!(null == o ? void 0 : o.search) || !!(null == o ? void 0 : o.filter);
                    return Object(a.useEffect)((function() {
                        s.current && ((u === M.d.SMALL ? document.documentElement : s.current).scrollTop = 0)
                    }), [t, s, u]), r.a.createElement("div", {
                        className: "lw_table_scoll",
                        ref: s
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, (null == t ? void 0 : t.length) ? t.map((function(e) {
                        return r.a.createElement(Ne, {
                            key: e.contactId,
                            contact: e,
                            onChange: n,
                            query: o
                        })
                    })) : m ? r.a.createElement(c.h, {
                        icon: "search",
                        desc: i("contact.customer.noresult")
                    }) : r.a.createElement(c.h, {
                        icon: "data",
                        title: i("contact.nommbr.noresult_title"),
                        desc: i("contact.nommbr.noresult_desc")
                    })))
                },
                je = n(1692),
                we = n(1741),
                Se = n(6),
                Ce = n(109),
                Ae = n(1700),
                xe = n(1735),
                ke = n(175),
                Ie = n(84),
                Te = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Re = function(e) {
                    switch (e) {
                        case "HAS_NO_MEMBER":
                            return Object(b.b)("contact.customer.cleanup.layer.has_no_member");
                        case "HAS_NO_MASTER":
                            return Object(b.b)("contact.customer.cleanup.layer.has_no_master");
                        case "TRASH":
                            return Object(b.b)("contact.customer.cleanup.layer.trash");
                        default:
                            return ""
                    }
                };

            function Me(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Pe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Pe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Le = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Ue = ["HAS_NO_MEMBER", "HAS_NO_MASTER", "TRASH"],
                De = function(e) {
                    var t = e.onClose,
                        n = Object(l.a)().t,
                        o = Object(Ie.b)(),
                        u = Me(Object(a.useState)(), 2),
                        s = u[0],
                        m = u[1],
                        f = Me(Object(a.useState)("HAS_NO_MEMBER"), 2),
                        y = f[0],
                        v = f[1],
                        h = Object(a.useMemo)((function() {
                            return !!(null == s ? void 0 : s[y])
                        }), [s, y]);
                    Object(a.useEffect)((function() {
                        Le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, ke.a.show(), e.next = 4, Te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                            return regeneratorRuntime.wrap((function(e) {
                                                for (;;) switch (e.prev = e.next) {
                                                    case 0:
                                                        return e.next = 2, d.f.checkCleanUpSharedContactsInProgress();
                                                    case 2:
                                                        if (!e.sent) {
                                                            e.next = 5;
                                                            break
                                                        }
                                                        throw Object(i.a)({
                                                            title: Object(b.b)("contact.customer.cleanup.alert1.title"),
                                                            description: A.a.t("contact.customer.cleanup.alert1.desc")
                                                        }), new Error;
                                                    case 5:
                                                    case "end":
                                                        return e.stop()
                                                }
                                            }), e)
                                        })));
                                    case 4:
                                        return e.next = 6, d.f.getTotalCleanUpTargetContacts();
                                    case 6:
                                        n = e.sent, m(n), e.next = 13;
                                        break;
                                    case 10:
                                        e.prev = 10, e.t0 = e.catch(0), t();
                                    case 13:
                                        return e.prev = 13, ke.a.hide(), e.finish(13);
                                    case 16:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 10, 13, 16]
                            ])
                        })))
                    }), []);
                    var E = function(e) {
                        return function() {
                            return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                return regeneratorRuntime.wrap((function(a) {
                                    for (;;) switch (a.prev = a.next) {
                                        case 0:
                                            if (s) {
                                                a.next = 2;
                                                break
                                            }
                                            return a.abrupt("return");
                                        case 2:
                                            if ("MOVE_TO_TRASH" !== e) {
                                                a.next = 7;
                                                break
                                            }
                                            return a.next = 5, Le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            if (s) {
                                                                e.next = 2;
                                                                break
                                                            }
                                                            return e.abrupt("return", null);
                                                        case 2:
                                                            return e.next = 4, Object(i.a)((function(e, t) {
                                                                return {
                                                                    title: n("contact.customer.cleanup.alert.trash.title", {
                                                                        N: s[y]
                                                                    }),
                                                                    description: n("contact.customer.cleanup.alert.trash.desc"),
                                                                    onConfirm: e,
                                                                    onCancel: t
                                                                }
                                                            }));
                                                        case 4:
                                                            d.f.cleanUpSharedContacts(y, "MOVE_TO_TRASH"), Object(p.a)(n("contact.customer.cleanup.toast.trash"));
                                                        case 6:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 5:
                                            a.next = 10;
                                            break;
                                        case 7:
                                            if ("DELETE_PERMANENTLY" !== e) {
                                                a.next = 10;
                                                break
                                            }
                                            return a.next = 10, Le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            if (s) {
                                                                e.next = 2;
                                                                break
                                                            }
                                                            return e.abrupt("return", null);
                                                        case 2:
                                                            return e.next = 4, Object(i.a)((function(e, t) {
                                                                return {
                                                                    title: n("contact.customer.cleanup.alert.delete.title", {
                                                                        N: s[y]
                                                                    }),
                                                                    description: n("contact.customer.cleanup.alert.delete.desc"),
                                                                    checks: n("contact.customer.cleanup.alert.delete.check1"),
                                                                    onConfirm: e,
                                                                    onCancel: t
                                                                }
                                                            }));
                                                        case 4:
                                                            d.f.cleanUpSharedContacts(y, "DELETE_PERMANENTLY"), Object(p.a)(n("contact.customer.cleanup.toast.delete"));
                                                        case 6:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 10:
                                            t();
                                        case 11:
                                        case "end":
                                            return a.stop()
                                    }
                                }), a)
                            })))
                        }
                    };
                    return s ? r.a.createElement(Ce.a, null, r.a.createElement("div", {
                        className: "ly_common cleanup_contact ly_page"
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, n("contact.customer.cleanup.lbl.list"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lwds_button",
                        onClick: E("MOVE_TO_TRASH"),
                        disabled: "TRASH" === y || !h
                    }, n("contact.customer.cleanup.type.move_to_trash")), r.a.createElement("button", {
                        type: "button",
                        className: "lwds_button lwds_color_red",
                        onClick: E("DELETE_PERMANENTLY"),
                        disabled: !h
                    }, n("contact.customer.cleanup.type.delete_permanently"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "description"
                    }, n("contact.customer.cleanup.layer.desc")), r.a.createElement("div", {
                        className: "radio_box"
                    }, Ue.map((function(e) {
                        return r.a.createElement(c.m, {
                            label: Re(e),
                            name: "type",
                            onChange: function() {
                                return v(e)
                            },
                            checked: e === y
                        }, " ", r.a.createElement("span", {
                            className: "count"
                        }, "(", r.a.createElement(je.a, {
                            i18nKey: "contact.customer.cleanup.layer.view_list",
                            components: [r.a.createElement(c.b, {
                                className: "view_list",
                                onClick: (t = e, function() {
                                    o.open("/service/contact/shared?filter=".concat(t))
                                })
                            })],
                            values: {
                                N: s[e]
                            }
                        }), ")"));
                        var t
                    }))), r.a.createElement("p", {
                        className: "note"
                    }, r.a.createElement(je.a, {
                        i18nKey: "contact.customer.cleanup.layer.desc2"
                    }))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, n("common.close")))) : null
                },
                Fe = n(142),
                Be = n(2151);

            function He(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ge(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ge(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var $e = {
                    kinds: ["DOMAIN_ORGUNIT", "DOMAIN_USER"]
                },
                We = function(e) {
                    var t = e.name,
                        n = e.searchType,
                        c = e.placeholder,
                        o = e.onChange,
                        i = Object(l.a)().t,
                        u = Object(a.useRef)(null),
                        s = He(Object(a.useState)(""), 2),
                        m = s[0],
                        f = s[1],
                        d = Object(a.useCallback)((function(e) {
                            var t = {
                                targetId: e.id
                            };
                            if ("OPEN_TARGET" === n) {
                                var a = "contact";
                                switch (e.kind) {
                                    case ae.Group:
                                        a = "group";
                                        break;
                                    case ae.OrgUnit:
                                        a = "orgunit"
                                }
                                t.targetType = a
                            }
                            return {
                                param: t,
                                value: e
                            }
                        }), [n]),
                        b = Object(a.useCallback)((function(e) {
                            var t = e.target.value.trim();
                            o({
                                param: {
                                    keyword: t
                                },
                                value: t
                            })
                        }), [o]),
                        p = Object(a.useCallback)((function() {
                            b({
                                target: {
                                    value: ""
                                }
                            })
                        }), [b]),
                        y = Object(a.useCallback)((function(e) {
                            var t = e.target.value;
                            if ("string" == typeof t) return f(t), void p();
                            o(t)
                        }), [p, o]);
                    return "OPEN_TARGET" === n ? r.a.createElement(C.e, {
                        inputRef: u,
                        name: "keyword",
                        value: m,
                        onChange: y,
                        placeholder: i("contact.customer.search_plhd_nameorg"),
                        getValueFromItem: d,
                        params: $e,
                        usePhoto: !0
                    }) : "MASTER" === n ? r.a.createElement(C.f, {
                        inputRef: u,
                        name: t,
                        value: m,
                        onChange: y,
                        placeholder: i("contact.customer.search_plhd_nameid"),
                        getValueFromItem: d,
                        usePhoto: !0
                    }) : r.a.createElement("input", {
                        ref: u,
                        name: t,
                        type: "text",
                        disabled: !n,
                        onChange: b,
                        placeholder: c,
                        maxLength: 100
                    })
                },
                Ve = function(e) {
                    return [{
                        value: "ALL",
                        label: e("archive.register.all")
                    }, {
                        value: "WORKSAT_LINE",
                        label: e("stat.contact.date.lbl.line")
                    }, {
                        value: "WORKSAT_WORKS",
                        label: e("stat.contact.type.lbl.lw")
                    }]
                };

            function Ke(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return qe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function qe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var ze = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Qe = function(e) {
                    var t = e.onSubmit,
                        n = e.onCancel,
                        o = Object(l.a)().t,
                        i = Ke(Object(a.useState)(""), 2),
                        u = i[0],
                        s = i[1],
                        m = Ke(Object(a.useState)(!1), 2),
                        f = m[0],
                        d = m[1],
                        b = Ke(Object($.d)({
                            contactType: "ALL"
                        }), 2),
                        p = b[0],
                        y = b[1],
                        v = Object(a.useMemo)((function() {
                            return Ve(o)
                        }), []),
                        h = Object(Fe.d)((function() {
                            return n()
                        })),
                        E = Object(a.useCallback)((function(e) {
                            return ze(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (e.preventDefault(), f) {
                                                n.next = 4;
                                                break
                                            }
                                            return t({
                                                contactType: "ALL",
                                                nameOrEmail: u
                                            }), n.abrupt("return");
                                        case 4:
                                            t(p);
                                        case 5:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        }), [u, f, p]);
                    return r.a.createElement("div", {
                        className: "search_cover",
                        ref: h
                    }, r.a.createElement("form", {
                        onSubmit: E
                    }, r.a.createElement("span", {
                        className: L()("lw_search", {
                            open_option: f
                        })
                    }, r.a.createElement("label", {
                        htmlFor: "search_input",
                        className: "blind"
                    }, o("contact.customer.contact.search.phd")), r.a.createElement("input", {
                        id: "search_input",
                        type: "text",
                        className: "lw_input",
                        placeholder: o("contact.customer.contact.search.phd"),
                        value: u,
                        onChange: function(e) {
                            return s(e.target.value)
                        }
                    }), r.a.createElement("button", {
                        type: "button",
                        className: "btn_more_option",
                        onClick: function() {
                            return d((function(e) {
                                return !e
                            }))
                        }
                    }, o("common.detail")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: n
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, o("org.blind.goback.btn")))), f && r.a.createElement("div", {
                        className: "search_option",
                        style: {
                            display: "block"
                        }
                    }, r.a.createElement("ul", null, !Se.e && r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, o("contact.customer.contact.type.lbl")), r.a.createElement(Be.a, {
                        id: "contact_type",
                        selectedValue: p.contactType,
                        selectOptions: v,
                        onChange: function(e) {
                            return y({
                                contactType: e.target.value
                            })
                        }
                    })), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, o("contact.customer.contact.name")), r.a.createElement("div", null, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: o("contact.customer.contact.search.phd"),
                        value: p.nameOrEmail,
                        onChange: function(e) {
                            return y({
                                nameOrEmail: e.target.value
                            })
                        }
                    }))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, o("contact.customer.contact.master"), r.a.createElement(c.c, null, r.a.createElement(c.c.Message, null, r.a.createElement(je.a, {
                        i18nKey: "contact.customer.contact.type.desc"
                    })))), r.a.createElement("div", null, r.a.createElement(We, {
                        name: "master",
                        searchType: "MASTER",
                        onChange: function(e) {
                            var t = e.value;
                            t && "string" != typeof t && y({
                                master: t
                            })
                        },
                        placeholder: o("contact.customer.search_plhd_nameid")
                    }))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, o("contact.customer.contact.opento"), r.a.createElement(c.c, null, r.a.createElement(c.c.Message, null, o("contact.customer.contact.type.opentodesc")))), r.a.createElement("div", null, r.a.createElement(We, {
                        name: "openTarget",
                        searchType: "OPEN_TARGET",
                        onChange: function(e) {
                            var t = e.param,
                                n = e.value;
                            n && "string" != typeof n && function(e) {
                                return Object.hasOwnProperty.call(e, "targetId") && Object.hasOwnProperty.call(e, "targetType")
                            }(t) && ("contact" === t.targetType ? y({
                                openTargetUser: n
                            }) : y({
                                openTargetOrgunit: n
                            }))
                        },
                        placeholder: o("contact.customer.contact.opento")
                    }))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, o("contact.customer.org")), r.a.createElement("div", null, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: o("contact.customer.orgphd"),
                        value: p.organizationName,
                        onChange: function(e) {
                            return y({
                                organizationName: e.target.value
                            })
                        }
                    })))), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return d(!1)
                        }
                    }, o("audit.btn.close")), r.a.createElement("button", {
                        type: "submit",
                        className: "lw_btn_point"
                    }, o("audit.btn.search"))))))
                },
                Xe = function(e) {
                    var t = e.name,
                        n = e.typeName;
                    return r.a.createElement("span", {
                        className: "keyword_cover"
                    }, r.a.createElement("span", {
                        className: "keyword"
                    }, t), r.a.createElement("span", {
                        className: "option"
                    }, "(", n, ")"))
                },
                Ye = function(e) {
                    var t, n, a, c = e.searchData,
                        o = Object(l.a)().t,
                        i = c.contactType,
                        u = c.nameOrEmail,
                        s = c.master,
                        m = c.openTargetUser,
                        f = c.openTargetOrgunit,
                        d = c.organizationName,
                        b = null === (t = Ve(o).find((function(e) {
                            return e.value === i
                        }))) || void 0 === t ? void 0 : t.label;
                    return r.a.createElement(r.a.Fragment, null, "ALL" !== i && r.a.createElement(Xe, {
                        name: b,
                        typeName: o("contact.customer.contact.type.lbl")
                    }), u && r.a.createElement(Xe, {
                        name: u,
                        typeName: o("contact.customer.contact.name")
                    }), s && r.a.createElement(Xe, {
                        name: s.name,
                        typeName: o("contact.customer.contact.master")
                    }), (m || f) && r.a.createElement(Xe, {
                        name: null !== (a = null !== (n = null == m ? void 0 : m.name) && void 0 !== n ? n : null == f ? void 0 : f.orgUnitName) && void 0 !== a ? a : "",
                        typeName: o("contact.customer.contact.opento")
                    }), d && r.a.createElement(Xe, {
                        name: d,
                        typeName: o("contact.customer.org")
                    }))
                },
                Je = function(e) {
                    var t = e.totalContacts,
                        n = e.searchData,
                        a = e.onCancel,
                        c = Object(l.a)().t;
                    return r.a.createElement("div", {
                        className: "search_result_head"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: a
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, c("org.blind.goback.btn"))), r.a.createElement(Ye, {
                        searchData: n
                    }), r.a.createElement("em", {
                        className: "cnt"
                    }, t.toLocaleString()), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: a
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, c("org.blind.cancelsearch.btn")))))
                };

            function Ze(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return et(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function et(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var tt = Object(Ce.b)(De),
                nt = function(e) {
                    var t = e.totalContacts,
                        n = e.maxContacts,
                        i = e.onChangeQuery,
                        u = Object(l.a)().t,
                        m = Object(h.a)().isFreePlan,
                        d = Ze(Object(a.useState)(!1), 2),
                        b = d[0],
                        p = d[1],
                        y = Ze(Object(a.useState)(), 2),
                        v = y[0],
                        E = y[1],
                        g = Object(Ae.e)(),
                        O = Ze(Object(xe.b)(), 2),
                        N = O[0],
                        _ = O[1],
                        j = Object(a.useCallback)((function() {
                            p(!0)
                        }), []),
                        w = Object(a.useCallback)((function() {
                            p(!1)
                        }), []),
                        S = Object(a.useCallback)((function(e) {
                            var t, n, a;
                            i({
                                search: {
                                    NAME_OR_EMAIL: e.nameOrEmail,
                                    MASTER: null === (t = e.master) || void 0 === t ? void 0 : t.id,
                                    OPEN_TARGET_ORGUNIT: null === (n = e.openTargetOrgunit) || void 0 === n ? void 0 : n.id,
                                    OPEN_TARGET_USER: null === (a = e.openTargetUser) || void 0 === a ? void 0 : a.id,
                                    ORGANIZATION_NAME: e.organizationName
                                },
                                filter: "ALL" === e.contactType ? void 0 : e.contactType
                            }), p(!1), E(e)
                        }), [i]),
                        C = Object(a.useCallback)((function() {
                            i({
                                search: null,
                                filter: null
                            }), E(void 0)
                        }), [i]),
                        A = Object(a.useCallback)((function() {
                            tt.open({
                                onClose: function() {
                                    tt.close()
                                }
                            })
                        }), []),
                        x = Object(a.useCallback)((function(e) {
                            e ? _({
                                filter: e
                            }) : _()
                        }), [_]);
                    return Object(f.c)((function() {
                        return b
                    })), Object(a.useEffect)((function() {
                        var e = N.filter;
                        i({
                            search: null,
                            filter: e
                        })
                    }), [N.filter]), r.a.createElement(r.a.Fragment, null, b && r.a.createElement(Qe, {
                        onSubmit: S,
                        onCancel: w
                    }), r.a.createElement("div", {
                        className: "fix_head memlist_head"
                    }, v ? r.a.createElement(Je, {
                        totalContacts: t,
                        searchData: v,
                        onCancel: C
                    }) : r.a.createElement("div", {
                        className: "list_head"
                    }, r.a.createElement("h1", null, r.a.createElement("span", {
                        className: "chk"
                    }, r.a.createElement(s.c, {
                        hiddenLabel: u("common.selectall.lbl")
                    })), r.a.createElement("span", {
                        className: "group_name"
                    }, u("archive.all")), r.a.createElement(c.c, null, r.a.createElement(je.a, {
                        i18nKey: "contact.customer.list.tooltip"
                    })), r.a.createElement("em", {
                        className: "cnt"
                    }, t.toLocaleString()), r.a.createElement("span", {
                        className: "total"
                    }, "/ ", n.toLocaleString()), t > 5e4 && r.a.createElement("div", {
                        className: "help_box"
                    }, r.a.createElement(Ae.c, Object.assign({}, g, {
                        iconClassName: "ico_help fail on",
                        iconDesc: u("common.exceed"),
                        desc: r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                            className: "point_red"
                        }, u("contact.customer.maxtooltip1")), u("contact.customer.maxtooltip2"))
                    }))), !o.isMobile && !m("contact") && r.a.createElement("span", {
                        className: "divide"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_cleanup",
                        onClick: A
                    }, u("contact.customer.cleanup.lbl.list")))), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: j
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, u("common.search"))), r.a.createElement(we.b, {
                        className: "btn_filter",
                        selectedClassName: "selected",
                        hiddenLabel: "filter",
                        value: N.filter,
                        onChange: x
                    }, r.a.createElement(we.b.Item, null, u("mmbr.device.tabtit.all")), !Se.e && r.a.createElement(r.a.Fragment, null, r.a.createElement(we.b.Item, {
                        value: "WORKSAT_LINE"
                    }, r.a.createElement("span", {
                        className: "ico_line"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, u("grp.btn.add.opn.extgrp"))), u("stat.contact.date.lbl.line")), r.a.createElement(we.b.Item, {
                        value: "WORKSAT_WORKS"
                    }, r.a.createElement("span", {
                        className: "ico_lineworks"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, u("grp.btn.add.opn.extgrp"))), u("stat.contact.type.lbl.lw"))), r.a.createElement(we.b.Item, {
                        value: "HAS_NO_MEMBER",
                        wrapperClassName: L()({
                            line: !Se.e
                        })
                    }, u("contact.customer.contact.filter.nopublic")), r.a.createElement(we.b.Item, {
                        value: "HAS_NO_MASTER"
                    }, u("contact.customer.filter.nomaster")), r.a.createElement(we.b.Item, {
                        value: "TRASH"
                    }, u("contact.customer.cleanup.layer.trash")))))))
                },
                at = function() {
                    var e = Object(l.a)().t,
                        t = Object(a.useContext)(s.a);
                    if (!t.hasSelected) return null;
                    var n = t.selectedItems,
                        c = t.unselect;
                    return r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, e("common.select"), " ", n.length), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: t.unselectAll
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, e("common.cancelselectall")))), r.a.createElement("ul", {
                        className: "selected_list"
                    }, n.map((function(t) {
                        return r.a.createElement("li", {
                            key: t.contactId
                        }, r.a.createElement("span", {
                            className: "item"
                        }, t.name), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                return c(t.contactId)
                            }
                        }, e("common.delete")))
                    }))))
                };

            function rt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ct(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ct(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ct(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var ot = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                lt = function(e) {
                    var t = e.contacts,
                        n = e.totalContacts,
                        c = e.maxContacts,
                        o = e.query,
                        i = e.onChangeQuery,
                        u = e.onChange,
                        m = Object(l.a)().t,
                        d = j().isMasterChangeableQuery,
                        b = Object(a.useContext)(s.a),
                        p = rt(Object(a.useState)(!1), 2),
                        y = p[0],
                        h = p[1];
                    return Object(f.c)((function() {
                        return y
                    })), r.a.createElement("div", {
                        className: "member_view contact_client"
                    }, r.a.createElement("section", {
                        className: "fix_contents member_list"
                    }, b.hasSelected && r.a.createElement("div", {
                        className: "editing_bar",
                        style: {
                            display: "block"
                        }
                    }, d(o) && r.a.createElement("button", {
                        type: "button",
                        className: "btn_change_group",
                        onClick: function() {
                            h(!0)
                        }
                    }, m("contact.customer.btn.cngmaster")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return ot(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, v(b.selectedIds, "TRASH" === o.filter).then(u);
                                        case 2:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, "TRASH" === o.filter ? m("contact.customer.cleanup.type.delete_permanently") : m("common.delete")), r.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            return b.unselectAll()
                        }
                    }, m("common.cancel"))), r.a.createElement(nt, {
                        totalContacts: n,
                        maxContacts: c,
                        onChangeQuery: i
                    }), r.a.createElement("div", {
                        className: "fix_body"
                    }, r.a.createElement(R, null), r.a.createElement(_e, {
                        contacts: t,
                        onChange: u,
                        query: o
                    }), r.a.createElement(at, null))), y && r.a.createElement(T, {
                        contacts: b.selectedItems,
                        onClose: function(e) {
                            h(!1), e && u()
                        }
                    }))
                };

            function it(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ut(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ut(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ut(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var st = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, c) {
                    function o(e) {
                        try {
                            i(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            i(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(o, l)
                    }
                    i((a = a.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e, t = Object(l.a)().t,
                    n = Object(m.a)(),
                    f = it(Object(a.useState)(), 2),
                    b = f[0],
                    p = f[1],
                    y = Object(a.useRef)(!1),
                    v = Object(s.d)(),
                    h = it(Object(a.useState)({
                        search: null,
                        filter: null
                    }), 2),
                    E = h[0],
                    N = h[1],
                    _ = Object(a.useMemo)((function() {
                        return b ? E.filter || E.search ? b.totalCount : b.countWithTrashContacts : 0
                    }), [b, E]),
                    j = Object(a.useCallback)((function(e) {
                        v.unselectAll(), N(Object.assign(Object.assign({}, e), {
                            page: 1
                        }))
                    }), []),
                    w = Object(a.useCallback)((function(e) {
                        N(Object.assign(Object.assign({}, E), {
                            cursor: e
                        }))
                    }), [E]),
                    S = Object(a.useCallback)((function() {
                        window.setTimeout((function() {
                            N((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    page: 1
                                })
                            })), v.unselectAll()
                        }), 1e3)
                    }), [v]);
                return Object(a.useEffect)((function() {
                    var e = E;
                    if (o.isFirefox && !b) {
                        var t = function() {
                            try {
                                return window.location.search.substring(1).split("&").reduce((function(e, t) {
                                    var n = O(t.split("="), 2),
                                        a = n[0],
                                        r = n[1];
                                    return Object.assign(e, g({}, a, decodeURIComponent(r))), e
                                }), {}).filter
                            } catch (e) {
                                return null
                            }
                        }();
                        t && (e = Object.assign(Object.assign({}, e), {
                            filter: t
                        }))
                    }(function(e) {
                        var t;
                        return Promise.all([d.f.getContactsUsage(), d.f.getSharedContacts2(Object.assign(Object.assign(Object.assign({
                            cursor: null !== (t = e.cursor) && void 0 !== t ? t : void 0
                        }, e.search ? {
                            searchConditions: e.search
                        } : {}), e.filter ? {
                            filterType: e.filter
                        } : {}), e.search || e.filter ? {
                            sendAudit: !1
                        } : {}))])
                    })(e).then((function(e) {
                        var t = it(e, 2),
                            n = t[0],
                            a = t[1];
                        p({
                            contacts: a.contacts,
                            totalCount: a.totalCount,
                            maxCount: n.maxLimit,
                            countWithTrashContacts: n.count,
                            firstPage: a.firstPage,
                            nextCursor: a.nextCursor,
                            prevCursor: a.prevCursor
                        })
                    }))
                }), [E]), Object(a.useEffect)((function() {
                    st(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var n, a;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (n = 100, a = v.selectedIds, y.current || !(n < a.length)) {
                                        e.next = 8;
                                        break
                                    }
                                    return y.current = !0, e.next = 6, Object(i.c)((function(e) {
                                        return {
                                            type: "alert",
                                            title: t("mmbr.bulk.alert.limit.tit"),
                                            description: t("contact.alert.maxselect.desc"),
                                            onConfirm: e
                                        }
                                    }));
                                case 6:
                                    a.slice(n).forEach((function(e) {
                                        v.unselect(e)
                                    })), y.current = !1;
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }), [v.selectedIds.length]), r.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: t("gnb.service")
                    }]
                }, r.a.createElement(u.b, {
                    className: "service fix_layout",
                    bodyClassName: "ly_support",
                    title: t("contact.pgtit"),
                    guide: "/adm-svcct-client-qm",
                    tabs: n,
                    sticky: !0
                }, r.a.createElement(s.a.Provider, {
                    value: v
                }, r.a.createElement(lt, {
                    totalContacts: _,
                    maxContacts: null !== (e = null == b ? void 0 : b.maxCount) && void 0 !== e ? e : 0,
                    contacts: (null == b ? void 0 : b.contacts) || null,
                    query: E,
                    onChange: S,
                    onChangeQuery: j
                })), b && !!b.totalCount && r.a.createElement(c.l, {
                    prevButtonLabel: t("archive.room.room_more_prev"),
                    showPrevButton: !b.firstPage,
                    onClickPrevButton: function() {
                        return w(b.prevCursor)
                    },
                    nextButtonLabel: t("archive.room.room_more_next"),
                    showNextButton: !!b.nextCursor,
                    onClickNextButton: function() {
                        return w(b.nextCursor)
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1202.8d754eaa84b9ccd56ddb.js.map