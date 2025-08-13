(window.webpackJsonp = window.webpackJsonp || []).push([
    [16], {
        1700: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return d
            })), r.d(t, "c", (function() {
                return g
            })), r.d(t, "e", (function() {
                return w
            })), r.d(t, "d", (function() {
                return S.a
            })), r.d(t, "b", (function() {
                return E.a
            }));
            var n = r(0),
                o = r.n(n),
                i = r(214),
                a = r(21),
                c = r.n(a),
                l = r(45),
                u = r(139),
                s = r(1692),
                f = r(1699),
                m = r(142);

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var d = function(e) {
                    var t = e.type,
                        r = e.isHoverEnabled,
                        a = e.direction,
                        p = e.message,
                        d = e.children,
                        y = Object(u.a)().t,
                        v = Object(f.c)(),
                        g = b(Object(n.useState)(!1), 2),
                        h = g[0],
                        j = g[1],
                        O = Object(n.useRef)(null),
                        _ = Object(n.useRef)(!1),
                        A = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || j(!1)
                            }), 100)
                        },
                        w = l.isMobile ? {
                            onClick: function() {
                                j((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, j(!0)
                            },
                            onMouseLeave: A
                        };
                    return Object(m.e)(O, A), r ? o.a.createElement("div", Object.assign({
                        ref: O,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, w), d, h && o.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(a)
                    }, "freeplan" === t ? o.a.createElement(o.a.Fragment, null, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [o.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), o.a.createElement(i.b, {
                        onClick: v
                    }, y("tooltip.fr02"))) : p && o.a.createElement("p", {
                        className: "msg"
                    }, p))) : o.a.createElement(o.a.Fragment, null, d)
                },
                y = function(e, t) {
                    var r = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]])
                    }
                    return r
                },
                v = function(e) {
                    var t = e.children,
                        r = e.className;
                    return o.a.createElement("div", {
                        className: r
                    }, t)
                },
                g = function(e) {
                    var t = e.children,
                        r = e.open,
                        i = e.desc,
                        a = e.close,
                        c = e.Tag,
                        l = void 0 === c ? v : c,
                        s = e.className,
                        f = void 0 === s ? "help_box" : s,
                        m = e.shouldShow,
                        b = void 0 !== m && m,
                        p = e.iconClassName,
                        d = void 0 === p ? "ico_help" : p,
                        g = e.iconDesc,
                        h = void 0 === g ? "help" : g,
                        j = e.style,
                        O = void 0 === j ? {} : j,
                        _ = y(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        A = Object(u.a)().t,
                        w = n.Fragment === l ? {} : {
                            className: f
                        },
                        S = Object(n.useRef)(null),
                        E = Object(n.useRef)(null),
                        C = Object(n.useCallback)((function(e) {
                            S.current && S.current.contains(e.target) || E.current && E.current.contains(e.target) || a()
                        }), []);
                    return Object(n.useEffect)((function() {
                        return document.body.addEventListener("click", C),
                            function() {
                                document.body.removeEventListener("click", C)
                            }
                    }), []), o.a.createElement(l, Object.assign({}, w), o.a.createElement("a", Object.assign({
                        href: "#",
                        className: d
                    }, _, {
                        ref: S
                    }), h), t, b && o.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: E
                    }, o.a.createElement("div", {
                        className: "msg",
                        onClick: r
                    }, i), o.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, A("common.closetooltip.label.btn")))))
                };

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function j(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function O(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != h(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return A(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function w() {
                var e = _(Object(n.useState)(!1), 2),
                    t = e[0],
                    r = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? j(Object(r), !0).forEach((function(t) {
                            O(e, t, r[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : j(Object(r)).forEach((function(t) {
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
                E = r(1705)
        },
        1701: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return p
            }));
            var n = r(0),
                o = r.n(n),
                i = r(21),
                a = r.n(i),
                c = r(12),
                l = r.n(c),
                u = r(139),
                s = r(142),
                f = r(37);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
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

            function p(e) {
                var t = e.children,
                    r = e.direction,
                    i = e.useCloseButton,
                    c = void 0 !== i && i,
                    l = e.className,
                    b = void 0 === l ? "" : l,
                    p = e.isDisabled,
                    d = void 0 !== p && p,
                    y = e.initialOpened,
                    v = void 0 !== y && y,
                    g = e.onToggle,
                    h = void 0 === g ? function() {} : g,
                    j = Object(u.a)().t,
                    O = m(Object(n.useState)(v), 2),
                    _ = O[0],
                    A = O[1],
                    w = Object(n.useRef)(),
                    S = Object(s.d)((function(e) {
                        var t = e.target;
                        w.current.contains(t) || A(!1)
                    }));
                return Object(n.useEffect)((function() {
                    h(_)
                }), [_]), o.a.createElement("div", {
                    className: "tooltip_cover"
                }, o.a.createElement("a", {
                    href: "#",
                    className: a()("ico_help", {
                        on: _
                    }, b),
                    onClick: Object(f.a)((function(e) {
                        e.stopPropagation(), !d && A((function(e) {
                            return !e
                        }))
                    })),
                    style: d ? {
                        cursor: "default"
                    } : null,
                    ref: w
                }, o.a.createElement("i", {
                    className: "blind"
                }, j("common.help"))), _ && o.a.createElement("div", {
                    className: a()("ly_tooltip", {
                        direction_top: "top" === r,
                        arr_right_top: "right_top" === r,
                        arr_right_bottom: "right_bottom" === r,
                        arr_left_bottom: "bottom" === r
                    }),
                    ref: S,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, c && o.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return A(!1)
                    }
                }, o.a.createElement("i", {
                    className: "blind"
                }, j("common.closetooltip.label.btn")))))
            }
            p.propTypes = {
                children: l.a.node.isRequired,
                direction: l.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: l.a.bool,
                className: l.a.any,
                isDisabled: l.a.bool,
                initialOpened: l.a.bool,
                onToggle: l.a.func
            }
        },
        1702: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return p
            }));
            var n = r(0),
                o = r(7),
                i = r.n(o);

            function a(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, r) {
                var n = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(o) {
                    var i = a(o, 2),
                        c = i[0],
                        s = i[1];
                    r(e[c], s) || (n = null != n ? n : {}, "object" === l(e[c]) && "object" === l(s) ? n[c] = u(e[c], t[c], r) : n[c] = s)
                })), n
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
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, o, i, a, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(r)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, o = e
                        } finally {
                            try {
                                if (!l && null != r.return && (a = r.return(), Object(a) !== a)) return
                            } finally {
                                if (u) throw o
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
            var b = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.a.isEqual,
                    r = Object(n.useState)(e),
                    o = f(r, 2),
                    a = o[0],
                    c = o[1],
                    l = Object(n.useState)(b),
                    m = f(l, 2),
                    p = m[0],
                    d = m[1];
                Object(n.useEffect)((function() {
                    if (null != e) {
                        if (null != a) return "object" !== s(e) || "object" !== s(a) ? e === a ? void d(b) : void d({
                            added: e,
                            removed: a
                        }) : void d({
                            added: u(a, e, t),
                            removed: u(e, a, t)
                        });
                        c(e)
                    }
                }), [e]);
                var y = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), d(b)
                };
                return [p, y, a]
            }
        },
        1936: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return l
            })), r.d(t, "d", (function() {
                return u
            })), r.d(t, "a", (function() {
                return s
            })), r.d(t, "c", (function() {
                return f
            }));
            var n = r(10),
                o = r(32);

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return a(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return a(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? a(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function a(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var c = ["approval_mobile", "reservation_mobile", "mywork_mobile", "cnote_mobile", "roger_mobile", "one_worksai", "one_wpjt"];

            function l(e, t) {
                var r = t.product,
                    n = t.optionProducts,
                    i = t.services;
                return c.includes(e) ? i.has(e) : !["appdir_web", "one_appdir", "one_cstalk"].includes(e) && (!!["mail", "one_mail", "drive", "one_drive"].every((function(t) {
                    return t !== e
                })) || !r.isFree && !r.isLite && (["mail", "one_mail"].some((function(t) {
                    return t === e
                })) ? i.has("mail") : !(!r.isOld || !r.isAdvanced) || (n.has(o.a.DRIVE) || i.has("drive"))))
            }

            function u(e) {
                var t = e,
                    r = function(e) {
                        t = [].concat(i(t.filter((function(t) {
                            return t !== e
                        }))), i(t.includes(e) ? [e] : []))
                    };
                return r("one_cstalk"), r("one_appdir"), t
            }
            var s = {
                    one_contact: "contact",
                    one_home: "board",
                    one_message: "message",
                    one_mail: "mail",
                    one_calendar: "calendar",
                    one_task: "task",
                    one_form: "form",
                    one_drive: "drive",
                    approval_mobile: "approval",
                    reservation_mobile: "reservation",
                    mywork_mobile: "mywork",
                    cnote_mobile: "clovanote",
                    roger_mobile: "roger",
                    one_worksai: "aistudio",
                    one_wpjt: "project"
                },
                f = {
                    one_contact: n.a.t("common.service.contact"),
                    one_home: n.a.t("common.service.board"),
                    one_message: n.a.t("common.service.message"),
                    one_mail: n.a.t("common.service.mail"),
                    one_calendar: n.a.t("common.service.calendar"),
                    one_task: n.a.t("common.service.task"),
                    one_form: n.a.t("common.service.form"),
                    one_drive: n.a.t("common.service.drive"),
                    approval_mobile: n.a.t("common.service.approval"),
                    reservation_mobile: n.a.t("gsaas.option.reservation"),
                    mywork_mobile: n.a.t("common.service.mywork"),
                    cnote_mobile: n.a.t("product.clovanote"),
                    roger_mobile: n.a.t("lnb.audit.roger"),
                    one_worksai: n.a.t("common.service.aistudio"),
                    one_wpjt: n.a.t("common.service.project")
                }
        },
        1976: function(e, t, r) {
            "use strict";
            r.d(t, "d", (function() {
                return o
            })), r.d(t, "c", (function() {
                return i
            })), r.d(t, "b", (function() {
                return a
            })), r.d(t, "a", (function() {
                return c
            }));
            var n = r(2001),
                o = function(e) {
                    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(e)
                },
                i = function(e) {
                    var t = e.mobileAppFabColor;
                    return e.mobileAppMainColor.toUpperCase() === n.b.WHITE && t.toUpperCase() === n.a
                },
                a = function(e) {
                    return [n.b.GREEN, n.b.BLUE, n.b.VIOLET].includes(e)
                },
                c = function(e) {
                    var t = function(e) {
                            return (t = e, /^#[A-Fa-f0-9]{3}$/.test(t) ? "#".concat(Array.from(t.slice(1), (function(e) {
                                return e + e
                            })).join("")) : t).toUpperCase();
                            var t
                        },
                        r = function(e) {
                            return e.toUpperCase()
                        };
                    return {
                        mainColorChoiceType: e.mainColorChoiceType,
                        mobileAppFabColor: t(e.mobileAppFabColor),
                        mobileAppFontColor: r(e.mobileAppFontColor),
                        mobileAppMainColor: t(e.mobileAppMainColor),
                        pcAppFontColor: r(e.pcAppFontColor),
                        pcAppMainColor: t(e.pcAppMainColor),
                        pcWebFontColor: r(e.pcWebFontColor),
                        pcWebMainColor: t(e.pcWebMainColor)
                    }
                }
        },
        2001: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return l
            })), r.d(t, "a", (function() {
                return u
            })), r.d(t, "f", (function() {
                return s
            })), r.d(t, "e", (function() {
                return f
            })), r.d(t, "c", (function() {
                return m
            })), r.d(t, "d", (function() {
                return b
            }));
            var n, o = r(10),
                i = r(46);

            function a(e) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != a(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != a(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == a(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var l = {
                    WHITE: "#FFFFFF",
                    GREEN: "#03C75A",
                    BLUE: "#51A7FF",
                    VIOLET: "#AA64FF",
                    RED: "#FF8686",
                    ORANGE: "#FF7E11",
                    YELLOW: "#FFB819"
                },
                u = "#10BF63",
                s = {
                    mainColorChoiceType: i.b.SIMPLE,
                    mobileAppFabColor: u,
                    mobileAppFontColor: i.e.BLACK,
                    mobileAppMainColor: l.WHITE,
                    pcAppFontColor: i.e.WHITE,
                    pcAppMainColor: l.WHITE,
                    pcWebFontColor: i.e.PCWEB_BLACK,
                    pcWebMainColor: l.WHITE
                },
                f = [{
                    color: s,
                    name: "white_main"
                }, {
                    color: l.GREEN,
                    name: "green"
                }, {
                    color: l.BLUE,
                    name: "blue"
                }, {
                    color: l.VIOLET,
                    name: "violet"
                }, {
                    color: l.RED,
                    name: "red"
                }, {
                    color: l.ORANGE,
                    name: "orange"
                }, {
                    color: l.YELLOW,
                    name: "yellow"
                }],
                m = {
                    white_main: o.a.t("customize.color.white"),
                    green: o.a.t("customize.color.green"),
                    orange: o.a.t("customize.color.orange"),
                    red: o.a.t("customize.color.red"),
                    violet: o.a.t("customize.color.violet"),
                    blue: o.a.t("customize.color.blue"),
                    yellow: o.a.t("customize.color.yellow")
                },
                b = (c(n = {}, 0, o.a.t("customize.color.preview.lblpcweb")), c(n, 1, o.a.t("customize.color.preview.lbl.mobileapp")), c(n, 2, o.a.t("customize.color.preview.lbl.pcapp")), n)
        },
        2035: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return l
            }));
            var n = r(139),
                o = r(15),
                i = r(1711);

            function a(e) {
                return function(e) {
                    if (Array.isArray(e)) return c(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? c(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function l() {
                var e = Object(n.a)().t,
                    t = Object(o.e)().data.gsaasProducts,
                    r = Object(o.e)().ui.view;
                return [{
                    label: e("customize.tabtit.color"),
                    link: "/general/custom/common-color"
                }, {
                    label: e("customize.tabtit.mobileapp"),
                    link: "/general/custom/mobile-app",
                    disabled: !Object(i.d)("/general/custom/mobile-app")({
                        gsaasProducts: t
                    })
                }].concat(a(Object(i.d)("/general/custom/pc-web")({
                    view: r
                }) ? [{
                    label: e("customize.tabtit.pcweb"),
                    link: "/general/custom/pc-web"
                }] : []), a(r !== o.d.SMALL ? [{
                    label: e("customize.tabtit.pcapp"),
                    link: "/general/custom/pc-app",
                    disabled: !Object(i.d)("/general/custom/pc-app")({
                        view: r,
                        gsaasProducts: t
                    })
                }] : []))
            }
        }
    }
]);
//# sourceMappingURL=16.6cabed6e313256d914ec.js.map