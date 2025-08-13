(window.webpackJsonp = window.webpackJsonp || []).push([
    [1263], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return y
            })), n.d(t, "e", (function() {
                return w
            })), n.d(t, "d", (function() {
                return S.a
            })), n.d(t, "b", (function() {
                return x.a
            }));
            var r = n(0),
                a = n.n(r),
                i = n(214),
                o = n(21),
                u = n.n(o),
                c = n(45),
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
                        var r, a, i, o, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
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
                        o = e.direction,
                        d = e.message,
                        p = e.children,
                        g = Object(l.a)().t,
                        v = Object(m.c)(),
                        y = b(Object(r.useState)(!1), 2),
                        h = y[0],
                        O = y[1],
                        j = Object(r.useRef)(null),
                        E = Object(r.useRef)(!1),
                        _ = function() {
                            E.current = !1, setTimeout((function() {
                                E.current || O(!1)
                            }), 100)
                        },
                        w = c.isMobile ? {
                            onClick: function() {
                                O((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                E.current = !0, O(!0)
                            },
                            onMouseLeave: _
                        };
                    return Object(f.e)(j, _), n ? a.a.createElement("div", Object.assign({
                        ref: j,
                        className: u()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, w), p, h && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(o)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(i.b, {
                        onClick: v
                    }, g("tooltip.fr02"))) : d && a.a.createElement("p", {
                        className: "msg"
                    }, d))) : a.a.createElement(a.a.Fragment, null, p)
                },
                g = function(e, t) {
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
                y = function(e) {
                    var t = e.children,
                        n = e.open,
                        i = e.desc,
                        o = e.close,
                        u = e.Tag,
                        c = void 0 === u ? v : u,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        f = e.shouldShow,
                        b = void 0 !== f && f,
                        d = e.iconClassName,
                        p = void 0 === d ? "ico_help" : d,
                        y = e.iconDesc,
                        h = void 0 === y ? "help" : y,
                        O = e.style,
                        j = void 0 === O ? {} : O,
                        E = g(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        _ = Object(l.a)().t,
                        w = r.Fragment === c ? {} : {
                            className: m
                        },
                        S = Object(r.useRef)(null),
                        x = Object(r.useRef)(null),
                        N = Object(r.useCallback)((function(e) {
                            S.current && S.current.contains(e.target) || x.current && x.current.contains(e.target) || o()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", N),
                            function() {
                                document.body.removeEventListener("click", N)
                            }
                    }), []), a.a.createElement(c, Object.assign({}, w), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, E, {
                        ref: S
                    }), h), t, b && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: j,
                        ref: x
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, i), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: E.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, _("common.closetooltip.label.btn")))))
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

            function j(e, t, n) {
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

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function w() {
                var e = E(Object(r.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? O(Object(n), !0).forEach((function(t) {
                            j(e, t, n[t])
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
            var S = n(1701),
                x = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                a = n.n(r),
                i = n(21),
                o = n.n(i),
                u = n(12),
                c = n.n(u),
                l = n(139),
                s = n(142),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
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
                    i = e.useCloseButton,
                    u = void 0 !== i && i,
                    c = e.className,
                    b = void 0 === c ? "" : c,
                    d = e.isDisabled,
                    p = void 0 !== d && d,
                    g = e.initialOpened,
                    v = void 0 !== g && g,
                    y = e.onToggle,
                    h = void 0 === y ? function() {} : y,
                    O = Object(l.a)().t,
                    j = f(Object(r.useState)(v), 2),
                    E = j[0],
                    _ = j[1],
                    w = Object(r.useRef)(),
                    S = Object(s.d)((function(e) {
                        var t = e.target;
                        w.current.contains(t) || _(!1)
                    }));
                return Object(r.useEffect)((function() {
                    h(E)
                }), [E]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: E
                    }, b),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !p && _((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: w
                }, a.a.createElement("i", {
                    className: "blind"
                }, O("common.help"))), E && a.a.createElement("div", {
                    className: o()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: S,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, u && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return _(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, O("common.closetooltip.label.btn")))))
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
        2594: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return te
            }));
            var r = n(0),
                a = n.n(r),
                i = n(21),
                o = n.n(i),
                u = n(139),
                c = n(141),
                l = n(1699),
                s = n(1959),
                m = n(2044),
                f = n(2259),
                b = function(e) {
                    var t = e.data;
                    return a.a.createElement(f.a, {
                        data: t,
                        isEditable: !0
                    })
                },
                d = n(2043),
                p = n(44),
                g = n(1702),
                v = n(1714),
                y = n(15),
                h = n(1693),
                O = n(1697),
                j = n(1698),
                E = n(1753),
                _ = function(e) {
                    var t = e.onUse,
                        n = e.isUsable,
                        r = Object(u.a)().t;
                    return a.a.createElement(s.b, {
                        title: r("mmbr_status.empty.title"),
                        description: r("mmbr_status.empty.description2"),
                        linkMessage: r("mmbr_status.empty.link"),
                        onUse: t,
                        isUsable: n
                    })
                },
                w = n(10),
                S = n(1692),
                x = n(145),
                N = n(1700);

            function k(e) {
                return e.isDefault
            }

            function C(e, t) {
                var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                return e.map((function(e) {
                    var r = !n || e.userEditable;
                    return e.defaultStatus ? {
                        id: e.statusId,
                        iconUrl: e.iconUrl,
                        status: e.status,
                        name: e.name,
                        i18nNames: e.i18nNames,
                        isDefault: !0,
                        unused: !e.useDefaultStatus,
                        disableEditMode: !0,
                        editable: r,
                        disabled: !r
                    } : {
                        id: e.statusId,
                        iconUrl: e.iconUrl,
                        status: e.status,
                        name: e.name,
                        i18nNames: t.map((function(t) {
                            var n, r;
                            return {
                                language: t,
                                name: null !== (r = null === (n = e.i18nNames.find((function(e) {
                                    return e.language === t
                                }))) || void 0 === n ? void 0 : n.name) && void 0 !== r ? r : ""
                            }
                        })),
                        isDefault: !1,
                        editable: r,
                        disabled: !r
                    }
                }))
            }

            function A(e) {
                return e.map((function(e) {
                    return {
                        key: e.status,
                        iconUrl: e.iconUrl,
                        status: e.status,
                        name: e.name,
                        i18nNames: e.i18nNames,
                        isDefault: !0,
                        unused: !e.useDefaultStatus,
                        editable: !0,
                        disableEditMode: !0
                    }
                }))
            }

            function D(e) {
                return {
                    useStatus: e.length > 0,
                    statuses: e.map((function(e) {
                        var t = {};
                        return k(e) && (t = {
                            useDefaultStatus: !e.unused,
                            userEditable: e.editable
                        }), Object.assign({
                            statusId: e.id,
                            status: e.status,
                            name: e.name,
                            i18nNames: e.i18nNames.filter((function(e) {
                                return "" !== e.name
                            })),
                            iconUrl: e.iconUrl,
                            defaultStatus: e.isDefault
                        }, t)
                    }))
                }
            }

            function R(e) {
                switch (e) {
                    case "BLANK":
                        return w.a.t("mmbr_status.error.blank");
                    case "DUPLICATED":
                        return w.a.t("mmbr_status.error.duplicated");
                    default:
                        return ""
                }
            }

            function I(e) {
                switch (e) {
                    case "ALREADY_RUNNING":
                        return {
                            title: Object(x.b)("mmbr_status.error.already_running"), description: Object(x.b)("common.exception.desc")
                        };
                    default:
                        return {
                            title: Object(x.b)("common.exception.tit"), description: Object(x.b)("common.exception.desc")
                        }
                }
            }
            var U = function() {
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement(S.a, {
                        i18nKey: "mmbr_status.toggle"
                    }), a.a.createElement(N.b, null, a.a.createElement(S.a, {
                        i18nKey: "mmbr_status.tooltip.toggle"
                    })))
                },
                L = function() {
                    var e = Object(u.a)().t;
                    return a.a.createElement(a.a.Fragment, null, e("mmbr_status.header.i18n"), a.a.createElement(N.b, null, e("mmbr_status.tooltip.i18n")))
                },
                P = [{
                    key: "icon",
                    name: Object(x.b)("mmbr_status.header.icon"),
                    className: "icon"
                }, {
                    key: "name",
                    name: Object(x.b)("mmbr_status.header.status"),
                    className: "status_title"
                }, {
                    key: "i18nNames",
                    name: a.a.createElement(L, null),
                    className: "title_lang"
                }],
                T = n(2096),
                M = n(142),
                F = n(216),
                K = Object(r.createContext)([]);
            var B = function(e) {
                var t = e.children,
                    n = Object(F.c)((function() {
                        return c.f.getIconURLs()
                    }), [], {
                        default: []
                    });
                return a.a.createElement(K.Provider, {
                    value: n
                }, t)
            };

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return z(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? z(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var J = function(e) {
                    var t = e.value,
                        n = e.title,
                        i = void 0 === n ? "" : n,
                        o = e.isEditable,
                        u = e.onChange,
                        c = e.disabled,
                        l = $(Object(r.useState)(!1), 2),
                        s = l[0],
                        m = l[1],
                        f = Object(r.useContext)(K),
                        b = Object(M.d)((function(e) {
                            e.stopPropagation(), m(!1)
                        }));
                    return a.a.createElement("div", {
                        className: "lw_td icon",
                        title: i
                    }, o ? a.a.createElement("div", {
                        className: "icon_selector_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_icon_selector",
                        onMouseDown: function() {
                            c || m(!0)
                        }
                    }, a.a.createElement("img", {
                        src: t,
                        alt: ""
                    })), s && a.a.createElement("div", {
                        className: "ly_icon_list",
                        ref: b
                    }, a.a.createElement("ul", null, f.map((function(e) {
                        return a.a.createElement("li", null, a.a.createElement("button", {
                            type: "button",
                            onClick: function() {
                                return u(e), void m(!1)
                            }
                        }, a.a.createElement("img", {
                            src: e,
                            alt: ""
                        })))
                    }))))) : a.a.createElement("img", {
                        src: t,
                        alt: ""
                    }))
                },
                q = function(e) {
                    var t = e.index,
                        n = e.data,
                        r = e.languages,
                        i = e.isEditable,
                        o = e.onChange,
                        c = e.disabled,
                        l = e.children,
                        s = Object(u.a)().t;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "lw_td idx",
                        title: s("ple.lbl.order")
                    }, t + 1), a.a.createElement(J, {
                        value: n.iconUrl,
                        isEditable: i,
                        onChange: function(e) {
                            return o(Object.assign(Object.assign({}, n), {
                                iconUrl: e
                            }))
                        },
                        disabled: c,
                        title: s("mmbr_status.header.icon")
                    }), a.a.createElement(T.b, {
                        data: {
                            value: n.name,
                            modified: n.modified,
                            error: n.error
                        },
                        isEditable: i,
                        onChange: function(e) {
                            var t = e.value,
                                r = e.modified;
                            o(Object.assign(Object.assign({}, n), {
                                name: t,
                                modified: r
                            }))
                        },
                        placeholder: s("mmbr_status.placeholder.status"),
                        title: s("mmbr_status.header.status"),
                        className: "status_title",
                        maxLength: 20,
                        disabled: c
                    }), a.a.createElement(T.a, {
                        data: n.i18nNames,
                        isEditable: i,
                        onChange: function(e) {
                            o(Object.assign(Object.assign({}, n), {
                                i18nNames: e
                            }))
                        },
                        languages: r,
                        maxLength: 20,
                        disabled: c
                    }), a.a.createElement("div", {
                        className: "lw_td manage",
                        title: s("ple.lbl.manage")
                    }, l))
                },
                G = function(e) {
                    var t = e.index,
                        n = e.data,
                        r = e.languages,
                        i = e.isLast,
                        o = Object(u.a)().t;
                    return a.a.createElement(q, {
                        data: n,
                        isEditable: !1,
                        index: t,
                        languages: r,
                        onChange: function() {},
                        disabled: !0
                    }, a.a.createElement(N.b, {
                        className: "fail",
                        direction: i ? "right_bottom" : "right_top"
                    }, o("mmbr_status.tooltip.sync")))
                },
                H = function(e) {
                    var t = e.index,
                        n = e.data,
                        r = e.languages,
                        i = e.isEditable,
                        o = e.onChange,
                        c = e.onDelete,
                        l = e.isLast,
                        s = Object(u.a)().t;
                    return n.editable ? a.a.createElement(q, {
                        data: n,
                        isEditable: i,
                        index: t,
                        languages: r,
                        onChange: o
                    }, i ? a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return c(n)
                        }
                    }, s("mmbr.selected.delete")) : a.a.createElement(a.a.Fragment, null)) : a.a.createElement(G, {
                        index: t,
                        data: n,
                        languages: r,
                        isLast: l
                    })
                },
                V = function(e) {
                    var t = e.index,
                        n = e.data,
                        r = e.languages,
                        i = e.isEditable,
                        o = e.onChange,
                        c = e.onDelete,
                        l = e.isLast,
                        s = Object(u.a)().t,
                        m = Object(y.e)().data.region,
                        f = r.length > 0 ? function(e) {
                            switch (e) {
                                case "kr":
                                    return ["ko_KR", "en_US", "ja_JP", "zh_CN", "zh_TW"];
                                case "jp":
                                default:
                                    return ["ja_JP", "en_US", "ko_KR", "zh_CN", "zh_TW"]
                            }
                        }(m) : r;
                    return n.editable ? a.a.createElement(q, {
                        data: n,
                        isEditable: i,
                        index: t,
                        languages: f,
                        onChange: o,
                        disabled: !0
                    }, i ? a.a.createElement(a.a.Fragment, null, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "toggle-default-status-".concat(t),
                        checked: !n.unused,
                        onChange: function() {
                            n.unused ? o(Object.assign(Object.assign({}, n), {
                                unused: !1
                            })) : c(n)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "toggle-default-status-".concat(t)
                    }, s("lbl.admin_log_use"))) : n.unused ? s("common.notuse") : s("common.use")) : a.a.createElement(G, {
                        index: t,
                        data: n,
                        languages: f,
                        isLast: l
                    })
                },
                W = function(e) {
                    var t = e.index,
                        n = e.data,
                        r = e.languages,
                        i = e.isEditable,
                        o = e.onChange,
                        u = e.onDelete,
                        c = e.isLast;
                    return k(n) ? a.a.createElement(V, {
                        index: t,
                        data: n,
                        languages: r,
                        isEditable: i,
                        onChange: o,
                        onDelete: u,
                        isLast: c
                    }) : a.a.createElement(H, {
                        index: t,
                        data: n,
                        languages: r,
                        isEditable: i,
                        onChange: o,
                        onDelete: u,
                        isLast: c
                    })
                };

            function Y(e) {
                return function(e) {
                    if (Array.isArray(e)) return Z(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || X(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || X(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                if (e) {
                    if ("string" == typeof e) return Z(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Z(e, t) : void 0
                }
            }

            function Z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ee = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, i) {
                    function o(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function u(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(o, u)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };

            function te() {
                var e, t = this,
                    n = Object(u.a)().t,
                    i = Object(y.e)().data.multiLanguage,
                    f = Object(E.a)().isFreePlan,
                    w = Q(Object(r.useState)(), 2),
                    S = w[0],
                    x = w[1],
                    N = Q(Object(g.a)(S), 3),
                    L = N[0],
                    T = N[1],
                    M = N[2],
                    F = !(!L.added && !L.removed),
                    K = Q(Object(r.useState)(!1), 2),
                    $ = K[0],
                    z = K[1],
                    J = Q(Object(r.useState)(!0), 2),
                    q = J[0],
                    G = J[1],
                    H = Q(Object(r.useState)(!1), 2),
                    V = H[0],
                    X = H[1],
                    Z = Object(r.useRef)(),
                    te = (null !== (e = null == S ? void 0 : S.length) && void 0 !== e ? e : 0) < 10,
                    ne = Object(r.useMemo)((function() {
                        var e = i.languages;
                        return i.useI18nLanguages ? e : []
                    }), [i]),
                    re = Object(r.useMemo)((function() {
                        return 0 === ne.length ? P.map((function(e) {
                            return "i18nNames" === e.key ? Object.assign(Object.assign({}, e), {
                                isBlind: !0
                            }) : e
                        })) : P
                    }), [ne]),
                    ae = Object(r.useMemo)((function() {
                        return {
                            iconUrl: "https://static.worksmobile.net/static/wm/settings/profile_state/ic-16-vacation.png",
                            name: "",
                            isDefault: !1,
                            i18nNames: ne.map((function(e) {
                                return {
                                    language: e,
                                    name: ""
                                }
                            })),
                            editable: !0
                        }
                    }), [ne]),
                    ie = function(e) {
                        return ee(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n, r;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, c.f.getStatusList();
                                    case 2:
                                        n = t.sent, r = n.useStatus ? C(n.statuses, ne, e) : null, x(r), T(r);
                                    case 6:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                Object(r.useEffect)((function() {
                    ee(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, c.f.getDomainSyncConfigs();
                                case 2:
                                    return t = e.sent, n = t.profileStatusSync, G(n), e.next = 7, ie(n);
                                case 7:
                                    z(!0);
                                case 8:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }), []);
                var oe = function() {
                    return ee(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!F) {
                                        e.next = 3;
                                        break
                                    }
                                    return e.next = 3, Object(j.a)();
                                case 3:
                                    x(M), X(!1);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };
                return a.a.createElement(h.c, {
                    breadcrumbs: [{
                        label: n("gnb.mmbr")
                    }],
                    banners: [].concat(Y(q && $ ? [l.b.ORGUNIT_SYNC_STRICT] : []), Y(f("member") ? [l.b.BLOCK_FREE_PLAN] : []))
                }, a.a.createElement(v.b, null, a.a.createElement(h.b, {
                    className: "member",
                    bodyClassName: o()({
                        ui_freeplus: f("member")
                    }),
                    taskClassName: o()({
                        ui_freeplus: f("member")
                    }),
                    title: n("lnb.mmbr.status"),
                    guide: "/adm-mbrstatus-qm",
                    titleTask: !q && (V ? a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: oe
                    }, n("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return ee(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r, a, i, o, u, l, s, f = this;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (s = function(e) {
                                                    return ee(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                        return regeneratorRuntime.wrap((function(t) {
                                                            for (;;) switch (t.prev = t.next) {
                                                                case 0:
                                                                    return t.next = 2, Object(p.c)((function(e, t) {
                                                                        return {
                                                                            title: n("common.alert.confirmsave.tit"),
                                                                            description: n("common.alert.confirmsave.desc.five"),
                                                                            onConfirm: e,
                                                                            onCancel: t
                                                                        }
                                                                    }));
                                                                case 2:
                                                                    return t.abrupt("return", c.f.setStatusList(e));
                                                                case 3:
                                                                case "end":
                                                                    return t.stop()
                                                            }
                                                        }), t)
                                                    })))
                                                }, e.prev = 1, S) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.next = 5, s({
                                                useStatus: !1
                                            });
                                        case 5:
                                            Z.current = void 0, e.next = 16;
                                            break;
                                        case 8:
                                            return x((function(e) {
                                                return e && Object(d.b)(e)
                                            })), e.next = 11, Object(d.f)(S);
                                        case 11:
                                            return e.next = 13, Object(d.a)(S.filter((function(e) {
                                                return !e.isDefault
                                            })), null != M ? M : [], (function(e) {
                                                return c.f.countStatusMembers(e)
                                            }), (function(e, t) {
                                                return ee(f, void 0, void 0, regeneratorRuntime.mark((function r() {
                                                    return regeneratorRuntime.wrap((function(r) {
                                                        for (;;) switch (r.prev = r.next) {
                                                            case 0:
                                                                return r.next = 2, Object(p.a)((function(r, a) {
                                                                    return {
                                                                        title: n("mmbr_status.alert.edit.title", {
                                                                            names: e,
                                                                            n: t,
                                                                            interpolation: {
                                                                                escapeValue: !0
                                                                            }
                                                                        }),
                                                                        description: n("mmbr_status.alert.edit.description"),
                                                                        onCancel: a
                                                                    }
                                                                }));
                                                            case 2:
                                                            case "end":
                                                                return r.stop()
                                                        }
                                                    }), r)
                                                })))
                                            }), (function(e) {
                                                var t = null == M ? void 0 : M.find((function(t) {
                                                    return t.id === e.id
                                                }));
                                                return !!t && ((null == t ? void 0 : t.iconUrl) !== e.iconUrl || k(t) && k(e) && t.unused !== e.unused)
                                            }));
                                        case 13:
                                            return e.next = 15, s(D(S));
                                        case 15:
                                            S.some((function(e) {
                                                return !e.id
                                            })) ? ie(q) : x((function(e) {
                                                return e && Object(d.c)(e)
                                            }));
                                        case 16:
                                            Object(O.a)(n("common.toast.saved")), X(!1), T(), e.next = 33;
                                            break;
                                        case 21:
                                            if (e.prev = 21, e.t0 = e.catch(1), !(e.t0 instanceof m.a)) {
                                                e.next = 31;
                                                break
                                            }
                                            return r = e.t0, a = R(e.t0.type), r.message = a, e.next = 29, Object(p.a)({
                                                title: a
                                            });
                                        case 29:
                                            return x((function(e) {
                                                return e ? Object(d.e)(r, e) : e
                                            })), e.abrupt("return");
                                        case 31:
                                            (i = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data.code) && (o = I(i), u = o.title, l = o.description, Object(p.a)({
                                                title: u,
                                                description: l
                                            }));
                                        case 33:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, 21]
                                ])
                            })))
                        }
                    }, n("common.save"))) : (null == S ? void 0 : S.length) && a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            X(!0)
                        }
                    }, n("common.modify"))),
                    onLeave: function(e) {
                        return ee(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, oe();
                                    case 2:
                                        return t.abrupt("return", e());
                                    case 3:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, void 0 !== S && a.a.createElement(B, null, a.a.createElement(s.a, {
                    data: S,
                    onChange: x,
                    isEditable: V,
                    ListHeader: b,
                    ItemRow: W,
                    headers: re,
                    languages: ne,
                    onCheckDeletable: function(e) {
                        return ee(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var r, a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (S) {
                                            t.next = 2;
                                            break
                                        }
                                        return t.abrupt("return", !1);
                                    case 2:
                                        if (1 !== S.reduce((function(e, t) {
                                                return t.isDefault && t.unused ? e : e + 1
                                            }), 0)) {
                                            t.next = 7;
                                            break
                                        }
                                        return t.next = 6, Object(p.a)({
                                            title: n("mmbr_status.alert.delete2.title")
                                        });
                                    case 6:
                                        return t.abrupt("return", !1);
                                    case 7:
                                        if (!e.id) {
                                            t.next = 13;
                                            break
                                        }
                                        return t.next = 10, c.f.countStatusMembers(e.id);
                                    case 10:
                                        t.t0 = t.sent, t.next = 14;
                                        break;
                                    case 13:
                                        t.t0 = 0;
                                    case 14:
                                        if (!((r = t.t0) > 0)) {
                                            t.next = 18;
                                            break
                                        }
                                        return t.next = 18, Object(p.a)((function(t, a) {
                                            return {
                                                title: e.isDefault ? n("mmbr_status.alert.disable.title", {
                                                    name: e.name
                                                }) : n("mmbr_status.alert.delete1.title"),
                                                description: n("mmbr_status.alert.delete1.description", {
                                                    totalMembers: r
                                                }),
                                                onCancel: a
                                            }
                                        }));
                                    case 18:
                                        if (!e.isDefault) {
                                            t.next = 22;
                                            break
                                        }
                                        return a = Object(d.d)(e), x(S.map((function(e) {
                                            return a === Object(d.d)(e) ? Object.assign(Object.assign({}, e), {
                                                unused: !0
                                            }) : e
                                        }))), t.abrupt("return", !1);
                                    case 22:
                                        return t.abrupt("return", !0);
                                    case 23:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    onChangeUsageStatus: function(e) {
                        return ee(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var r, a, i;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!e) {
                                            t.next = 9;
                                            break
                                        }
                                        return t.next = 3, c.f.getDefaultStatusList();
                                    case 3:
                                        return a = t.sent, i = a.statuses, x(null !== (r = Z.current) && void 0 !== r ? r : A(i)), X(!0), T(null), t.abrupt("return");
                                    case 9:
                                        if (!S) {
                                            t.next = 13;
                                            break
                                        }
                                        return t.next = 12, Object(p.a)((function(e, t) {
                                            return {
                                                title: n("mmbr_status.alert.notused.title"),
                                                description: n("mmbr_status.alert.notused.description"),
                                                onCancel: t
                                            }
                                        }));
                                    case 12:
                                        Z.current = S;
                                    case 13:
                                        x(null);
                                    case 14:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    EmptyView: _,
                    isUsable: !q,
                    newItem: ae,
                    canAddItem: te,
                    toggleLabel: a.a.createElement(U, null),
                    addLabel: n("mmbr_status.add"),
                    footer: V && n("mmbr_status.footer")
                })))))
            }
        }
    }
]);
//# sourceMappingURL=1263.c4587a5face7f280666a.js.map