(window.webpackJsonp = window.webpackJsonp || []).push([
    [1185], {
        1700: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return b
            })), a.d(t, "c", (function() {
                return y
            })), a.d(t, "e", (function() {
                return S
            })), a.d(t, "d", (function() {
                return A.a
            })), a.d(t, "b", (function() {
                return T.a
            }));
            var n = a(0),
                r = a.n(n),
                o = a(214),
                i = a(21),
                c = a.n(i),
                l = a(45),
                u = a(139),
                s = a(1692),
                m = a(1699),
                d = a(142);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var b = function(e) {
                    var t = e.type,
                        a = e.isHoverEnabled,
                        i = e.direction,
                        p = e.message,
                        b = e.children,
                        v = Object(u.a)().t,
                        E = Object(m.c)(),
                        y = f(Object(n.useState)(!1), 2),
                        g = y[0],
                        h = y[1],
                        _ = Object(n.useRef)(null),
                        N = Object(n.useRef)(!1),
                        O = function() {
                            N.current = !1, setTimeout((function() {
                                N.current || h(!1)
                            }), 100)
                        },
                        S = l.isMobile ? {
                            onClick: function() {
                                h((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                N.current = !0, h(!0)
                            },
                            onMouseLeave: O
                        };
                    return Object(d.e)(_, O), a ? r.a.createElement("div", Object.assign({
                        ref: _,
                        className: c()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, S), b, g && r.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(i)
                    }, "freeplan" === t ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), r.a.createElement(o.b, {
                        onClick: E
                    }, v("tooltip.fr02"))) : p && r.a.createElement("p", {
                        className: "msg"
                    }, p))) : r.a.createElement(r.a.Fragment, null, b)
                },
                v = function(e, t) {
                    var a = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (a[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (a[n[r]] = e[n[r]])
                    }
                    return a
                },
                E = function(e) {
                    var t = e.children,
                        a = e.className;
                    return r.a.createElement("div", {
                        className: a
                    }, t)
                },
                y = function(e) {
                    var t = e.children,
                        a = e.open,
                        o = e.desc,
                        i = e.close,
                        c = e.Tag,
                        l = void 0 === c ? E : c,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        d = e.shouldShow,
                        f = void 0 !== d && d,
                        p = e.iconClassName,
                        b = void 0 === p ? "ico_help" : p,
                        y = e.iconDesc,
                        g = void 0 === y ? "help" : y,
                        h = e.style,
                        _ = void 0 === h ? {} : h,
                        N = v(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        O = Object(u.a)().t,
                        S = n.Fragment === l ? {} : {
                            className: m
                        },
                        A = Object(n.useRef)(null),
                        T = Object(n.useRef)(null),
                        I = Object(n.useCallback)((function(e) {
                            A.current && A.current.contains(e.target) || T.current && T.current.contains(e.target) || i()
                        }), []);
                    return Object(n.useEffect)((function() {
                        return document.body.addEventListener("click", I),
                            function() {
                                document.body.removeEventListener("click", I)
                            }
                    }), []), r.a.createElement(l, Object.assign({}, S), r.a.createElement("a", Object.assign({
                        href: "#",
                        className: b
                    }, N, {
                        ref: A
                    }), g), t, f && r.a.createElement("div", {
                        className: "ly_tooltip",
                        style: _,
                        ref: T
                    }, r.a.createElement("div", {
                        className: "msg",
                        onClick: a
                    }, o), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: N.onClose
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, O("common.closetooltip.label.btn")))))
                };

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function h(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function _(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != g(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return O(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? O(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function S() {
                var e = N(Object(n.useState)(!1), 2),
                    t = e[0],
                    a = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? h(Object(a), !0).forEach((function(t) {
                            _(e, t, a[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : h(Object(a)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                        }))
                    }
                    return e
                }({
                    shouldShow: t
                }, {
                    onClose: function(e) {
                        e.preventDefault(), a(!1)
                    },
                    open: function() {
                        a(!0)
                    },
                    close: function() {
                        a(!1)
                    },
                    onClick: function(e) {
                        e.preventDefault(), a((function(e) {
                            return !e
                        }))
                    }
                })
            }
            var A = a(1701),
                T = a(1705)
        },
        1701: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return p
            }));
            var n = a(0),
                r = a.n(n),
                o = a(21),
                i = a.n(o),
                c = a(12),
                l = a.n(c),
                u = a(139),
                s = a(142),
                m = a(37);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function p(e) {
                var t = e.children,
                    a = e.direction,
                    o = e.useCloseButton,
                    c = void 0 !== o && o,
                    l = e.className,
                    f = void 0 === l ? "" : l,
                    p = e.isDisabled,
                    b = void 0 !== p && p,
                    v = e.initialOpened,
                    E = void 0 !== v && v,
                    y = e.onToggle,
                    g = void 0 === y ? function() {} : y,
                    h = Object(u.a)().t,
                    _ = d(Object(n.useState)(E), 2),
                    N = _[0],
                    O = _[1],
                    S = Object(n.useRef)(),
                    A = Object(s.d)((function(e) {
                        var t = e.target;
                        S.current.contains(t) || O(!1)
                    }));
                return Object(n.useEffect)((function() {
                    g(N)
                }), [N]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: N
                    }, f),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !b && O((function(e) {
                            return !e
                        }))
                    })),
                    style: b ? {
                        cursor: "default"
                    } : null,
                    ref: S
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("common.help"))), N && r.a.createElement("div", {
                    className: i()("ly_tooltip", {
                        direction_top: "top" === a,
                        arr_right_top: "right_top" === a,
                        arr_right_bottom: "right_bottom" === a,
                        arr_left_bottom: "bottom" === a
                    }),
                    ref: A,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, c && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return O(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("common.closetooltip.label.btn")))))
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
        1707: function(e, t, a) {
            "use strict";
            a.d(t, "c", (function() {
                return d
            })), a.d(t, "d", (function() {
                return f
            })), a.d(t, "b", (function() {
                return p
            })), a.d(t, "g", (function() {
                return b
            })), a.d(t, "e", (function() {
                return v
            })), a.d(t, "h", (function() {
                return E
            })), a.d(t, "a", (function() {
                return y
            })), a.d(t, "f", (function() {
                return g
            }));
            var n, r, o, i, c = a(10),
                l = a(4),
                u = a(217);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != s(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != s(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == s(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var d = (m(n = {}, u.a.core.productGroupId, c.a.t("gsaas.product.collabo")), m(n, l.f.COR_FR, c.a.t("gsaas.product.collabo")), m(n, l.f.COR_LT, c.a.t("gsaas.product.collabo")), m(n, l.f.COR_STD, c.a.t("gsaas.product.collabo")), m(n, l.f.COR_STD_P, c.a.t("gsaas.product.collabo")), m(n, l.f.COR_T, c.a.t("gsaas.product.collabo")), m(n, u.a.drive.productGroupId, c.a.t("gsaas.product.drive")), m(n, l.f.DRV_LT, c.a.t("gsaas.product.drive")), m(n, l.f.DRV_STD, c.a.t("gsaas.product.drive")), m(n, l.f.DRV_STD_P, c.a.t("gsaas.product.drive")), m(n, l.f.DRV_T, c.a.t("gsaas.product.drive")), m(n, u.a.clovaNote.productGroupId, c.a.t("product.clovanote")), m(n, l.f.CNT_LT, c.a.t("product.clovanote")), m(n, l.f.CNT_TM, c.a.t("product.clovanote")), m(n, l.f.CNT_BZ, c.a.t("product.clovanote")), m(n, l.f.CNT_BZP, c.a.t("product.clovanote")), m(n, l.f.CNT_ENT, c.a.t("product.clovanote")), m(n, l.f.CNT_T, c.a.t("product.clovanote")), m(n, u.a.approval.productGroupId, c.a.t("gsaas.category.support")), m(n, l.f.APP_STD, c.a.t("gsaas.category.support")), m(n, l.f.APP_T, c.a.t("gsaas.category.support")), m(n, u.a.attendance.productGroupId, c.a.t("gsaas.category.support")), m(n, l.f.ATT_STD, c.a.t("gsaas.category.support")), m(n, l.f.ATT_T, c.a.t("gsaas.category.support")), m(n, u.a.payroll.productGroupId, c.a.t("gsaas.category.support")), m(n, l.f.PAY_STD, c.a.t("gsaas.category.support")), m(n, l.f.PAY_T, c.a.t("gsaas.category.support")), m(n, u.a.finance.productGroupId, c.a.t("gsaas.category.support")), m(n, l.f.FIN_STD, c.a.t("gsaas.category.support")), m(n, l.f.FIN_T, c.a.t("gsaas.category.support")), m(n, u.a.storage.productGroupId, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_1T, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_5T, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_10T, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_25T, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_50T, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_100T, c.a.t("gsaas.product.sstg")), m(n, l.f.STG_500T, c.a.t("gsaas.product.sstg")), m(n, u.a.lineWorks.productGroupId, c.a.t("gsaas.product.lw")), m(n, l.f.WORKS_FREE, c.a.t("gsaas.product.lw")), m(n, l.f.WORKS_STANDARD, c.a.t("gsaas.product.lw")), m(n, l.f.WORKS_STANDARD_TRIAL, c.a.t("gsaas.product.lw")), m(n, l.f.WORKS_ADVANCED, c.a.t("gsaas.product.lw")), m(n, l.f.WORKS_ADVANCED_TRIAL, c.a.t("gsaas.product.lw")), m(n, u.a.roger.productGroupId, c.a.t("gsaas.product.roger")), m(n, l.f.ROGER_FREE, c.a.t("gsaas.product.roger")), m(n, l.f.ROGER_STANDARD, c.a.t("gsaas.product.roger")), m(n, l.f.ROGER_STANDARD_TRIAL, c.a.t("gsaas.product.roger")), m(n, l.f.ROGER_ADVANCED, c.a.t("gsaas.product.roger")), m(n, l.f.ROGER_ADVANCED_TRIAL, c.a.t("gsaas.product.roger")), m(n, u.a.aiNote.productGroupId, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_FREE, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_SOLO, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_SOLO_TRIAL, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_TEAM, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_TEAM_TRIAL, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_BUSINESS, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_BUSINESS_TRIAL, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_ENTERPRISE, c.a.t("gsaas.product.ainote")), m(n, l.f.AINOTE_ENTERPRISE_TRIAL, c.a.t("gsaas.product.ainote")), n),
                f = (m(r = {}, u.a.core.productGroupId, c.a.t("gsaas.product.collabo")), m(r, l.f.COR_FR, c.a.t("gsaas.product.collabo")), m(r, l.f.COR_LT, c.a.t("gsaas.product.collabo")), m(r, l.f.COR_STD, c.a.t("gsaas.product.collabo")), m(r, l.f.COR_STD_P, c.a.t("gsaas.product.collabo")), m(r, l.f.COR_T, c.a.t("gsaas.product.collabo")), m(r, u.a.drive.productGroupId, c.a.t("gsaas.product.drive")), m(r, l.f.DRV_LT, c.a.t("gsaas.product.drive")), m(r, l.f.DRV_STD, c.a.t("gsaas.product.drive")), m(r, l.f.DRV_STD_P, c.a.t("gsaas.product.drive")), m(r, l.f.DRV_T, c.a.t("gsaas.product.drive")), m(r, u.a.clovaNote.productGroupId, c.a.t("product.clovanote")), m(r, l.f.CNT_LT, c.a.t("product.clovanote")), m(r, l.f.CNT_TM, c.a.t("product.clovanote")), m(r, l.f.CNT_BZ, c.a.t("product.clovanote")), m(r, l.f.CNT_BZP, c.a.t("product.clovanote")), m(r, l.f.CNT_ENT, c.a.t("product.clovanote")), m(r, l.f.CNT_T, c.a.t("product.clovanote")), m(r, u.a.approval.productGroupId, c.a.t("gsaas.product.approval")), m(r, l.f.APP_STD, c.a.t("gsaas.product.approval")), m(r, l.f.APP_T, c.a.t("gsaas.product.approval")), m(r, u.a.attendance.productGroupId, c.a.t("gsaas.product.attendance")), m(r, l.f.ATT_STD, c.a.t("gsaas.product.attendance")), m(r, l.f.ATT_T, c.a.t("gsaas.product.attendance")), m(r, u.a.payroll.productGroupId, c.a.t("gsaas.product.payroll")), m(r, l.f.PAY_STD, c.a.t("gsaas.product.payroll")), m(r, l.f.PAY_T, c.a.t("gsaas.product.payroll")), m(r, u.a.finance.productGroupId, c.a.t("gsaas.product.finance")), m(r, l.f.FIN_STD, c.a.t("gsaas.product.finance")), m(r, l.f.FIN_T, c.a.t("gsaas.product.finance")), m(r, u.a.storage.productGroupId, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_1T, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_5T, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_10T, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_25T, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_50T, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_100T, c.a.t("gsaas.product.sstg")), m(r, l.f.STG_500T, c.a.t("gsaas.product.sstg")), m(r, u.a.lineWorks.productGroupId, c.a.t("gsaas.product.lw")), m(r, l.f.WORKS_FREE, c.a.t("gsaas.product.lw")), m(r, l.f.WORKS_STANDARD, c.a.t("gsaas.product.lw")), m(r, l.f.WORKS_STANDARD_TRIAL, c.a.t("gsaas.product.lw")), m(r, l.f.WORKS_ADVANCED, c.a.t("gsaas.product.lw")), m(r, l.f.WORKS_ADVANCED_TRIAL, c.a.t("gsaas.product.lw")), m(r, u.a.roger.productGroupId, c.a.t("gsaas.product.roger")), m(r, l.f.ROGER_FREE, c.a.t("gsaas.product.roger")), m(r, l.f.ROGER_STANDARD, c.a.t("gsaas.product.roger")), m(r, l.f.ROGER_STANDARD_TRIAL, c.a.t("gsaas.product.roger")), m(r, l.f.ROGER_ADVANCED, c.a.t("gsaas.product.roger")), m(r, l.f.ROGER_ADVANCED_TRIAL, c.a.t("gsaas.product.roger")), m(r, u.a.aiNote.productGroupId, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_FREE, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_SOLO, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_SOLO_TRIAL, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_TEAM, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_TEAM_TRIAL, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_BUSINESS, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_BUSINESS_TRIAL, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_ENTERPRISE, c.a.t("gsaas.product.ainote")), m(r, l.f.AINOTE_ENTERPRISE_TRIAL, c.a.t("gsaas.product.ainote")), r),
                p = (m(o = {}, l.f.COR_FR, c.a.t("gsaas.plan.free")), m(o, l.f.COR_LT, c.a.t("gsaas.plan.lite")), m(o, l.f.COR_STD, c.a.t("gsaas.plan.standard")), m(o, l.f.COR_STD_P, c.a.t("gsaas.plan.standardPlus")), m(o, l.f.COR_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.DRV_LT, c.a.t("gsaas.plan.lite")), m(o, l.f.DRV_STD, c.a.t("gsaas.plan.standard")), m(o, l.f.DRV_STD_P, c.a.t("gsaas.plan.standardPlus")), m(o, l.f.DRV_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.CNT_LT, c.a.t("gsaas.plan.lite")), m(o, l.f.CNT_TM, c.a.t("gsaas.plan.team")), m(o, l.f.CNT_BZ, c.a.t("gsaas.plan.business")), m(o, l.f.CNT_BZP, c.a.t("clovanote.product.plan.bizplus")), m(o, l.f.CNT_ENT, c.a.t("gsaas.plan.enterprise")), m(o, l.f.CNT_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.APP_STD, c.a.t("gsaas.product.approval")), m(o, l.f.APP_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.ATT_STD, c.a.t("gsaas.product.attendance")), m(o, l.f.ATT_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.PAY_STD, c.a.t("gsaas.product.payroll")), m(o, l.f.PAY_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.FIN_STD, c.a.t("gsaas.product.finance")), m(o, l.f.FIN_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), m(o, l.f.STG_1T, "1TB"), m(o, l.f.STG_5T, "5TB"), m(o, l.f.STG_10T, "10TB"), m(o, l.f.STG_25T, "25TB"), m(o, l.f.STG_50T, "50TB"), m(o, l.f.STG_100T, "100TB"), m(o, l.f.STG_500T, "500TB"), m(o, l.f.WORKS_FREE, c.a.t("pay.word.item.free.extension")), m(o, l.f.WORKS_STANDARD, c.a.t("pay.word.item.standard.extension")), m(o, l.f.WORKS_STANDARD_TRIAL, c.a.t("pay.word.item.standard.extension")), m(o, l.f.WORKS_ADVANCED, c.a.t("pay.word.item.advanced.extension")), m(o, l.f.WORKS_ADVANCED_TRIAL, c.a.t("pay.word.item.advanced.extension")), m(o, l.f.ROGER_FREE, c.a.t("pay.word.item.free.extension")), m(o, l.f.ROGER_STANDARD, c.a.t("pay.word.item.standard.extension")), m(o, l.f.ROGER_STANDARD_TRIAL, c.a.t("pay.word.item.standard.extension")), m(o, l.f.ROGER_ADVANCED, c.a.t("pay.word.item.advanced.extension")), m(o, l.f.ROGER_ADVANCED_TRIAL, c.a.t("pay.word.item.advanced.extension")), m(o, l.f.AINOTE_FREE, c.a.t("ainote.free.plan.name")), m(o, l.f.AINOTE_SOLO, c.a.t("ainote.solo.plan.name")), m(o, l.f.AINOTE_SOLO_TRIAL, c.a.t("ainote.solo.plan.name")), m(o, l.f.AINOTE_TEAM, c.a.t("ainote.team.plan.name")), m(o, l.f.AINOTE_TEAM_TRIAL, c.a.t("ainote.team.plan.name")), m(o, l.f.AINOTE_BUSINESS, c.a.t("ainote.business.plan.name")), m(o, l.f.AINOTE_BUSINESS_TRIAL, c.a.t("ainote.business.plan.name")), m(o, l.f.AINOTE_ENTERPRISE, c.a.t("ainote.enterprise.plan.name")), m(o, l.f.AINOTE_ENTERPRISE_TRIAL, c.a.t("ainote.enterprise.plan.name")), o),
                b = function(e) {
                    switch (e) {
                        case l.g.BUSINESS_CONTACT_250K:
                            return 25;
                        case l.g.BUSINESS_CONTACT_500K:
                            return 50;
                        case l.g.BUSINESS_CONTACT_1500K:
                            return 150;
                        case l.g.BUSINESS_CONTACT_5000K:
                            return 500;
                        case l.g.SHARED_STORAGE_1TB:
                            return 1;
                        case l.g.SHARED_STORAGE_5TB:
                            return 5;
                        case l.g.SHARED_STORAGE_10TB:
                            return 10;
                        case l.g.SHARED_STORAGE_25TB:
                            return 25;
                        case l.g.SHARED_STORAGE_50TB:
                            return 50;
                        case l.g.SHARED_STORAGE_100TB:
                            return 100;
                        case l.g.SHARED_STORAGE_500TB:
                            return 500;
                        default:
                            return 0
                    }
                },
                v = function(e) {
                    var t;
                    switch (e) {
                        case l.g.BUSINESS_CONTACT_250K:
                        case l.g.BUSINESS_CONTACT_500K:
                        case l.g.BUSINESS_CONTACT_1500K:
                        case l.g.BUSINESS_CONTACT_5000K:
                            t = b(e);
                            break;
                        default:
                            return ""
                    }
                    return c.a.t("usagestatus.product.renewal.layer.done.info.contact", {
                        maxnum: t
                    })
                },
                E = function(e) {
                    var t;
                    switch (e) {
                        case l.g.SHARED_STORAGE_1TB:
                        case l.g.SHARED_STORAGE_5TB:
                        case l.g.SHARED_STORAGE_10TB:
                        case l.g.SHARED_STORAGE_25TB:
                        case l.g.SHARED_STORAGE_50TB:
                        case l.g.SHARED_STORAGE_100TB:
                        case l.g.SHARED_STORAGE_500TB:
                            t = b(e);
                            break;
                        default:
                            return ""
                    }
                    return c.a.t("pay.usagestatus.option.sharedstorage.desc_2", {
                        N: t
                    })
                },
                y = (m(i = {}, l.g.ACV400, c.a.t("gsaas.option.arcMessage")), m(i, l.g.ACV401, c.a.t("gsaas.option.arcMessage")), m(i, l.g.ACV500, c.a.t("gsaas.option.arcMail")), m(i, l.g.ACV501, c.a.t("gsaas.option.arcMail")), m(i, l.g.OCE101, c.a.t("gsaas.option.coedit")), m(i, l.g.OCE201, c.a.t("gsaas.option.coedit")), m(i, l.g.TXI01, c.a.t("gsaas.option.taxInvoice")), m(i, l.g.PLG00, c.a.t("gsaas.option.pledge")), m(i, l.g.PLG01, c.a.t("gsaas.option.pledge")), m(i, l.g.RSV00, c.a.t("gsaas.option.reservation")), m(i, l.g.RSV01, c.a.t("gsaas.option.reservation")), m(i, l.g.COC00, c.a.t("gsaas.option.corpCard")), m(i, l.g.COC01, c.a.t("gsaas.option.corpCard")), m(i, l.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, c.a.t("clovanote.option.onetime")), m(i, l.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, c.a.t("clovanote.option.monthly")), m(i, l.g.MESSAGE_ARCHIVING, c.a.t("pay.option.message-archive.lbl")), m(i, l.g.MAIL_ARCHIVING, c.a.t("pay.option.mail-archive.lbl")), m(i, l.g.DRIVE, c.a.t("pay.option.drive.lbl")), m(i, l.g.DRIVE_PLUS_STANDARD, c.a.t("gsaas.option.drivePlus")), m(i, l.g.DRIVE_PLUS_ADVANCED, c.a.t("gsaas.option.drivePlus")), m(i, l.g.CSTALK_S, c.a.t("cxtalk.product.name.s")), m(i, l.g.CSTALK_M, c.a.t("cxtalk.product.name.m")), m(i, l.g.CSTALK_L, c.a.t("cxtalk.product.name.l")), m(i, l.g.SHARED_STORAGE_1TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.SHARED_STORAGE_5TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.SHARED_STORAGE_10TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.SHARED_STORAGE_25TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.SHARED_STORAGE_50TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.SHARED_STORAGE_100TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.SHARED_STORAGE_500TB, c.a.t("pay.option.shared-storage.lbl")), m(i, l.g.BUSINESS_CONTACT_250K, c.a.t("pay.option.contact.lbl")), m(i, l.g.BUSINESS_CONTACT_500K, c.a.t("pay.option.contact.lbl")), m(i, l.g.BUSINESS_CONTACT_1500K, c.a.t("pay.option.contact.lbl")), m(i, l.g.BUSINESS_CONTACT_5000K, c.a.t("pay.option.contact.lbl")), m(i, l.g.TRANSITION_TIME_ADD_TYPE1_ONCE, c.a.t("ainote.option.onetime")), m(i, l.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, c.a.t("ainote.option.monthly")), m(i, l.g.TRANSITION_TIME_ADD_TYPE2_ONCE, c.a.t("ainote.option.montly.6000")), m(i, l.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY, c.a.t("ainote.option.once.6000")), i),
                g = function(e) {
                    switch (e) {
                        case l.g.SHARED_STORAGE_1TB:
                        case l.g.SHARED_STORAGE_5TB:
                        case l.g.SHARED_STORAGE_10TB:
                        case l.g.SHARED_STORAGE_25TB:
                        case l.g.SHARED_STORAGE_50TB:
                        case l.g.SHARED_STORAGE_100TB:
                        case l.g.SHARED_STORAGE_500TB:
                            return E(e);
                        case l.g.BUSINESS_CONTACT_250K:
                        case l.g.BUSINESS_CONTACT_500K:
                        case l.g.BUSINESS_CONTACT_1500K:
                        case l.g.BUSINESS_CONTACT_5000K:
                            return v(e);
                        default:
                            return ""
                    }
                }
        },
        1709: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return r
            })), a.d(t, "g", (function() {
                return o
            })), a.d(t, "c", (function() {
                return i
            })), a.d(t, "b", (function() {
                return l
            })), a.d(t, "d", (function() {
                return u
            })), a.d(t, "f", (function() {
                return s
            })), a.d(t, "e", (function() {
                return m
            }));
            var n = a(140),
                r = ["byte", "KB", "MB", "GB", "TB"];

            function o(e, t) {
                var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var o = r.findIndex((function(e) {
                        return e === a
                    })),
                    i = r.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, i - o)).toFixed(n)
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : l(c(t, e), a)
            }

            function c(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(a)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(a)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(a)).concat(t, "MB") : "".concat((e / 1024).toFixed(a)).concat(t, "KB")
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    a = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var r = Object.assign({}, a ? {
                    zone: a
                } : {});
                return n.DateTime.fromMillis(e, r).toFormat(t)
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? n.DateTime.fromISO(e).toFormat(t) : ""
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1736: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return l
            })), a.d(t, "d", (function() {
                return u
            })), a.d(t, "b", (function() {
                return s
            })), a.d(t, "c", (function() {
                return m
            }));
            var n, r = a(4),
                o = a(217);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != i(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var l = (c(n = {}, r.f.COR_FR, ["purchase.products.collabo.fr.desc1", "purchase.products.collabo.fr.desc2", "purchase.products.collabo.fr.desc3"]), c(n, r.f.COR_LT, ["purchase.products.collabo.bs.desc1", "purchase.products.collabo.bs.desc2", "purchase.products.collabo.bs.desc3"]), c(n, r.f.COR_STD, ["purchase.products.collabo.std.desc1", "purchase.products.collabo.std.desc2", "purchase.products.collabo.std.desc3", "purchase.products.collabo.std.desc4", "purchase.products.collabo.std.driveInclude"]), c(n, r.f.COR_STD_P, ["purchase.products.collabo.stdPlus.desc1", "purchase.products.collabo.stdPlus.desc2", "purchase.products.collabo.stdPlus.desc3", "purchase.products.collabo.stdPlus.desc4", "purchase.products.collabo.stdPlus.desc5", "purchase.products.collabo.stdPlus.desc6", "purchase.products.collabo.stdPlus.driveInclude"]), c(n, r.f.COR_T, []), c(n, r.f.DRV_LT, ["purchase.products.drive.lt.desc1", "purchase.products.drive.lt.desc2", "purchase.products.drive.lt.desc3"]), c(n, r.f.DRV_STD, ["purchase.products.drive.bs.desc1", "purchase.products.drive.bs.desc2", "purchase.products.drive.bs.desc3.preparing"]), c(n, r.f.DRV_STD_P, ["purchase.products.drive.std.desc1", "purchase.products.drive.std.desc2", "purchase.products.drive.std.desc3.preparing", "purchase.products.drive.std.desc4.preparing", "purchase.products.drive.std.desc5.preparing"]), c(n, r.f.DRV_T, []), c(n, r.f.CNT_LT, ["purchase.products.note.lt.desc1", "purchase.products.note.lt.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), c(n, r.f.CNT_TM, ["purchase.products.note.team.desc1_new", "purchase.products.note.team.desc2_new", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), c(n, r.f.CNT_BZ, ["purchase.products.note.bs.desc1", "purchase.products.note.bs.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), c(n, r.f.CNT_BZP, ["purchase.products.note.ent.desc1", "purchase.products.note.ent.desc2", "purchase.products.note.team.desc3", "purchase.products.note.team.desc4"]), c(n, r.f.CNT_ENT, []), c(n, r.f.CNT_T, []), c(n, r.f.APP_STD, ["purchase.product.card.approval.desc1", "purchase.product.card.approval.desc2", "purchase.product.card.approval.desc3"]), c(n, r.f.APP_T, []), c(n, r.f.ATT_STD, ["purchase.product.card.attendance.desc1", "purchase.product.card.attendance.desc2"]), c(n, r.f.ATT_T, []), c(n, r.f.PAY_STD, ["purchase.product.card.payroll.desc1", "purchase.product.card.payroll.desc2"]), c(n, r.f.PAY_T, []), c(n, r.f.FIN_STD, ["purchase.product.card.finance.desc1", "purchase.product.card.finance.desc2"]), c(n, r.f.FIN_T, []), c(n, r.f.STG_1T, []), c(n, r.f.STG_5T, []), c(n, r.f.STG_10T, []), c(n, r.f.STG_25T, []), c(n, r.f.STG_50T, []), c(n, r.f.STG_100T, []), c(n, r.f.STG_500T, []), n),
                u = function(e) {
                    return [o.a.approval.productGroupId, o.a.attendance.productGroupId, o.a.payroll.productGroupId, o.a.finance.productGroupId].includes(e)
                },
                s = function(e) {
                    return [r.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, r.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, r.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, r.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, r.d.TRANSITION_TIME_ADD_TYPE1_ONCE, r.g.TRANSITION_TIME_ADD_TYPE1_ONCE, r.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY, r.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, r.d.TRANSITION_TIME_ADD_TYPE2_ONCE, r.g.TRANSITION_TIME_ADD_TYPE2_ONCE, r.d.TRANSITION_TIME_ADD_TYPE2_MONTHLY, r.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY].includes(e)
                },
                m = function(e) {
                    return [r.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, r.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, r.d.TRANSITION_TIME_ADD_TYPE1_ONCE, r.g.TRANSITION_TIME_ADD_TYPE1_ONCE, r.d.TRANSITION_TIME_ADD_TYPE2_ONCE, r.g.TRANSITION_TIME_ADD_TYPE2_ONCE].includes(e)
                }
        },
        1749: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return O
            })), a.d(t, "c", (function() {
                return S
            })), a.d(t, "b", (function() {
                return A
            })), a.d(t, "d", (function() {
                return T
            })), a.d(t, "i", (function() {
                return L
            })), a.d(t, "j", (function() {
                return M
            })), a.d(t, "k", (function() {
                return U
            })), a.d(t, "h", (function() {
                return K
            })), a.d(t, "e", (function() {
                return Y
            })), a.d(t, "g", (function() {
                return W
            })), a.d(t, "f", (function() {
                return q
            })), a.d(t, "l", (function() {
                return Z
            }));
            var n, r, o, i, c, l, u, s, m, d, f, p, b, v, E, y, g, h, _, N, O, S, A, T, I, R = a(10);

            function w(e) {
                return (w = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function k(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != w(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != w(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == w(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }! function(e) {
                e.LAST_NAME = "lastName", e.FIRST_NAME = "firstName", e.PHONETIC_LAST_NAME = "phoneticLastName", e.PHONETIC_FIRST_NAME = "phoneticFirstName", e.PASSWORD = "password", e.ACCOUNT_ID = "accountId", e.PRIVATE_EMAIL = "privateEmail", e.ALIAS_EMAILS = "aliasEmails", e.NICKNAME = "nickName", e.EMPLOYMENT_TYPE = "employmentType", e.LEVEL = "level", e.ORG_UNIT = "orgUnit", e.POSITION = "position", e.WORK_PHONE = "workPhone", e.MOBILE_PHONE_COUNTRY_CODE = "mobilePhoneCountryCode", e.MOBILE_PHONE = "mobilePhone", e.LOCATION = "location", e.LANGUAGE = "language", e.TASK = "task", e.MESSENGER_TYPE = "messengerType", e.MESSENGER = "messenger", e.BIRTHDAY_CALENDAR_TYPE = "birthdayCalendarType", e.BIRTHDAY = "birthday", e.HIRED_DATE = "hiredDate", e.EXTERNAL_KEY = "externalKey", e.EMPLOYEE_NUMBER = "employeeNumber", e.ACTIVATION_DATE = "activationDate"
            }(O || (O = {})),
            function(e) {
                e.BLANK = "BLANK", e.NOT_FOUND = "NOT_FOUND", e.DOMAIN = "DOMAIN", e.INVALID = "INVALID", e.SIZE = "SIZE", e.SPECIAL_CHAR = "SPECIAL_CHAR", e.DUPLICATED = "DUPLICATED", e.DUPLICATED_IN = "DUPLICATED_IN", e.START_CHAR = "START_CHAR", e.LOWERCASE = "LOWERCASE", e.DOT = "DOT", e.REPEAT_CHAR = "REPEAT_CHAR", e.DATETIME_FORMAT = "DATETIME_FORMAT", e.NOT_ALLOWED = "NOT_ALLOWED"
            }(S || (S = {})),
            function(e) {
                e.INVALID_FILE = "INVALID_FILE", e.FILE_EXTENSION = "FILE_EXTENSION", e.TOO_MANY_MEMBERS = "TOO_MANY_MEMBERS", e.UNKNOWN_ID = "UNKNOWN_ID"
            }(A || (A = {})),
            function(e) {
                e.COUNTRY_CODE_IS_REQUIRED = "COUNTRY_CODE_IS_REQUIRED"
            }(T || (T = {})),
            function(e) {
                e[e.ALPHABETIC_NUMERIC = 1] = "ALPHABETIC_NUMERIC", e[e.ALPHABETIC_NUMERIC_SPECTIAL = 2] = "ALPHABETIC_NUMERIC_SPECTIAL"
            }(I || (I = {}));
            var D = {
                    lastName: (n = {}, k(n, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.name.nolast")), k(n, S.SIZE, (function(e) {
                        return R.a.t("mmbr.mmbrinfo.ertxt.name.limit", {
                            N: e
                        })
                    })), k(n, S.SPECIAL_CHAR, R.a.t("mmbr.mmbrinfo.ertxt.name.spchar")), n),
                    firstName: (r = {}, k(r, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.name.nofirst")), k(r, S.SIZE, (function(e) {
                        return R.a.t("mmbr.mmbrinfo.ertxt.name.limit", {
                            N: e
                        })
                    })), k(r, S.SPECIAL_CHAR, R.a.t("mmbr.mmbrinfo.ertxt.name.spchar")), r),
                    accountId: (o = {}, k(o, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.id.none")), k(o, S.INVALID, R.a.t("mmbr.mmbrinfo.ertxt.id.limit")), k(o, S.START_CHAR, R.a.t("mmbr.mmbrinfo.ertxt.id.start")), k(o, S.LOWERCASE, R.a.t("mmbr.mmbrinfo.ertxt.id.capital")), k(o, S.DOT, R.a.t("mmbr.mmbrinfo.ertxt.id.dot")), k(o, S.DUPLICATED, R.a.t("mmbr.bulk.file.ertxt.idexist")), k(o, S.DUPLICATED_IN, R.a.t("mmbr.bulk.file.ertxt.iddouble")), k(o, S.DOMAIN, R.a.t("mmbr.mmbrinfo.ertxt.domain")), o),
                    password: (i = {}, k(i, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.pw.none")), k(i, S.INVALID, (function(e) {
                        var t = C((null != e ? e : "2-8").split("-").map((function(e) {
                                return Number(e)
                            })), 2),
                            a = t[0],
                            n = t[1];
                        return a === I.ALPHABETIC_NUMERIC ? R.a.t("mmbr.pw.ertxt.rule1", {
                            N: n
                        }) : a === I.ALPHABETIC_NUMERIC_SPECTIAL ? R.a.t("mmbr.pw.ertxt.rule2", {
                            N: n
                        }) : void 0
                    })), k(i, S.REPEAT_CHAR, R.a.t("mmbr.mmbrinfo.ertxt.pw.repeat")), i),
                    privateEmail: (c = {}, k(c, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.personalemail.none")), k(c, S.INVALID, R.a.t("mmbr.mmbrinfo.ertxt.personalemail.invalid")), k(c, S.DUPLICATED_IN, R.a.t("mmbr.mmbrinfo.ertxt.personalemail.duplicate")), c),
                    aliasEmails: (l = {}, k(l, S.DOMAIN, R.a.t("mmbr.bulk.add.ertxt.emailalias.notregistered")), k(l, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.submail")), k(l, S.START_CHAR, R.a.t("mmbr.mmbrinfo.ertxt.id.start")), k(l, S.INVALID, R.a.t("mmbr.mmbrinfo.ertxt.id.limit")), k(l, S.LOWERCASE, R.a.t("mmbr.mmbrinfo.ertxt.id.capital")), k(l, S.DOT, R.a.t("mmbr.mmbrinfo.ertxt.id.dot")), k(l, S.DUPLICATED, R.a.t("mmbr.bulk.file.ertxt.idexist")), k(l, S.DUPLICATED_IN, R.a.t("mmbr.bulk.file.ertxt.iddouble")), l),
                    nickName: (u = {}, k(u, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")), k(u, S.SPECIAL_CHAR, R.a.t("mmbr.bulk.file.ertxt.spchar")), u),
                    level: (s = {}, k(s, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.level.none")), k(s, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.wrongval")), s),
                    position: (m = {}, k(m, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.position.none")), k(m, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.wrongval")), m),
                    employmentType: k({}, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.wrongval")),
                    mobilePhoneCountryCode: (d = {}, k(d, S.BLANK, R.a.t("mmbr.bulk.file.ertxt.country")), k(d, S.INVALID, R.a.t("mmbr.bulk.file.ertxt.country")), k(d, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.nocountry")), k(d, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")), d),
                    language: k({}, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.wrongval")),
                    location: k({}, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")),
                    task: k({}, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")),
                    orgUnit: (f = {}, k(f, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.org.none")), k(f, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.wrongorg")), f),
                    workPhone: (p = {}, k(p, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.extension.none")), k(p, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")), k(p, S.INVALID, R.a.t("mmbr.bulk.file.ertxt.phonerule")), p),
                    mobilePhone: (b = {}, k(b, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.phone.none")), k(b, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")), k(b, S.INVALID, R.a.t("mmbr.mmbrinfo.ertxt.mobile.spchar")), b),
                    messengerType: k({}, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.snslength")),
                    messenger: k({}, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")),
                    birthdayCalendarType: k({}, S.NOT_FOUND, R.a.t("mmbr.bulk.file.ertxt.wrongval")),
                    birthday: (v = {}, k(v, S.INVALID, R.a.t("mmbr.bulk.file.ertxt.dateformat")), k(v, S.DATETIME_FORMAT, R.a.t("mmbr.bulk.file.ertxt.dateformat")), v),
                    hiredDate: (E = {}, k(E, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.entrydate.none")), k(E, S.INVALID, R.a.t("mmbr.bulk.file.ertxt.dateformat")), k(E, S.DATETIME_FORMAT, R.a.t("mmbr.bulk.file.ertxt.dateformat")), E),
                    phoneticLastName: (y = {}, k(y, S.INVALID, R.a.t("mmbr.mmbrinfo.ertxt.name.katakana")), k(y, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")), y),
                    phoneticFirstName: (g = {}, k(g, S.INVALID, R.a.t("mmbr.mmbrinfo.ertxt.name.katakana")), k(g, S.SIZE, R.a.t("mmbr.bulk.file.ertxt.namelength")), g),
                    externalKey: (h = {}, k(h, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.extkey.req")), k(h, S.SPECIAL_CHAR, R.a.t("mmbr.mmbrinfo.ertxt.extkey.spchar")), k(h, S.DUPLICATED, R.a.t("mmbr.mmbrinfo.ertxt.extkey.inuse")), h),
                    employeeNumber: (_ = {}, k(_, S.BLANK, R.a.t("mmbr.mmbrinfo.ertxt.empno.none")), k(_, S.SIZE, R.a.t("mmbr.bulk.add.empno.error")), _),
                    activationDate: (N = {}, k(N, S.NOT_ALLOWED, R.a.t("mmbr.bulk.modify.activatedate.error")), k(N, S.DATETIME_FORMAT, R.a.t("mmbr.bulk.file.ertxt.dateformat")), N)
                },
                x = a(7),
                P = a.n(x),
                L = function(e) {
                    return null == e ? void 0 : e.split("/")[0]
                },
                M = function(e, t) {
                    var a, n, r = null === (a = D[e]) || void 0 === a ? void 0 : a[null !== (n = L(t)) && void 0 !== n ? n : ""];
                    return P.a.isString(r) ? r : P.a.isFunction(r) ? r(function(e) {
                        return null == e ? void 0 : e.split("/")[1]
                    }(t)) : "id: ".concat(e, ", error: ").concat(t)
                },
                U = function(e, t) {
                    return function e(a, n) {
                        if (n === t) return {
                            offsetLeft: a.offsetLeft,
                            offsetTop: a.offsetTop
                        };
                        if ("relative" === getComputedStyle(n).position) {
                            var r = e(n, n.parentElement),
                                o = r.offsetLeft,
                                i = r.offsetTop;
                            return {
                                offsetLeft: a.offsetLeft + o,
                                offsetTop: a.offsetTop + i
                            }
                        }
                        return e(a, n.parentElement)
                    }(e, e.parentElement)
                },
                B = a(141),
                G = a(1971);

            function F(e) {
                return function(e) {
                    if (Array.isArray(e)) return H(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return H(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? H(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function H(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var V = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                K = [].concat(F(G.defaultCountryList), F(G.otherCountryList)).map((function(e) {
                    return e.countryCodeView
                })),
                Y = function(e) {
                    return /[\x22\x25\x27\x2A\x3A-\x3F\x5C\x5E\x60\x7C\x7E\x80-\xFF“”]/.test(e)
                },
                W = function(e) {
                    return /(^[~\u30a0-\u30ff]+$)/.test(e)
                },
                q = function(e, t) {
                    return t.rows.flatMap((function(e) {
                        var t, a, n, r = e.data;
                        return [r.accountId.value].concat(F(null !== (n = null === (a = null === (t = r.aliasEmails) || void 0 === t ? void 0 : t.value) || void 0 === a ? void 0 : a.split(";").map((function(e) {
                            return e.trim().split("@")[0]
                        }))) && void 0 !== n ? n : []))
                    })).reduce((function(t, a) {
                        return a === e ? t + 1 : t
                    }), -1) > 0
                },
                Z = function(e, t) {
                    return V(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                        var n, r, o;
                        return regeneratorRuntime.wrap((function(a) {
                            for (;;) switch (a.prev = a.next) {
                                case 0:
                                    return a.next = 2, B.f.validateUser(e, t).catch((function(e) {
                                        return e.response
                                    }));
                                case 2:
                                    if (o = a.sent, !(null === (n = o.data) || void 0 === n ? void 0 : n.code)) {
                                        a.next = 5;
                                        break
                                    }
                                    return a.abrupt("return", null === (r = o.data) || void 0 === r ? void 0 : r.code);
                                case 5:
                                    return a.abrupt("return", o.data);
                                case 6:
                                case "end":
                                    return a.stop()
                            }
                        }), a)
                    })))
                }
        },
        1754: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return n
            }));
            var n = "callbackOCRResponse"
        },
        1765: function(e, t, a) {
            "use strict";
            var n = a(2102),
                r = a(1934);
            a.d(t, "b", (function() {
                return r.b
            })), a.d(t, "a", (function() {
                return r.a
            })), n.e.register(n.i, n.j, n.k, n.m, n.a, n.d, n.q, n.r, n.h, n.g)
        },
        1772: function(e, t, a) {
            "use strict";
            a.d(t, "d", (function() {
                return l
            })), a.d(t, "c", (function() {
                return u
            })), a.d(t, "b", (function() {
                return s
            })), a.d(t, "a", (function() {
                return f
            }));
            var n, r = a(10),
                o = a(46),
                i = a(1754),
                c = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                };

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.a,
                    a = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                window[t] && !a || (window[t] = function(t) {
                    try {
                        var a = t;
                        "string" == typeof t && (a = JSON.parse(t)), e(a)
                    } catch (t) {
                        e({}, t)
                    }
                })
            }

            function u() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : i.a;
                window[e] = void 0
            }

            function s() {
                return {
                    scan: r.a.t("cts_ocr_guide"),
                    confirm: r.a.t("member_Imageconfirm_ocr")
                }
            }
            var m, d = void 0 !== (null === (n = window.oneapp) || void 0 === n ? void 0 : n.openOCR),
                f = function() {
                    return c(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (d) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return", !1);
                                case 2:
                                    if (e.prev = 2, void 0 !== m) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.next = 6, o.h.getOCRAuth();
                                case 6:
                                    m = e.sent;
                                case 7:
                                    return e.abrupt("return", m);
                                case 10:
                                    return e.prev = 10, e.t0 = e.catch(2), e.abrupt("return", !1);
                                case 13:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [2, 10]
                        ])
                    })))
                }
        },
        1786: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return o
            })), a.d(t, "b", (function() {
                return i
            }));
            var n = a(7),
                r = {
                    scan: {
                        description: "",
                        firebase: {
                            key: "category",
                            value: "add_member"
                        }
                    },
                    confirm: {
                        description: "",
                        firebase: {
                            key: "category",
                            value: "add_member"
                        }
                    },
                    type: "DOMAIN_USER_CREATION",
                    callback: a(1754).a
                };

            function o(e) {
                var t = Object(n.cloneDeep)(r);
                return t.scan.description = e.scan, t.confirm.description = e.confirm, e.callbackId && (t.callback = e.callbackId), t
            }

            function i(e) {
                return ["nameCard", JSON.stringify(o(e))]
            }
        },
        1928: function(e, t, a) {
            "use strict";
            var n;
            a.d(t, "a", (function() {
                    return n
                })), a.d(t, "c", (function() {
                    return r
                })), a.d(t, "e", (function() {
                    return i
                })), a.d(t, "d", (function() {
                    return o
                })), a.d(t, "b", (function() {
                    return f
                })),
                function(e) {
                    e.NORMAL = "#22d357", e.LACK = "#f0d60c", e.EXCESS = "#fd472b", e.REST = "#515265"
                }(n || (n = {}));
            var r = {
                    responsive: !1,
                    cutout: "80%",
                    plugins: {
                        legend: {
                            display: !1
                        },
                        tooltip: {
                            enabled: !1
                        }
                    }
                },
                o = function(e) {
                    return e ? e.isExcess ? n.EXCESS : e.isLack ? n.LACK : n.NORMAL : n.NORMAL
                },
                i = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return (Number.isNaN(e) ? 0 : 100 * e).toFixed(t)
                },
                c = a(0),
                l = a.n(c),
                u = a(139),
                s = a(1765);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function f(e) {
                var t = e.data,
                    a = e.backgroundColor,
                    n = e.doughnutOptions,
                    o = void 0 === n ? {} : n,
                    d = e.width,
                    f = void 0 === d ? 125 : d,
                    p = e.height,
                    b = void 0 === p ? 125 : p,
                    v = e.hoverOptions,
                    E = e.children,
                    y = Object(u.a)().t,
                    g = m(Object(c.useState)(0), 2),
                    h = g[0],
                    _ = g[1],
                    N = Object(c.useMemo)((function() {
                        return t.reduce((function(e, t) {
                            return e + t
                        }), 0)
                    }), [t]),
                    O = Object(c.useMemo)((function() {
                        return {
                            datasets: [{
                                borderWidth: 1,
                                data: t,
                                backgroundColor: a,
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            }]
                        }
                    }), [a, t]);
                return Object(c.useEffect)((function() {
                    var e = document.querySelector("canvas.chartjs-render-monitor");
                    e && (e.style.transform = "scale(1.04)")
                }), []), l.a.createElement("div", {
                    className: "graph"
                }, l.a.createElement(s.a, {
                    data: O,
                    width: f,
                    height: b,
                    options: Object.assign(Object.assign(Object.assign({}, r), o), {
                        onHover: function(e, t) {
                            var a;
                            v && t[0] && _(null === (a = t[0]) || void 0 === a ? void 0 : a.index)
                        }
                    })
                }), l.a.createElement("div", {
                    className: "capacity"
                }, E ? l.a.createElement(l.a.Fragment, null, E) : l.a.createElement(l.a.Fragment, null, l.a.createElement("span", {
                    className: "data"
                }, l.a.createElement("strong", null, i(function(e, t) {
                    return 0 === t || 0 === e || Number.isNaN(e) || Number.isNaN(t) ? 0 : e > t ? 1 : e / t
                }(O.datasets[0].data[h], N))), "%"), l.a.createElement("span", {
                    className: "tit"
                }, v ? v.label[h] : y("stat.drive.usage.inuse.lbl")))))
            }
        },
        1973: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(1974),
                i = function(e, t) {
                    var a = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (a[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (a[n[r]] = e[n[r]])
                    }
                    return a
                };
            t.a = function(e) {
                var t = e.ocrField,
                    a = e.callback,
                    n = e.onClickButton,
                    c = e.children,
                    l = i(e, ["ocrField", "callback", "onClickButton", "children"]),
                    u = Object(o.a)({
                        ocrField: t,
                        callback: a
                    }).callback;
                return r.a.createElement("button", Object.assign({}, l, {
                    type: "button",
                    onClick: function(e) {
                        n && n(e), u()
                    }
                }), c)
            }
        },
        1974: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return s
            }));
            var n = a(0),
                r = a(144),
                o = a(1786),
                i = a(1772),
                c = a(1754);

            function l(e) {
                return function(e) {
                    if (Array.isArray(e)) return u(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? u(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function s(e) {
                var t = e.ocrField,
                    a = void 0 === t ? {
                        scan: "",
                        confirm: ""
                    } : t,
                    u = e.callback,
                    s = Object(n.useMemo)((function() {
                        return Object(i.b)()
                    }), []),
                    m = Object(n.useMemo)((function() {
                        return a.callbackId || "".concat(c.a, "_").concat(Object(r.a)())
                    }), []);
                Object(n.useEffect)((function() {
                    return Object(i.d)(u, m),
                        function() {
                            return Object(i.c)(m)
                        }
                }), [u]);
                return {
                    callback: function() {
                        try {
                            var e;
                            (e = window.oneapp).openOCR.apply(e, l(Object(o.b)({
                                scan: a.scan || s.scan,
                                confirm: a.confirm || s.confirm,
                                callbackId: m
                            })))
                        } catch (e) {
                            u({
                                telephones: [{
                                    content: "821053684282",
                                    typeCode: "MOBILE"
                                }, {
                                    content: "827048374032",
                                    typeCode: "WORK"
                                }, {
                                    content: "82262961040",
                                    typeCode: "WORK_FAX"
                                }],
                                webSites: [{
                                    content: "www.nts-corp.com",
                                    typeCode: "WORK"
                                }],
                                locations: [{
                                    content: "14th Fl.,186,Gasan digital 1-ro,Geumcheon-gu,Seoul,153-803,Korea",
                                    typeCode: "WORK"
                                }],
                                emails: [{
                                    content: "songmiyeong@nhn.com",
                                    typeCode: "WORK"
                                }],
                                organizations: [{
                                    content: "NHN TECHNOLOGY SERVICES Corp.",
                                    title: "Assistant Manager･",
                                    department: "LINETest Team"
                                }],
                                name: {
                                    firstName: "Song",
                                    lastName: "Miyeong"
                                }
                            })
                        }
                    }
                }
            }
        },
        2056: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return S
            })), a.d(t, "a", (function() {
                return g
            }));
            var n = a(0),
                r = a(144),
                o = a(45),
                i = a(28),
                c = (o.isIOS && i.a, !!i.a && (o.isIOS || !!window.oneapp.getLocalStorageData));

            function l() {
                return window.__callbackLocalStorageResponse || (window.__callbackLocalStorageResponse = function(e) {
                    try {
                        var t = ("string" == typeof e ? JSON.parse(e) : e) || {},
                            a = t.callbackId,
                            n = t.result,
                            r = "string" == typeof n ? JSON.parse(n) : n;
                        r || (r = {
                            key: "",
                            value: ""
                        }), a && window[a] && window[a](r)
                    } catch (e) {
                        console.log(e)
                    }
                }), !0
            }

            function u(e, t) {
                ! function(e, t) {
                    window[e] = t
                }(e, (function(a) {
                    t(a), window[e] = void 0
                }))
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function d(e, t) {
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, f(n.key), n)
                }
            }

            function f(e) {
                var t = function(e, t) {
                    if ("object" != s(e) || !e) return e;
                    var a = e[Symbol.toPrimitive];
                    if (void 0 !== a) {
                        var n = a.call(e, t || "default");
                        if ("object" != s(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == s(t) ? t : t + ""
            }
            var p = function(e) {},
                b = function() {
                    function e() {
                        var t = this,
                            a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : p;
                        if (m(this, e), this.callbackId = "callbackId".concat(Object(r.a)()), !c) throw new Error("use WebLocalStorage!");
                        var n = this.callbackId;
                        this.getCb = a, l(), window[n] = function(e) {
                            t.sync(e.key, e.value)
                        }
                    }
                    var t, a, n;
                    return t = e, (a = [{
                        key: "sync",
                        value: function(e) {
                            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            this.syncLocalStorageMap(e, t), this.getCb({
                                key: e,
                                value: t
                            })
                        }
                    }, {
                        key: "syncLocalStorageMap",
                        value: function(t) {
                            var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            a ? e.Storage.set(t, a) : e.Storage.has(t) && e.Storage.delete(t)
                        }
                    }, {
                        key: "getDefaultParams",
                        value: function() {
                            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.callbackId;
                            return Object.assign(Object.assign({}, e.defaultParams), {
                                callbackId: t
                            })
                        }
                    }, {
                        key: "syncLocalStorageItem",
                        value: function(e) {
                            var t, a, n, r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.callbackId,
                                o = Object.assign(Object.assign({}, this.getDefaultParams(r)), {
                                    key: e
                                });
                            try {
                                window.oneapp.getLocalStorageData(JSON.stringify(o))
                            } catch (e) {
                                console.log(e), null === (n = null === (a = null === (t = window.webkit) || void 0 === t ? void 0 : t.messageHandlers) || void 0 === a ? void 0 : a.getLocalStorageItem) || void 0 === n || n.postMessage(o)
                            }
                        }
                    }, {
                        key: "getItem",
                        value: function(t, a) {
                            var n = this;
                            if (!a) {
                                this.syncLocalStorageItem(t);
                                var o = e.Storage.get(t);
                                return "string" == typeof o ? o : null
                            }
                            var i = "tempCallbackId".concat(Object(r.a)());
                            u(i, (function(e) {
                                a(e), n.syncLocalStorageMap(t, e.value)
                            })), this.syncLocalStorageItem(t, i)
                        }
                    }, {
                        key: "setItem",
                        value: function(e, t) {
                            var a, n, r, o = Object.assign(Object.assign({}, this.getDefaultParams()), {
                                key: e,
                                value: t
                            });
                            try {
                                window.oneapp.saveLocalStorageData(JSON.stringify(o))
                            } catch (e) {
                                null === (r = null === (n = null === (a = window.webkit) || void 0 === a ? void 0 : a.messageHandlers) || void 0 === n ? void 0 : n.saveLocalStorageItem) || void 0 === r || r.postMessage(o)
                            } finally {
                                this.sync(e, t)
                            }
                        }
                    }, {
                        key: "removeItem",
                        value: function(e) {
                            var t, a, n, r = Object.assign(Object.assign({}, this.getDefaultParams()), {
                                key: e
                            });
                            try {
                                window.oneapp.removeLocalStorageData(JSON.stringify(r))
                            } catch (e) {
                                null === (n = null === (a = null === (t = window.webkit) || void 0 === t ? void 0 : t.messageHandlers) || void 0 === a ? void 0 : a.removeLocalStorageItem) || void 0 === n || n.postMessage(r)
                            } finally {
                                this.sync(e)
                            }
                        }
                    }]) && d(t.prototype, a), n && d(t, n), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), e
                }();

            function v(e) {
                return (v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function E(e, t) {
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, y(n.key), n)
                }
            }

            function y(e) {
                var t = function(e, t) {
                    if ("object" != v(e) || !e) return e;
                    var a = e[Symbol.toPrimitive];
                    if (void 0 !== a) {
                        var n = a.call(e, t || "default");
                        if ("object" != v(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == v(t) ? t : t + ""
            }
            b.defaultParams = {
                service: "admin",
                callback: "__callbackLocalStorageResponse"
            }, b.Storage = new Map;
            var g = c ? b : function() {
                function e() {
                    if (function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), c) throw new Error("use InWebLocalStorage")
                }
                var t, a, n;
                return t = e, (a = [{
                    key: "getItem",
                    value: function(e, t) {
                        var a = localStorage.getItem(e) || "";
                        if (!t) return a;
                        t({
                            key: e,
                            value: a
                        })
                    }
                }, {
                    key: "setItem",
                    value: function(e, t) {
                        localStorage.setItem(e, t)
                    }
                }, {
                    key: "removeItem",
                    value: function(e) {
                        localStorage.removeItem(e)
                    }
                }]) && E(t.prototype, a), n && E(t, n), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), e
            }();

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function _(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != h(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return O(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? O(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function S() {
                var e = N(Object(n.useState)({}), 2),
                    t = e[0],
                    a = e[1],
                    r = Object(n.useCallback)((function(e) {
                        var t = e.key,
                            n = e.value,
                            r = void 0 === n ? "" : n;
                        a((function(e) {
                            var a = e[t];
                            return r === a ? e : Object.assign(Object.assign({}, e), _({}, t, r))
                        }))
                    }), []),
                    o = Object(n.useRef)(new g(r)),
                    i = Object(n.useCallback)((function(e) {
                        o.current.getItem(e, r)
                    }), []),
                    c = Object(n.useCallback)((function(e, t) {
                        o.current.getItem(e, t)
                    }), []);
                return {
                    getItem: Object(n.useCallback)((function(e) {
                        try {
                            o.current.getItem(e) !== t[e] && i(e)
                        } catch (a) {
                            return "string" == typeof t[e] ? t[e] : null
                        }
                        return "string" == typeof t[e] ? t[e] : null
                    }), [t, i]),
                    getItemByCb: c,
                    setItem: Object(n.useCallback)((function(e, t) {
                        o.current && (o.current.setItem(e, t), i(e))
                    }), []),
                    removeItem: Object(n.useCallback)((function(e) {
                        o.current && (o.current.removeItem(e), i(e))
                    }), [])
                }
            }
        },
        2057: function(e, t, a) {
            "use strict";
            var n;
            a.d(t, "b", (function() {
                    return n
                })), a.d(t, "a", (function() {
                    return i
                })), a.d(t, "c", (function() {
                    return c
                })), a.d(t, "d", (function() {
                    return l
                })), a.d(t, "f", (function() {
                    return d
                })), a.d(t, "e", (function() {
                    return f
                })), a.d(t, "g", (function() {
                    return _
                })), a.d(t, "h", (function() {
                    return S
                })),
                function(e) {
                    e[e.SET_PASSWORD = 0] = "SET_PASSWORD", e[e.UPLOAD_FILE = 1] = "UPLOAD_FILE", e[e.POST_MEMBERS = 2] = "POST_MEMBERS"
                }(n || (n = {}));
            var r = a(10),
                o = a(6).a.AUTH_URL,
                i = "yyyy.LL.dd",
                c = function(e) {
                    var t = e.name,
                        a = e.email,
                        n = e.password,
                        i = e.expiryDate,
                        c = e.activationDate,
                        l = c ? '<li>\n      <i class="h_txt">'.concat(r.a.t("mmbr.mmbrinfo.activatedate"), "</i>\n      <span>").concat(c, "</span>\n    </li>") : "";
                    return '\n  <div class="print_page">\n  <div class="ly_common print_account" style="position: relative">\n      <h3 class="tit">'.concat(r.a.t("mmbr.resetpw.print.popup.header", {
                        name: "<em>".concat(t, "</em>"),
                        interpolation: {
                            escapeValue: !1
                        }
                    }), '</h3>\n      <ul class="set_pw_box">\n          <li><i class="h_txt">ID</i><span>').concat(a, '</span></li>\n          <li><i class="h_txt">').concat(r.a.t("common.pw"), "</i><span>").concat(n, '</span></li>\n          <li><i class="h_txt">').concat(r.a.t("mmbr.resetpw.print.popup.lbl.expire"), "</i><span>").concat(i, '</span></li>\n          <li><i class="h_txt">').concat(r.a.t("mmbr.resetpw.print.popup.lbl.page"), "</i><span>").concat(o, "</span></li>\n          ").concat(l, '\n      </ul>\n      <ul class="note">\n        ').concat(r.a.t("mmbr.resetpw.print.popup.desc", {
                        interpolation: {
                            escapeValue: !1
                        }
                    }), '\n      </ul>\n\n      <button type="button" class="btn_close">').concat(r.a.t("common.close"), "</button>\n  </div>\n</div>")
                },
                l = function(e, t) {
                    return '\n  <!DOCTYPE html>\n  <html lang="en">\n    <head>\n      <meta charset="UTF-8" />\n      <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n      <title></title>\n    </head>\n    <body>\n      <div class="wrap '.concat(t, '">\n        ').concat(e, "\n      </div>\n    </body>\n    <script>\n      function printPage(){\n        window.print();\n        window.onfocus=function(){ window.close();}\n      }\n    <\/script>\n  </html>\n  ")
                },
                u = a(85),
                s = a.n(u),
                m = a(1749),
                d = function(e) {
                    return {
                        url: "/contact/adminapi/v1/users/download/sample",
                        method: "get",
                        headers: {
                            accept: "application/vnd.ms-excel,text/csv;"
                        },
                        responseType: "blob",
                        params: e,
                        paramsSerializer: function(e) {
                            return s.a.stringify(e)
                        }
                    }
                },
                f = function(e, t) {
                    var a = t.passwordPolicy,
                        n = new Set;
                    return {
                        rows: e.map((function(e, t) {
                            var r, o, i = e.firstName,
                                c = e.lastName;
                            if (i.error === m.c.SIZE && c.error === m.c.SIZE) {
                                var l = i.value.length + c.value.length;
                                e.firstName.error = "".concat(m.c.SIZE, "/").concat(l), e.lastName.error = "".concat(m.c.SIZE, "/").concat(l)
                            }
                            if ((null === (r = null == e ? void 0 : e.password) || void 0 === r ? void 0 : r.error) === m.c.INVALID) {
                                var u = a.passwordType,
                                    s = a.passwordMinLength;
                                e.password.error += "/".concat(u, "-").concat(s)
                            }
                            return (null === (o = null == e ? void 0 : e.mobilePhoneCountryCode) || void 0 === o ? void 0 : o.error) === m.c.BLANK && n.add(m.d.COUNTRY_CODE_IS_REQUIRED), {
                                id: t,
                                selected: !1,
                                data: e
                            }
                        })).sort((function(e, t) {
                            var a, n;
                            return e.data.firstName.error !== t.data.firstName.error ? e.data.firstName.error && !t.data.firstName.error ? -1 : 1 : (null === (a = e.data.password) || void 0 === a ? void 0 : a.error) !== (null === (n = t.data.password) || void 0 === n ? void 0 : n.error) ? e.data.password.error && !t.data.password.error ? -1 : 1 : e.data.lastName.error !== t.data.lastName.error ? e.data.lastName.error && !t.data.lastName.error ? -1 : 1 : e.data.firstName.value !== t.data.firstName.value ? e.data.firstName.value < t.data.firstName.value ? -1 : 1 : 0
                        })),
                        options: n
                    }
                },
                p = a(141),
                b = a(28),
                v = a(15),
                E = a(25),
                y = a(1950);

            function g(e) {
                return function(e) {
                    if (Array.isArray(e)) return h(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? h(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var _ = function() {
                    var e = Object(y.a)().isRequired,
                        t = Object(v.e)().data,
                        a = t.languageTimeZone.language,
                        n = t.domainSyncConfig.ssoUse,
                        o = t.product;
                    return {
                        getColumnInfos: function(t, i, c) {
                            return [{
                                id: m.a.LAST_NAME,
                                name: r.a.t("mmbr.mmbrinfo.lbl.lastname"),
                                className: "name",
                                required: !0
                            }, {
                                id: m.a.FIRST_NAME,
                                name: r.a.t("mmbr.mmbrinfo.lbl.firstname"),
                                className: "name",
                                required: !0
                            }, {
                                id: m.a.ACCOUNT_ID,
                                name: "ID",
                                className: "id",
                                required: !0,
                                description: r.a.t("mmbr.bulk.file.ertxt.id")
                            }].concat(g(c === p.c.ADMIN ? [{
                                id: m.a.PASSWORD,
                                name: r.a.t("mmbr.mmbrinfo.lbl.pw"),
                                required: !0
                            }] : []), g(a === b.h.ja_JP && E.a === b.h.ja_JP ? [{
                                id: m.a.PHONETIC_LAST_NAME,
                                name: r.a.t("mmbr.bulk.file.lbl.lastfrgn")
                            }, {
                                id: m.a.PHONETIC_FIRST_NAME,
                                name: r.a.t("mmbr.bulk.file.lbl.firstfrgn")
                            }] : []), [{
                                id: m.a.PRIVATE_EMAIL,
                                className: "email",
                                name: r.a.t("mmbr.mmbrinfo.lbl.personalemail"),
                                required: c === p.c.USER || e("privateEmail")
                            }], g(o.isLite ? [] : [{
                                id: m.a.ALIAS_EMAILS,
                                name: r.a.t("mmbr.search.detail.lbl.emailalias"),
                                className: "email",
                                description: r.a.t("mmbr.bulk.add.ertxt.emailalias.limit")
                            }]), [{
                                id: m.a.NICKNAME,
                                name: r.a.t("mmbr.mmbrinfo.lbl.nickname")
                            }], g((null == t ? void 0 : t.employmentTypes.length) > 0 ? [{
                                id: m.a.EMPLOYMENT_TYPE,
                                name: r.a.t("mmbr.search.detail.lbl.emptp")
                            }] : []), g((null == t ? void 0 : t.levels.length) > 0 ? [{
                                id: m.a.LEVEL,
                                name: r.a.t("mmbr.search.detail.lbl.level"),
                                required: e("level")
                            }] : []), [{
                                id: m.a.ORG_UNIT,
                                name: r.a.t("mmbr.mmbrinfo.lbl.org"),
                                className: "group_name",
                                required: e("position")
                            }], g((null == t ? void 0 : t.positions.length) > 0 ? [{
                                id: m.a.POSITION,
                                name: r.a.t("mmbr.mmbrinfo.lbl.position"),
                                required: e("position")
                            }] : []), [{
                                id: m.a.WORK_PHONE,
                                name: r.a.t("mmbr.mmbrinfo.lbl.phone"),
                                required: e("telephone")
                            }, {
                                id: m.a.MOBILE_PHONE_COUNTRY_CODE,
                                name: r.a.t("mmbr.bulk.file.lbl.country"),
                                required: !!(null == i ? void 0 : i.options.has(m.d.COUNTRY_CODE_IS_REQUIRED)) || e("cellPhone")
                            }, {
                                id: m.a.MOBILE_PHONE,
                                name: r.a.t("mmbr.bulk.file.lbl.mobile"),
                                required: e("cellPhone")
                            }, {
                                id: m.a.LOCATION,
                                name: r.a.t("mmbr.mmbrinfo.lbl.workplace")
                            }, {
                                id: m.a.LANGUAGE,
                                name: r.a.t("companyinfo.lbl.language")
                            }, {
                                id: m.a.TASK,
                                name: r.a.t("mmbr.mmbrinfo.lbl.jobdesc")
                            }, {
                                id: m.a.MESSENGER_TYPE,
                                name: r.a.t("mmbr.bulk.file.lbl.sns")
                            }, {
                                id: m.a.MESSENGER,
                                name: r.a.t("mmbr.bulk.file.lbl.snsid")
                            }], g(a !== b.h.ja_JP ? [{
                                id: m.a.BIRTHDAY_CALENDAR_TYPE,
                                name: r.a.t("mmbr.bulk.file.lbl.lunarsolar")
                            }] : []), [{
                                id: m.a.BIRTHDAY,
                                name: r.a.t("mmbr.bulk.file.lbl.bday")
                            }, {
                                id: m.a.HIRED_DATE,
                                name: r.a.t("mmbr.mmbrinfo.lbl.joindate"),
                                required: e("hiredDate")
                            }, {
                                id: m.a.EMPLOYEE_NUMBER,
                                name: r.a.t("mmbr.mmbrinfo.empno"),
                                required: e("employeeNumber")
                            }, {
                                id: m.a.ACTIVATION_DATE,
                                name: r.a.t("mmbr.mmbrinfo.activatedate")
                            }], g(n ? [{
                                id: m.a.EXTERNAL_KEY,
                                name: r.a.t("mmbr.bulk.file.extkey"),
                                required: !0
                            }] : []))
                        }
                    }
                },
                N = a(140),
                O = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                S = function() {
                    var e = Object(v.e)().data.domain;
                    return {
                        validate: function(t, a, n, r, o, i) {
                            return O(void 0, void 0, void 0, regeneratorRuntime.mark((function c() {
                                var l, u, s, d, f, b, v, E, y, g, h, _, O, S, A, T, I, R, w, C, j, k, D;
                                return regeneratorRuntime.wrap((function(c) {
                                    for (;;) switch (c.prev = c.next) {
                                        case 0:
                                            if (y = null !== (l = o.find((function(e) {
                                                    return e.id === n
                                                }))) && void 0 !== l ? l : {}, !(g = y.required) || "" !== t) {
                                                c.next = 3;
                                                break
                                            }
                                            return c.abrupt("return", m.c.BLANK);
                                        case 3:
                                            if (g || "" !== t || n === m.a.MOBILE_PHONE_COUNTRY_CODE) {
                                                c.next = 5;
                                                break
                                            }
                                            return c.abrupt("return", null);
                                        case 5:
                                            if (h = null === (u = r.rows.find((function(e) {
                                                    return e.id === a
                                                }))) || void 0 === u ? void 0 : u.data, n !== m.a.FIRST_NAME && n !== m.a.LAST_NAME) {
                                                c.next = 12;
                                                break
                                            }
                                            if (!((_ = (null !== (d = null === (s = null == h ? void 0 : h.firstName.value) || void 0 === s ? void 0 : s.length) && void 0 !== d ? d : 0) + (null !== (b = null === (f = null == h ? void 0 : h.lastName.value) || void 0 === f ? void 0 : f.length) && void 0 !== b ? b : 0)) > 80)) {
                                                c.next = 10;
                                                break
                                            }
                                            return c.abrupt("return", "".concat(m.c.SIZE, "/").concat(_));
                                        case 10:
                                            if (!Object(m.e)(t)) {
                                                c.next = 12;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SPECIAL_CHAR);
                                        case 12:
                                            if (n !== m.a.PHONETIC_LAST_NAME && n !== m.a.PHONETIC_FIRST_NAME) {
                                                c.next = 17;
                                                break
                                            }
                                            if (Object(m.g)(t)) {
                                                c.next = 15;
                                                break
                                            }
                                            return c.abrupt("return", m.c.INVALID);
                                        case 15:
                                            if (!(t.length > 100)) {
                                                c.next = 17;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 17:
                                            if (n !== m.a.ACCOUNT_ID) {
                                                c.next = 25;
                                                break
                                            }
                                            return c.next = 20, Object(m.l)("account-id", {
                                                value: t
                                            });
                                        case 20:
                                            if (!(O = c.sent)) {
                                                c.next = 23;
                                                break
                                            }
                                            return c.abrupt("return", O);
                                        case 23:
                                            if (!Object(m.f)(t, r)) {
                                                c.next = 25;
                                                break
                                            }
                                            return c.abrupt("return", m.c.DUPLICATED_IN);
                                        case 25:
                                            if (n !== m.a.ALIAS_EMAILS) {
                                                c.next = 37;
                                                break
                                            }
                                            if (!((S = t.split(";").map((function(e) {
                                                    return e.trim()
                                                })).filter((function(e) {
                                                    return e
                                                }))).length > 10)) {
                                                c.next = 29;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 29:
                                            return A = S.map((function(e) {
                                                return Object(m.l)("alias-email", {
                                                    value: e
                                                })
                                            })), c.next = 32, Promise.all(A);
                                        case 32:
                                            if (!(T = c.sent.find((function(e) {
                                                    return !!e
                                                })))) {
                                                c.next = 35;
                                                break
                                            }
                                            return c.abrupt("return", T);
                                        case 35:
                                            if (!S.map((function(e) {
                                                    return e.split("@")[0]
                                                })).some((function(e) {
                                                    return Object(m.f)(e, r)
                                                }))) {
                                                c.next = 37;
                                                break
                                            }
                                            return c.abrupt("return", m.c.DUPLICATED_IN);
                                        case 37:
                                            if (n !== m.a.PASSWORD) {
                                                c.next = 44;
                                                break
                                            }
                                            return c.next = 40, Object(m.l)("password", {
                                                value: t
                                            });
                                        case 40:
                                            if (I = c.sent, R = i.passwordType, w = i.passwordMinLength, !I) {
                                                c.next = 44;
                                                break
                                            }
                                            return c.abrupt("return", "".concat(I, "/").concat(R, "-").concat(w));
                                        case 44:
                                            if (n !== m.a.PRIVATE_EMAIL) {
                                                c.next = 50;
                                                break
                                            }
                                            return c.next = 47, Object(m.l)("private-email", {
                                                value: t,
                                                accountId: "".concat(null !== (v = null == h ? void 0 : h.accountId.value) && void 0 !== v ? v : "", "@").concat(e)
                                            });
                                        case 47:
                                            if (!(C = c.sent)) {
                                                c.next = 50;
                                                break
                                            }
                                            return c.abrupt("return", C);
                                        case 50:
                                            if (n !== m.a.NICKNAME) {
                                                c.next = 55;
                                                break
                                            }
                                            if (!(t.length > 100)) {
                                                c.next = 53;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 53:
                                            if (!Object(m.e)(t)) {
                                                c.next = 55;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SPECIAL_CHAR);
                                        case 55:
                                            if (n !== m.a.ORG_UNIT) {
                                                c.next = 63;
                                                break
                                            }
                                            return j = t.split("|").map((function(e) {
                                                return {
                                                    name: e
                                                }
                                            })), c.next = 59, p.f.validateOrgUnit(j);
                                        case 59:
                                            if (k = c.sent, !k.data.some((function(e) {
                                                    return !e.duplicate
                                                }))) {
                                                c.next = 63;
                                                break
                                            }
                                            return c.abrupt("return", m.c.NOT_FOUND);
                                        case 63:
                                            if (n !== m.a.WORK_PHONE) {
                                                c.next = 68;
                                                break
                                            }
                                            if (!(t.length > 100)) {
                                                c.next = 66;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 66:
                                            if (/^[0-9\-*#+PT]+$/.test(t)) {
                                                c.next = 68;
                                                break
                                            }
                                            return c.abrupt("return", m.c.INVALID);
                                        case 68:
                                            if (n !== m.a.MOBILE_PHONE_COUNTRY_CODE) {
                                                c.next = 80;
                                                break
                                            }
                                            if ("" !== t) {
                                                c.next = 74;
                                                break
                                            }
                                            if (!(null !== (E = null == h ? void 0 : h.mobilePhone.value) && void 0 !== E ? E : "")) {
                                                c.next = 73;
                                                break
                                            }
                                            return c.abrupt("return", m.c.BLANK);
                                        case 73:
                                            return c.abrupt("return", null);
                                        case 74:
                                            if (/^\+[0-9]/.test(t)) {
                                                c.next = 76;
                                                break
                                            }
                                            return c.abrupt("return", m.c.INVALID);
                                        case 76:
                                            if (m.h.includes(t)) {
                                                c.next = 78;
                                                break
                                            }
                                            return c.abrupt("return", m.c.NOT_FOUND);
                                        case 78:
                                            if (!(t.length > 100)) {
                                                c.next = 80;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 80:
                                            if (n !== m.a.MOBILE_PHONE) {
                                                c.next = 85;
                                                break
                                            }
                                            if (/^[0-9\-*#+PT]+$/.test(t)) {
                                                c.next = 83;
                                                break
                                            }
                                            return c.abrupt("return", m.c.INVALID);
                                        case 83:
                                            if (!(t.length > 100)) {
                                                c.next = 85;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 85:
                                            if (n !== m.a.LOCATION) {
                                                c.next = 88;
                                                break
                                            }
                                            if (!(t.length > 100)) {
                                                c.next = 88;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 88:
                                            if (n !== m.a.TASK) {
                                                c.next = 91;
                                                break
                                            }
                                            if (!(t.length > 100)) {
                                                c.next = 91;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 91:
                                            if (n !== m.a.MESSENGER_TYPE) {
                                                c.next = 94;
                                                break
                                            }
                                            if (!(t.length > 100)) {
                                                c.next = 94;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 94:
                                            if (n !== m.a.MESSENGER) {
                                                c.next = 97;
                                                break
                                            }
                                            if (!(t.length > 100)) {
                                                c.next = 97;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 97:
                                            if (n !== m.a.BIRTHDAY) {
                                                c.next = 100;
                                                break
                                            }
                                            if (N.DateTime.fromFormat(t, "yyyyMMdd").isValid) {
                                                c.next = 100;
                                                break
                                            }
                                            return c.abrupt("return", m.c.INVALID);
                                        case 100:
                                            if (n !== m.a.HIRED_DATE) {
                                                c.next = 103;
                                                break
                                            }
                                            if (N.DateTime.fromFormat(t, "yyyyMMdd").isValid) {
                                                c.next = 103;
                                                break
                                            }
                                            return c.abrupt("return", m.c.INVALID);
                                        case 103:
                                            if (n !== m.a.EMPLOYEE_NUMBER) {
                                                c.next = 106;
                                                break
                                            }
                                            if (!(t.length > 20)) {
                                                c.next = 106;
                                                break
                                            }
                                            return c.abrupt("return", m.c.SIZE);
                                        case 106:
                                            if (n !== m.a.ACTIVATION_DATE) {
                                                c.next = 109;
                                                break
                                            }
                                            if (N.DateTime.fromFormat(t, "yyyyMMdd").isValid) {
                                                c.next = 109;
                                                break
                                            }
                                            return c.abrupt("return", m.c.DATETIME_FORMAT);
                                        case 109:
                                            if (n !== m.a.EXTERNAL_KEY) {
                                                c.next = 115;
                                                break
                                            }
                                            return c.next = 112, Object(m.l)("external-key", {
                                                value: t
                                            });
                                        case 112:
                                            if (!(D = c.sent)) {
                                                c.next = 115;
                                                break
                                            }
                                            return c.abrupt("return", D);
                                        case 115:
                                            return c.abrupt("return", null);
                                        case 116:
                                        case "end":
                                            return c.stop()
                                    }
                                }), c)
                            })))
                        },
                        checkDuplicatedWithPrivateEmail: function(t) {
                            var a = t.table,
                                n = t.rowId,
                                r = t.columnId,
                                o = t.value,
                                i = t.error;
                            return O(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var c, l, u;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (l = null === (c = a.rows.find((function(e) {
                                                    return e.id === n
                                                }))) || void 0 === c ? void 0 : c.data, r === m.a.ACCOUNT_ID) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.abrupt("return", null);
                                        case 3:
                                            if (!i) {
                                                t.next = 5;
                                                break
                                            }
                                            return t.abrupt("return", null);
                                        case 5:
                                            if (null == l ? void 0 : l.privateEmail.value) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.abrupt("return", null);
                                        case 7:
                                            if (!(null == l ? void 0 : l.privateEmail.error)) {
                                                t.next = 9;
                                                break
                                            }
                                            return t.abrupt("return", null);
                                        case 9:
                                            return t.next = 11, Object(m.l)("private-email", {
                                                value: l.privateEmail.value,
                                                accountId: "".concat(o, "@").concat(e)
                                            });
                                        case 11:
                                            return u = t.sent, t.abrupt("return", u === m.c.DUPLICATED_IN);
                                        case 13:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }
                }
        },
        2180: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return yt
            }));
            var n = a(0),
                r = a.n(n),
                o = a(214),
                i = a(21),
                c = a.n(i),
                l = a(140),
                u = a(12),
                s = a.n(u),
                m = a(139),
                d = a(1946),
                f = a(46),
                p = a(141),
                b = a(215),
                v = a(1694),
                E = a(28),
                y = a(1757),
                g = a(1696),
                h = a(1703),
                _ = a(44),
                N = a(15),
                O = a(1963),
                S = (a(1786), a(1772)),
                A = (a(1754), a(1973)),
                T = a(1692),
                I = a(2056),
                R = a(146),
                w = a(216),
                C = a(1974);

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return k(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? k(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var D = "OCR_ADD_LAYER_SHOWN",
                x = new I.a,
                P = function(e) {
                    var t = e.dimmed,
                        a = void 0 === t || t,
                        o = e.onConfirm,
                        i = e.onClose,
                        c = j(Object(n.useState)(!1), 2),
                        l = c[0],
                        u = c[1],
                        s = Object(w.c)((function() {
                            return Object(S.a)()
                        }), [], {
                            default: void 0
                        });
                    Object(n.useEffect)((function() {
                        if (void 0 !== s) return s ? (x.getItem(D, (function(e) {
                            var t = e.value;
                            u(!t)
                        })), function() {
                            l && x.setItem(D, "y")
                        }) : void 0
                    }), [s, l]), Object(R.b)((function() {
                        return l
                    }));
                    var m = Object(C.a)({
                            callback: o
                        }).callback,
                        d = function() {
                            u(!1), i && i()
                        };
                    return l ? r.a.createElement(v.a, {
                        dimmed: a
                    }, r.a.createElement(b.a, {
                        className: "ly_common ly_ocr"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, r.a.createElement(T.a, {
                        i18nKey: "layer_ocr1"
                    })), r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(T.a, {
                        i18nKey: "layer_ocr2"
                    })), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            m(), d()
                        }
                    }, r.a.createElement(T.a, {
                        i18nKey: "common.confirm"
                    }))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: d
                    }, r.a.createElement(T.a, {
                        i18nKey: "common.close"
                    })))) : null
                },
                L = a(84),
                M = a(225),
                U = a(1732),
                B = a(2024),
                G = a(2025),
                F = a(2064),
                H = a(2026),
                V = a(2027),
                K = a(2028),
                Y = a(2029),
                W = a(2030),
                q = a(2031),
                Z = a(2061),
                z = a(2065),
                $ = a(2032),
                J = a(2062),
                X = a(2033),
                Q = a(1764),
                ee = a(1950),
                te = a(2e3),
                ae = a(1775),
                ne = a(1758);

            function re(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return oe(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? oe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var ie = function(e) {
                    var t = e.value,
                        a = e.onChange,
                        i = Object(m.a)().t,
                        c = Object(N.e)().data.languageTimeZone,
                        u = t.activationDate,
                        s = t.inputsHiredDate,
                        d = re(Object(n.useState)("AUTO"), 2),
                        f = d[0],
                        p = d[1],
                        b = l.DateTime.local({
                            zone: c.timeZone
                        }).plus({
                            day: 1
                        }).toFormat("yyyy. MM. dd");
                    Object(n.useEffect)((function() {
                        p(u ? "RESERVATION" : "AUTO")
                    }), []);
                    var v = function(e) {
                        var n = e.target.value;
                        "AUTO" === n ? (p("AUTO"), a(Object.assign(Object.assign({}, t), {
                            activationDate: void 0
                        }))) : "RESERVATION" === n && (p("RESERVATION"), a(Object.assign(Object.assign({}, t), {
                            activationDate: ""
                        })))
                    };
                    return r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement("em", {
                        className: "emp"
                    }, i("org.noti.requireditem.lbl")), i("mmbr.mmbrinfo.activate")), r.a.createElement("ul", {
                        className: "box pw_option"
                    }, r.a.createElement("li", null, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "auto_activation_type",
                        name: "activation_type",
                        value: "AUTO",
                        checked: "AUTO" === f,
                        onChange: v
                    }), r.a.createElement("label", {
                        htmlFor: "auto_activation_type"
                    }, i("mmbr.mmbrinfo.activatenow.title")), "AUTO" === f && r.a.createElement("p", {
                        className: "txt"
                    }, i("mmbr.mmbrinfo.activatenow.desc"))), r.a.createElement("li", null, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "reserve_activation_type",
                        name: "activation_type",
                        value: "RESERVATION",
                        checked: "RESERVATION" === f,
                        onChange: v
                    }), r.a.createElement("label", {
                        htmlFor: "reserve_activation_type"
                    }, i("mmbr.mmbrinfo.activatelater.title")), "RESERVATION" === f && r.a.createElement(r.a.Fragment, null, r.a.createElement(ne.a, {
                        style: {},
                        value: null != u ? u : "",
                        format: "yyyy. MM. dd",
                        onChange: function(e) {
                            a(Object.assign(Object.assign({}, t), {
                                activationDate: e
                            }))
                        },
                        placeholder: i("mmbr.mmbrinfo.date.plhd"),
                        minValue: b,
                        showTodayButton: !1,
                        timezone: c.timeZone
                    }), r.a.createElement("p", {
                        className: "txt",
                        style: {
                            display: "block"
                        }
                    }, i("mmbr.mmbrinfo.activatelater.desc"))), r.a.createElement("p", {
                        className: "lwds_checkbox_cover active_date_option"
                    }, r.a.createElement(o.e, {
                        label: i("mmbr.mmbrinfo.activate.option"),
                        onChange: function(e) {
                            var n = e.target.checked;
                            a(Object.assign(Object.assign({}, t), {
                                inputsHiredDate: n
                            }))
                        },
                        checked: s
                    })))))
                },
                ce = a(7),
                le = a.n(ce),
                ue = a(45),
                se = a(6),
                me = a(25),
                de = a(1697),
                fe = a(1707),
                pe = a(2057),
                be = a(10),
                ve = function(e) {
                    var t = new URL(se.a.HELP_CENTER_URL),
                        a = t.protocol,
                        n = t.hostname,
                        r = "".concat(a, "//").concat(n);
                    return "".concat(r, "/").concat(e, "/getting-started-guides/join-as-a-member/sign-in-with-created-account")
                };

            function Ee(e) {
                var t = e.id,
                    a = e.pw,
                    n = function(e) {
                        var t = e.language,
                            a = e.region;
                        return se.e ? {
                            downloadUrl: "https://gov-naverworks.com/download"
                        } : ["ko_KR", "ja_JP"].includes(t) ? "kr" === a ? {
                            downloadUrl: "https://naver.worksmobile.com/download/",
                            guideUrl: "ko_KR" === t ? ve("ko") : void 0
                        } : {
                            downloadUrl: "https://lp.line-works.com/family-products-app",
                            guideUrl: "ja_JP" === t ? ve("ja") : void 0
                        } : {
                            downloadUrl: "https://line-works.com/en/download",
                            guideUrl: "jp" === a ? ve("en") : void 0
                        }
                    }({
                        region: e.region,
                        language: e.language
                    }),
                    r = n.downloadUrl,
                    o = n.guideUrl,
                    i = "".concat(be.a.t("mmbr.share.message.title"), "\n").concat(be.a.t("mmbr.share.message.id", {
                        id: t
                    }), "\n").concat(be.a.t("mmbr.share.message.pw", {
                        pw: a
                    }), "\n\n").concat(be.a.t("mmbr.share.message.guide.download"), "\n").concat(r, "\n").concat(o ? "\n".concat(be.a.t("mmbr.share.message.guide.login"), "\n").concat(o, "\n") : "");
                return encodeURIComponent(i)
            }

            function ye(e) {
                return (ye = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ge(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function he(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ge(Object(a), !0).forEach((function(t) {
                        _e(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : ge(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function _e(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ye(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != ye(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ye(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Ne(e, t, a, n, r, o, i) {
                try {
                    var c = e[o](i),
                        l = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(l) : Promise.resolve(l).then(n, r)
            }

            function Oe(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var o = e.apply(t, a);

                        function i(e) {
                            Ne(o, n, r, i, c, "next", e)
                        }

                        function c(e) {
                            Ne(o, n, r, i, c, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function Se(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ae(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Ae(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Te = se.a.WP_MANAGER_URL;

            function Ie(e) {
                var t = e.data,
                    a = e.createdUser,
                    o = e.onAgain,
                    i = e.onClose,
                    u = Object(m.a)().t,
                    s = Object(N.e)().data,
                    d = s.domainSyncConfig.ssoUse,
                    f = s.gsaasProducts,
                    E = s.region,
                    y = s.connectionInfos.ncp.connected,
                    h = t.name,
                    _ = t.activationDate,
                    O = a.licenseAssignedResult,
                    S = Se(t.organizations, 1)[0].accountId,
                    A = d ? p.c.USER : t.passwordCreation,
                    I = a.password,
                    R = Se(Object(n.useState)(t.privateEmail), 2),
                    w = R[0],
                    C = R[1],
                    j = Se(Object(n.useState)(!0), 2),
                    k = j[0],
                    D = j[1],
                    x = Se(Object(n.useState)(""), 2),
                    P = x[0],
                    M = x[1],
                    U = Se(Object(n.useState)(!1), 2),
                    B = U[0],
                    G = U[1],
                    F = Se(Object(n.useState)(!1), 2),
                    H = F[0],
                    V = F[1],
                    K = Se(Object(n.useState)("empty"), 2),
                    Y = K[0],
                    W = K[1],
                    q = Object(g.c)(),
                    Z = Object(L.b)(),
                    z = function() {
                        var e = Oe(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (t) {
                                            e.next = 3;
                                            break
                                        }
                                        return W("empty"), e.abrupt("return");
                                    case 3:
                                        return e.prev = 3, e.next = 6, q.post("/contact/adminapi/v1/users/validations/private-email", {
                                            value: t
                                        });
                                    case 6:
                                        W(null), e.next = 12;
                                        break;
                                    case 9:
                                        e.prev = 9, e.t0 = e.catch(3), W(u("mmbr.mmbrinfo.ertxt.personalemail.invalid"));
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [3, 9]
                            ])
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    $ = Object(n.useCallback)(le.a.debounce(z, 300, !1), []);
                Object(n.useEffect)((function() {
                    $(P)
                }), [P]);
                var J = function() {
                    var e = Oe(regeneratorRuntime.mark((function e() {
                        var t;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = w || P, e.prev = 1, e.next = 4, z(t);
                                case 4:
                                    return e.next = 6, q.post("/contact/adminapi/v1/users/".concat(a.id, "/password/send-email"), {
                                        email: t,
                                        password: a.password,
                                        saveToPrivateEmail: H
                                    });
                                case 6:
                                    !w && H && (C(t), V(!1)), M(""), G(!1), Object(de.a)(u("mmbr.toast.resetpw.mailsend.complete")), e.next = 15;
                                    break;
                                case 12:
                                    e.prev = 12, e.t0 = e.catch(1), console.warn(e.t0);
                                case 15:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [1, 12]
                        ])
                    })));
                    return function() {
                        return e.apply(this, arguments)
                    }
                }();
                return r.a.createElement(v.a, null, r.a.createElement(b.a, {
                    className: "ly_common ly_page ly_member_added"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, u("mmbr.addcomplete.lyrtit")), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: i
                }, u("common.confirm")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: o
                }, u("mmbr.addcomplete.btn.addmore"))), r.a.createElement("div", {
                    className: "scroller"
                }, !d && r.a.createElement("p", {
                    className: "desc"
                }, A === p.c.USER && r.a.createElement(r.a.Fragment, null, u(_ ? "mmbr.addcomplete.desc2" : "mmbr.addcomplete.desc.mmbrcreate")), A !== p.c.USER && r.a.createElement(r.a.Fragment, null, u("mmbr.addcomplete.desc.admincreate"))), r.a.createElement("ul", {
                    className: "set_pw_box"
                }, r.a.createElement("li", null, r.a.createElement("i", {
                    className: "h_txt"
                }, u("common.name")), r.a.createElement("span", null, h.lastName, h.firstName)), r.a.createElement("li", null, r.a.createElement("i", {
                    className: "h_txt"
                }, "ID"), r.a.createElement("span", null, S)), A !== p.c.USER && r.a.createElement("li", null, r.a.createElement("i", {
                    className: "h_txt"
                }, u("common.pw")), r.a.createElement("span", null, k ? le.a.repeat("*", I.length) : I), r.a.createElement("button", {
                    type: "button",
                    className: c()("btn_masking", {
                        show: !k
                    }),
                    onClick: function() {
                        return D(!k)
                    }
                }, r.a.createElement("i", null, u("common.pw")))), _ && r.a.createElement("li", null, r.a.createElement("i", {
                    className: "h_txt"
                }, r.a.createElement(T.a, {
                    i18nKey: "mmbr.addcomplete.activate.title"
                })), r.a.createElement("span", null, _, r.a.createElement("br", null), r.a.createElement("span", {
                    className: "point"
                }, u("mmbr.addcomplete.activate.desc")))), "jp" === E && r.a.createElement("li", null, r.a.createElement("i", {
                    className: "h_txt"
                }, u("mmbr.addmmbr.license")), r.a.createElement("span", null, le.a.isEmpty(O) ? u("mmbr.addmmbr.license.none") : O.map((function(e) {
                    var t = e.productCode;
                    return fe.d[t]
                })).join(",")))), y && f.hasSupport && r.a.createElement("p", {
                    className: "lw_note"
                }, u("mmbr.addcomplete.wp.desc"), " ", r.a.createElement(L.a, {
                    href: "".concat(Te, "/member"),
                    className: "link"
                }, u("mmbr.addcomplete.wp.link"))), A !== p.c.USER && r.a.createElement("div", {
                    className: "set_pw_task"
                }, r.a.createElement("div", {
                    className: "submit"
                }, !ue.isMobile && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        var e = [he({
                            name: "".concat(h.lastName).concat(h.firstName),
                            email: S,
                            password: I,
                            expiryDate: l.DateTime.fromFormat(a.passwordExpiredDate, "yyyy-LL-dd").toFormat(pe.a)
                        }, _ ? {
                            activationDate: l.DateTime.fromFormat(_, "yyyy. LL. dd").toFormat(pe.a)
                        } : {})];
                        ! function() {
                            var t = [];
                            Array.from(document.getElementsByTagName("link")).forEach((function(e) {
                                var a = e.href;
                                return /main.css/.test(a) && t.push(a)
                            }));
                            var a = (i = t[0], '<link rel="stylesheet" type="text/css" href="'.concat(i, '" onload="javascript:printPage()}">')),
                                n = e.map((function(e) {
                                    return Object(pe.c)(e)
                                })).join('<div style="page-break-before:always"></div>'),
                                r = Object(pe.d)(n, me.a),
                                o = window.open("", "print", "width=800, height=900");
                            var i;
                            o.document.open(), o.document.write(r), o.document.write(a), o.document.close()
                        }()
                    }
                }, u("mmbr.resetpw.complete.btn.print")), r.a.createElement("button", {
                    type: "button",
                    className: c()("lw_btn_drop", {
                        on: B
                    }),
                    onClick: function() {
                        w ? J() : G(!B)
                    }
                }, u("mmbr.resetpw.complete.btn.mailsend"), !w && r.a.createElement("i", {
                    className: "ico"
                })), ue.isMobile && r.a.createElement(r.a.Fragment, null, !se.e && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        var e = Ee({
                            id: S,
                            pw: I,
                            region: E,
                            language: me.a
                        });
                        Z.open("https://line.me/R/msg/text/?".concat(e))
                    }
                }, u("mmbr.resetpw.complete.btn.share.line")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        ! function(e) {
                            window.location.href = "sms:".concat(ue.isAndroid ? "?" : "&", "body=").concat(e)
                        }(Ee({
                            id: S,
                            pw: I,
                            region: E,
                            language: me.a
                        }))
                    }
                }, u("mmbr.resetpw.complete.btn.share.sms")))), B && r.a.createElement("div", {
                    className: "submit",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("div", {
                    className: "fm"
                }, r.a.createElement("input", {
                    type: "text",
                    className: c()({
                        invalid: !!Y && "empty" !== Y
                    }),
                    placeholder: u("mmbr.resetpw.mailsend.plhd"),
                    value: P,
                    onChange: function(e) {
                        var t = e.target.value.trim();
                        M(t)
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    disabled: !!Y,
                    onClick: J
                }, u("mmbr.resendinvitemail.btn.send"))), !!Y && "empty" !== Y && r.a.createElement("p", {
                    className: "msg_alert"
                }, r.a.createElement("em", null, Y)), r.a.createElement("p", {
                    className: "chk_save"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_save2_email",
                    checked: !!H,
                    disabled: !!Y,
                    onChange: function() {
                        return V(!H)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "chk_save2_email"
                }, u("mmbr.resendinvitemail.opn.savemail"))))))))
            }
            Ie.propTypes = {
                data: s.a.object.isRequired,
                createdUser: s.a.object.isRequired,
                onAgain: s.a.func.isRequired,
                onClose: s.a.func.isRequired
            };
            var Re = Ie,
                we = a(69),
                Ce = a(1711),
                je = a(1742),
                ke = a(4),
                De = a(37);

            function xe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Pe(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Pe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Le = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                Me = function(e) {
                    var t = e.checkList,
                        a = e.onChange,
                        i = e.onActivationReserved,
                        l = Object(m.a)().t,
                        u = Object(L.b)(),
                        s = Object(Ce.h)(),
                        d = xe(Object(n.useState)([]), 2),
                        p = d[0],
                        b = d[1],
                        v = xe(Object(n.useState)(!1), 2),
                        E = v[0],
                        y = v[1],
                        g = function() {
                            return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, f.h.getMenuCodes();
                                        case 2:
                                            if (t = e.sent, a = t.some((function(e) {
                                                    return s.some((function(t) {
                                                        return t.id === je.a.PURCHASE_BILLING_USAGE_STATUS && e === t.code
                                                    }))
                                                })), n = t.some((function(e) {
                                                    return s.some((function(t) {
                                                        return t.id === je.a.PURCHASE_BILLING_APPLY_PRODUCT && e === t.code
                                                    }))
                                                })), !(p.length > 0)) {
                                                e.next = 11;
                                                break
                                            }
                                            if (a) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.abrupt("return", Object(_.a)({
                                                title: l("mmbr.addmmbr.license.link.block.tit"),
                                                description: l("mmbr.addmmbr.license.link.block.desc")
                                            }));
                                        case 8:
                                            u.open("/billing/usage-status"), e.next = 14;
                                            break;
                                        case 11:
                                            if (n) {
                                                e.next = 13;
                                                break
                                            }
                                            return e.abrupt("return", Object(_.a)({
                                                title: l("mmbr.addmmbr.license.link.block.tit"),
                                                description: l("mmbr.addmmbr.license.link.block.desc")
                                            }));
                                        case 13:
                                            u.open("/billing/apply-product");
                                        case 14:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        h = function(e, t) {
                            var n = t.target.checked;
                            a(e, n)
                        };
                    return Object(n.useEffect)((function() {
                        Le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, y(!0), e.next = 4, we.g.getSubscriptions();
                                    case 4:
                                        return t = e.sent.data.subscriptions, a = t.filter((function(e) {
                                            var t = e.productId;
                                            return Object(ke.o)(t)
                                        })), e.next = 8, Promise.all(a.map((function(e) {
                                            return Le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                var a;
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            return t.next = 2, f.h.getLicenseUserCount(e.productId);
                                                        case 2:
                                                            return a = t.sent.totalCount, t.abrupt("return", {
                                                                productId: e.productId,
                                                                licenseUserCount: a,
                                                                licenseCount: e.licenseCount
                                                            });
                                                        case 4:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        })));
                                    case 8:
                                        n = e.sent, b(n);
                                    case 10:
                                        return e.prev = 10, y(!1), e.finish(10);
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 10, 13]
                            ])
                        })))
                    }), []), E ? null : r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, l("mmbr.addmmbr.license.assign")), r.a.createElement("ul", {
                        className: "box pw_option"
                    }, 0 === p.length && r.a.createElement("li", null, r.a.createElement("div", {
                        className: "lwds_empty_nofunc"
                    }, r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "lwds_empty_desc"
                    }, r.a.createElement(T.a, {
                        i18nKey: "mmbr.addmmbr.license.none.desc"
                    })), !ue.isMobile && r.a.createElement("a", {
                        href: "#",
                        className: "lwds_empty_link",
                        onClick: Object(De.a)(g)
                    }, l("mmbr.addmmbr.license.desc.link"))))), p.length > 0 && r.a.createElement(r.a.Fragment, null, p.map((function(e) {
                        var a = e.productId,
                            n = e.licenseUserCount,
                            l = e.licenseCount,
                            u = l - n;
                        return r.a.createElement("li", null, r.a.createElement(o.e, {
                            label: r.a.createElement(r.a.Fragment, null, fe.d[a], " ", r.a.createElement(T.a, {
                                i18nKey: "mmbr.addmmbr.license.available.total",
                                values: {
                                    0: u,
                                    1: l
                                },
                                components: [r.a.createElement("span", {
                                    className: c()("cnt", {
                                        point_red: 0 === u
                                    })
                                })]
                            })),
                            disabled: i || 0 === u,
                            checked: t.includes(a),
                            onChange: function(e) {
                                return h(a, e)
                            }
                        }))
                    })), r.a.createElement("li", null, r.a.createElement("p", {
                        className: "lw_note"
                    }, r.a.createElement(T.a, {
                        i18nKey: "mmbr.addmmbr.license.desc"
                    }), " ", !ue.isMobile && r.a.createElement("a", {
                        href: "#",
                        className: "link",
                        onClick: Object(De.a)(g)
                    }, l("mmbr.addmmbr.license.desc.link"))), i && r.a.createElement("p", {
                        className: "lw_note warn"
                    }, r.a.createElement(T.a, {
                        i18nKey: "mmbr.addmmbr.license.assign.block.desc"
                    }))))))
                },
                Ue = a(1971),
                Be = a(175);

            function Ge(e, t) {
                return He(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || Ke(e, t) || Fe()
            }

            function Fe() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }

            function He(e) {
                if (Array.isArray(e)) return e
            }

            function Ve(e) {
                return function(e) {
                    if (Array.isArray(e)) return We(e)
                }(e) || Ye(e) || Ke(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ke(e, t) {
                if (e) {
                    if ("string" == typeof e) return We(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? We(e, t) : void 0
                }
            }

            function Ye(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }

            function We(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var qe = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                Ze = [].concat(Ve(Ue.defaultCountryList), Ve(Ue.otherCountryList)).map((function(e) {
                    return {
                        countryCodeView: e.countryCodeView,
                        countryCode: e.countryCode
                    }
                })),
                ze = /^[a-zA-Z.]+$/,
                $e = ["gmail", "yahoo", "softbank", "ezweb", "docomo", "outlook", "hotmail", "icloud", "me", "mac"],
                Je = function(e) {
                    var t = e.form,
                        a = e.changePasswordCreation,
                        o = e.changeShowDetail,
                        i = e.changeAccountId,
                        c = Ge(Object(n.useState)(), 2),
                        l = c[0],
                        u = c[1];
                    Object(n.useEffect)((function() {
                        f.h.getCompanyInfo().then((function(e) {
                            var t, a = e.data;
                            u(null === (t = null == a ? void 0 : a.languageTimeZoneDTO) || void 0 === t ? void 0 : t.language)
                        }))
                    }), []);
                    var s = l === E.h.ja_JP && me.a === E.h.ja_JP,
                        m = function(e, n) {
                            return qe(void 0, void 0, void 0, regeneratorRuntime.mark((function c() {
                                var l, u, m, d, f, b, v, E, y, g, h, _, N, O, S, A, I, R, w;
                                return regeneratorRuntime.wrap((function(c) {
                                    for (;;) switch (c.prev = c.next) {
                                        case 0:
                                            if (Be.a.show(), c.prev = 1, !n) {
                                                c.next = 4;
                                                break
                                            }
                                            throw new Error(n);
                                        case 4:
                                            if (l = t.update, u = e.name, m = void 0 === u ? {} : u, d = e.emails, f = void 0 === d ? [] : d, b = e.locations, v = void 0 === b ? [] : b, E = e.telephones, y = void 0 === E ? [] : E, l(s ? {
                                                    name: m
                                                } : {
                                                    name: Object.assign(Object.assign({}, m), {
                                                        phoneticFirstName: "",
                                                        phoneticLastName: ""
                                                    })
                                                }), a({
                                                    passwordCreation: p.c.AUTO
                                                }), g = !1, f.forEach((function(e) {
                                                    var t = e.content,
                                                        n = Ge(t.split("@"), 2),
                                                        r = n[0],
                                                        o = n[1];
                                                    $e.find((function(e) {
                                                        return o.includes(e)
                                                    })) ? a({
                                                        privateEmail: t,
                                                        invitationEmail: t,
                                                        passwordCreation: p.c.USER
                                                    }) : (g = !0, i(r))
                                                })), v.forEach((function(e) {
                                                    var t = e.content;
                                                    l({
                                                        location: t
                                                    })
                                                })), y.forEach((function(e) {
                                                    var t, a = e.content;
                                                    switch (e.typeCode) {
                                                        case "MOBILE":
                                                            var n = Ze.find((function(e) {
                                                                var t = e.countryCodeView,
                                                                    n = e.countryCode;
                                                                return a.startsWith(t) || a.startsWith(n)
                                                            }));
                                                            if (n) {
                                                                var r = n.countryCode,
                                                                    o = a.split(r),
                                                                    i = He(t = o) || Ye(t) || Ke(t) || Fe(),
                                                                    c = (i[0], i.slice(1).join(r));
                                                                l({
                                                                    mobilePhone: c.startsWith("-") ? c.slice(1) : c.trim(),
                                                                    mobilePhoneCountryCode: n.countryCodeView
                                                                })
                                                            } else l({
                                                                mobilePhone: a,
                                                                mobilePhoneCountryCode: "+81"
                                                            });
                                                            break;
                                                        case "WORK":
                                                            l({
                                                                workPhone: a
                                                            })
                                                    }
                                                })), g) {
                                                c.next = 38;
                                                break
                                            }
                                            if (h = m.firstName, _ = void 0 === h ? "" : h, N = m.lastName, O = void 0 === N ? "" : N, _ = _.replace(",", "."), O = O.replace(",", "."), S = ze.test(_), A = ze.test(O), I = "", !S || !A) {
                                                c.next = 23;
                                                break
                                            }
                                            I = "".concat(_.toLowerCase(), ".").concat(O.toLowerCase()), c.next = 36;
                                            break;
                                        case 23:
                                            if (_ || !A) {
                                                c.next = 27;
                                                break
                                            }
                                            I = O.toLowerCase(), c.next = 36;
                                            break;
                                        case 27:
                                            if (O || !S) {
                                                c.next = 31;
                                                break
                                            }
                                            I = _.toLowerCase(), c.next = 36;
                                            break;
                                        case 31:
                                            return c.next = 33, p.f.getRecommendedID({
                                                firstName: _ || m.phoneticFirstName || "",
                                                lastName: O || m.phoneticLastName || ""
                                            });
                                        case 33:
                                            R = c.sent, w = R.data, I = w;
                                        case 36:
                                            I = I.replace(/\.{2,}/g, ".").replace(/^\./, "").replace(/\.$/, ""), i(I, !0);
                                        case 38:
                                            o(!0), Object(de.a)(r.a.createElement(T.a, {
                                                i18nKey: "toast_ocr"
                                            })), c.next = 46;
                                            break;
                                        case 42:
                                            c.prev = 42, c.t0 = c.catch(1), console.log(c.t0), Object(de.a)(r.a.createElement(T.a, {
                                                i18nKey: "common.error.500.temp-error"
                                            }));
                                        case 46:
                                            return c.prev = 46, Be.a.hide(), c.finish(46);
                                        case 49:
                                        case "end":
                                            return c.stop()
                                    }
                                }), c, null, [
                                    [1, 42, 46, 49]
                                ])
                            })))
                        };
                    return l ? r.a.createElement("div", {
                        className: "ocr_cover"
                    }, r.a.createElement(A.a, {
                        callback: m,
                        className: "btn_ocr"
                    }, r.a.createElement(T.a, {
                        i18nKey: "button_ocr"
                    })), r.a.createElement(P, {
                        onConfirm: m
                    })) : null
                },
                Xe = a(1762),
                Qe = a(1933),
                et = a(1967);

            function tt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return at(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? at(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function at(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function nt() {
                var e, t = null === (e = sessionStorage) || void 0 === e ? void 0 : e.getItem("MEMBER-PASSWORD-TYPE");
                return t in p.c ? t : p.c.AUTO
            }

            function rt(e) {
                var t = e.form,
                    a = e.pwTypeRef,
                    o = e.invalidBind,
                    i = e.saveEmail,
                    l = e.onChangeSaveEmail,
                    u = Object(m.a)().t,
                    s = tt(Object(n.useState)(!0), 2),
                    d = s[0],
                    f = s[1],
                    b = tt(Object(n.useState)(!1), 2),
                    v = b[0],
                    E = b[1],
                    y = o.value,
                    g = o.clear,
                    h = a.current || t.value.passwordCreation,
                    _ = function(e) {
                        var n = e.target.value;
                        t.update({
                            passwordCreation: n,
                            password: "",
                            invitationEmail: "",
                            changePasswordAtNextLogin: !0
                        }), f(!0), l(!1), g(Qe.b.PASSWORD), g(Qe.b.INVITATION_EMAIL), a.current = n
                    },
                    N = function(e) {
                        var a = e.target.checked;
                        t.update({
                            changePasswordAtNextLogin: a
                        })
                    };
                return r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, u("org.noti.requireditem.lbl")), u("mmbr.mmbrinfo.lbl.pw")), r.a.createElement("ul", {
                    className: "box pw_option"
                }, r.a.createElement("li", null, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "pw_auto",
                    name: "pw",
                    value: p.c.AUTO,
                    checked: h === p.c.AUTO,
                    onChange: _
                }), r.a.createElement("label", {
                    htmlFor: "pw_auto"
                }, u("mmbr.mmbrinfo.pw.opn.auto.tit")), t.value.passwordCreation === p.c.AUTO && r.a.createElement("p", {
                    className: "under_check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check01",
                    name: "changePasswordAtNextLogin",
                    checked: t.value.changePasswordAtNextLogin,
                    onChange: N
                }), r.a.createElement("label", {
                    htmlFor: "check01"
                }, u("mmbr.mmbrinfo.pw.admin.option")))), r.a.createElement("li", null, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "pw_admin",
                    name: "pw",
                    value: p.c.ADMIN,
                    checked: h === p.c.ADMIN,
                    onChange: _
                }), r.a.createElement("label", {
                    htmlFor: "pw_admin"
                }, u("mmbr.mmbrinfo.pw.opn.admincreate")), h === p.c.ADMIN && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: c()("pw_regis", {
                        focus: v
                    }),
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("input", {
                    type: d ? "password" : "text",
                    placeholder: u("mmbr.mmbrinfo.lbl.pw"),
                    value: t.value.password,
                    className: c()({
                        invalid: !!y[Qe.b.PASSWORD]
                    }),
                    maxLength: 100,
                    onFocus: function() {
                        return E(!0)
                    },
                    onBlur: function(e) {
                        o.validate(Qe.b.PASSWORD, et.j)(e), E(!1)
                    },
                    onChange: function(e) {
                        return t.update({
                            password: e.target.value
                        })
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: c()("btn_masking", {
                        show: !d
                    }),
                    onClick: function() {
                        return f(!d)
                    }
                }, "비밀번호 노출")), r.a.createElement(Xe.a, {
                    message: y[Qe.b.PASSWORD]
                }), r.a.createElement("p", {
                    className: "under_check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check01",
                    name: "changePasswordAtNextLogin",
                    checked: t.value.changePasswordAtNextLogin,
                    onChange: N
                }), r.a.createElement("label", {
                    htmlFor: "check01"
                }, u("mmbr.mmbrinfo.pw.admin.option"))))), r.a.createElement("li", null, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "pw_user",
                    name: "pw",
                    value: p.c.USER,
                    checked: h === p.c.USER,
                    onChange: _
                }), r.a.createElement("label", {
                    htmlFor: "pw_user"
                }, u("mmbr.mmbrinfo.pw.opn.mmbrcreate")), h === p.c.USER && r.a.createElement("div", {
                    className: "pw_user",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("input", {
                    type: "text",
                    className: c()("lw_input", {
                        invalid: y[Qe.b.INVITATION_EMAIL]
                    }),
                    placeholder: u("mmbr.add.plhd.personalemail"),
                    value: t.value.invitationEmail,
                    maxLength: 255,
                    onChange: function(e) {
                        return t.update({
                            invitationEmail: e.target.value.trim()
                        })
                    },
                    onBlur: o.validate(Qe.b.INVITATION_EMAIL, et.g)
                }), r.a.createElement(Xe.a, {
                    message: y[Qe.b.INVITATION_EMAIL]
                }), r.a.createElement("p", {
                    className: "save_email"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "save_email",
                    name: "save_email",
                    checked: i,
                    disabled: !t.value.invitationEmail || y[Qe.b.INVITATION_EMAIL],
                    onChange: function(e) {
                        return l(e.target.checked)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "save_email"
                }, u("mmbr.resendinvitemail.opn.savemail")))))))
            }
            rt.propTypes = {
                form: s.a.object.isRequired,
                pwTypeRef: s.a.object.isRequired,
                invalidBind: s.a.object.isRequired,
                saveEmail: s.a.bool.isRequired,
                onChangeSaveEmail: s.a.func.isRequired
            };
            var ot = rt,
                it = a(2112),
                ct = a(2111);

            function lt(e) {
                return (lt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ut(e) {
                return function(e) {
                    if (Array.isArray(e)) return Et(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || vt(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function st(e, t, a, n, r, o, i) {
                try {
                    var c = e[o](i),
                        l = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(l) : Promise.resolve(l).then(n, r)
            }

            function mt(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var o = e.apply(t, a);

                        function i(e) {
                            st(o, n, r, i, c, "next", e)
                        }

                        function c(e) {
                            st(o, n, r, i, c, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function dt(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function ft(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? dt(Object(a), !0).forEach((function(t) {
                        pt(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : dt(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function pt(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != lt(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != lt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == lt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function bt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || vt(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function vt(e, t) {
                if (e) {
                    if ("string" == typeof e) return Et(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Et(e, t) : void 0
                }
            }

            function Et(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function yt(e) {
                var t = e.defaultOrgUnit,
                    a = e.onClose,
                    i = Object(m.a)().t,
                    u = Object(N.e)(),
                    s = u.data,
                    A = u.ui.view,
                    T = s.product,
                    I = s.gsaasProducts,
                    R = s.services,
                    C = s.domain,
                    j = s.domainId,
                    k = s.languageTimeZone.language,
                    D = s.domainSyncConfig.ssoUse,
                    x = s.verticalCode,
                    P = s.region,
                    ne = Object(d.a)("".concat(j, "/positions"), (function() {
                        return p.f.getPositions({
                            domainId: j
                        }).then((function(e) {
                            return e.data
                        }))
                    })).data,
                    re = Object(ae.e)(),
                    oe = Object(ee.a)().isRequired,
                    ce = Object(g.c)(),
                    le = bt(Object(n.useState)(null), 2),
                    ue = le[0],
                    se = le[1],
                    me = bt(Object(n.useState)(!1), 2),
                    de = me[0],
                    fe = me[1],
                    pe = bt(Object(n.useState)(null), 2),
                    be = pe[0],
                    ve = pe[1],
                    Ee = bt(Object(n.useState)(!1), 2),
                    ye = Ee[0],
                    ge = Ee[1],
                    he = bt(Object(n.useState)(!1), 2),
                    _e = he[0],
                    Ne = he[1],
                    Oe = bt(Object(n.useState)([]), 2),
                    Se = Oe[0],
                    Ae = Oe[1],
                    Te = Object(n.useRef)(!1),
                    Ie = Object(L.b)(),
                    we = Object(w.c)((function() {
                        return p.f.getCustomFieldConfigs().then((function(e) {
                            return e.data.customInfo
                        }))
                    }), []),
                    Ce = bt(Object(ct.b)(), 5),
                    je = Ce[0],
                    ke = Ce[1],
                    De = Ce[2],
                    xe = Ce[3],
                    Pe = Ce[4],
                    Le = Object(y.a)({
                        language: k,
                        aliasEmails: [],
                        birthday: {
                            calendarType: "S",
                            content: ""
                        },
                        deletedPhoto: !1,
                        employmentTypeId: 0,
                        externalKey: "",
                        hiredDate: "",
                        i18nNames: [],
                        invitationEmail: "",
                        levelId: 0,
                        location: "",
                        messenger: {
                            content: "",
                            customType: "",
                            type: ""
                        },
                        mobilePhone: "",
                        mobilePhoneCountryCode: "",
                        name: {
                            firstName: "",
                            lastName: "",
                            phoneticFirstName: "",
                            phoneticLastName: ""
                        },
                        nickName: "",
                        organizations: [{
                            domainId: j,
                            accountId: "",
                            orgUnits: t && t.id ? [ft(ft({}, t), {}, {
                                manager: !1,
                                represent: !0
                            })] : [],
                            represent: !0
                        }],
                        password: "",
                        passwordCreation: D ? null : nt(),
                        photoPath: "",
                        privateEmail: "",
                        relations: [],
                        task: "",
                        workPhone: "",
                        activationDate: void 0,
                        employeeNumber: "",
                        changePasswordAtNextLogin: !0,
                        custom: {}
                    });
                Object(n.useEffect)((function() {
                    var e = Object(H.a)(Le.value.custom, we);
                    Le.update({
                        custom: e
                    })
                }), [we]);
                var Ue, Be, Ge = (Ue = Le.value, Be = Object(n.useRef)(Ue), function(e) {
                        return e !== Be.current
                    }),
                    Fe = Object(n.useRef)(null),
                    He = Object(n.useRef)(null),
                    Ve = Object(n.useMemo)((function() {
                        return Le.value.organizations.find((function(e) {
                            return e.represent
                        }))
                    }), [Le.value.organizations]),
                    Ke = Object(n.useMemo)((function() {
                        return Le.value.aliasEmails.length
                    }), [Le.value.aliasEmails]),
                    Ye = function() {
                        var e = mt(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (Ge(Le.value)) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", a());
                                    case 2:
                                        return e.next = 4, Object(_.c)((function(e, t) {
                                            return {
                                                title: i("mmbr.mmbrinfo.alert.confirmcancel"),
                                                onConfirm: function() {
                                                    a(), e()
                                                },
                                                onCancel: t
                                            }
                                        }));
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    We = function() {
                        var e = mt(regeneratorRuntime.mark((function e() {
                            var t, a, n, r, o, c, l, u, s, m, d, b, v, E, y, g, h;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!Te.current) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (t = _t(Le.value.custom), a = t.valid, n = t.errorData, e.prev = 3, Te.current = !0, r = Le.value.passwordCreation, "" !== Le.value.activationDate) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.abrupt("return", Object(_.a)(i("mmbr.activate.alert.mandatory")));
                                    case 8:
                                        return e.next = 10, ce({
                                            method: "post",
                                            url: "/contact/adminapi/v1/users",
                                            data: ft(ft({}, Le.value), {}, {
                                                organizations: Le.value.organizations.map((function(e) {
                                                    return ft(ft({}, e), {}, {
                                                        orgUnits: e.orgUnits.filter((function(e, t, a) {
                                                            var n = e.id;
                                                            return a.findIndex((function(e) {
                                                                return e.id === n
                                                            })) === t
                                                        }))
                                                    })
                                                })),
                                                activationDate: Object(Q.a)(Le.value.activationDate, "yyyy. MM. dd", "yyyy-MM-dd"),
                                                password: r === p.c.ADMIN ? Le.value.password : "",
                                                invitationEmail: r === p.c.USER ? Le.value.invitationEmail : "",
                                                aliasEmails: Le.value.aliasEmails.filter((function(e) {
                                                    return !e.startsWith("@")
                                                })),
                                                relations: Le.value.relations.filter((function(e) {
                                                    var t = e.name,
                                                        a = e.userId;
                                                    return !!t && !!a
                                                })),
                                                custom: Object(H.b)(Le.value.custom, we)
                                            })
                                        });
                                    case 10:
                                        if (o = e.sent, c = o.data, !(Se.length > 0)) {
                                            e.next = 26;
                                            break
                                        }
                                        return e.prev = 13, e.next = 16, f.h.modifyUsersLicenseInfo(j, c.id, Se);
                                    case 16:
                                        l = e.sent.data, ve(ft(ft({}, c), {}, {
                                            licenseAssignedResult: l
                                        })), e.next = 24;
                                        break;
                                    case 20:
                                        return e.prev = 20, e.t0 = e.catch(13), Object(_.c)({
                                            type: "alert",
                                            title: i("mmbr.addmmbr.license.time.over.error.tit"),
                                            description: i("mmbr.addmmbr.license.time.over.error.desc"),
                                            onConfirm: _.c.close
                                        }), e.abrupt("return");
                                    case 24:
                                        e.next = 27;
                                        break;
                                    case 26:
                                        ve(c);
                                    case 27:
                                        r && (N = r, O = void 0, null === (O = sessionStorage) || void 0 === O || O.setItem("MEMBER-PASSWORD-TYPE", N)), e.next = 57;
                                        break;
                                    case 30:
                                        if (e.prev = 30, e.t1 = e.catch(3), u = e.t1.response, s = u.status, m = void 0 === s ? "" : s, d = u.statusText, b = void 0 === d ? "" : d, v = u.data, "EXCEEDED" !== (E = void 0 === v ? {} : v).code) {
                                            e.next = 42;
                                            break
                                        }
                                        return re.open(), e.abrupt("return");
                                    case 42:
                                        if ("INVALID" !== E.code || "activationDate" !== E.message) {
                                            e.next = 45;
                                            break
                                        }
                                        return Object(_.c)({
                                            type: "alert",
                                            title: i("mmbr.activate.alert.tzerror_tit"),
                                            description: i("mmbr.activate.alert.tzerror_desc"),
                                            onConfirm: _.c.close
                                        }), e.abrupt("return");
                                    case 45:
                                        if (y = E.message, !(g = Object(et.n)(E, y))) {
                                            e.next = 52;
                                            break
                                        }
                                        ke(ft(ft({}, je), {}, pt({}, y, g))), Object(_.c)({
                                            type: "alert",
                                            title: Object(ct.c)(g),
                                            onConfirm: _.c.close
                                        }), e.next = 57;
                                        break;
                                    case 52:
                                        if (a) {
                                            e.next = 56;
                                            break
                                        }
                                        return h = Object(H.d)(n), Object(_.a)(h), e.abrupt("return");
                                    case 56:
                                        Object(_.c)({
                                            type: "alert",
                                            title: E.message || E.code || "".concat(m, "(").concat(b, ")"),
                                            onConfirm: _.c.close
                                        });
                                    case 57:
                                        return e.prev = 57, Te.current = !1, e.finish(57);
                                    case 60:
                                    case "end":
                                        return e.stop()
                                }
                                var N, O
                            }), e, null, [
                                [3, 30, 57, 60],
                                [13, 20]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    qe = function() {
                        var e = mt(regeneratorRuntime.mark((function e(t, a) {
                            var n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, ce({
                                            method: "post",
                                            url: "/contact/adminapi/v1/users/photo-upload",
                                            data: Object(U.a)(t)
                                        });
                                    case 2:
                                        n = e.sent, r = n.data, Le.update({
                                            photoPath: r.path,
                                            deletedPhoto: !1
                                        }), se(a);
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t, a) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Ze = function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        Le.update({
                            organizations: [ft(ft({}, Ve), {}, {
                                accountId: t ? e : "".concat(e, "@").concat(C)
                            })]
                        })
                    },
                    ze = function(e, t) {
                        return function(a) {
                            var n = Le.value.organizations.map((function(n) {
                                if (n.domainId !== e) return n;
                                var r = n.orgUnits.map((function(e, n) {
                                    return t !== n ? e : a
                                }));
                                return ft(ft({}, n), {}, {
                                    orgUnits: r
                                })
                            }));
                            Le.update({
                                organizations: n
                            })
                        }
                    },
                    $e = function(e, t) {
                        return function() {
                            var a = Le.value.organizations.map((function(a) {
                                if (a.domainId !== e) return a;
                                var n = a.orgUnits.map((function(e, a) {
                                    return ft(ft({}, e), {}, {
                                        represent: t === a
                                    })
                                }));
                                return ft(ft({}, a), {}, {
                                    orgUnits: n
                                })
                            }));
                            Le.update({
                                organizations: a
                            })
                        }
                    },
                    Xe = function(e) {
                        return function() {
                            He.current = e, vt.open()
                        }
                    },
                    tt = Object(n.useRef)();
                Object(n.useEffect)((function() {
                    tt.current = Le.value
                }), [Le.value]);
                var at = function(e, t) {
                        return function() {
                            var a = Le.value.organizations.map((function(a) {
                                if (a.domainId !== e) return a;
                                var n = a.orgUnits.filter((function(e, a) {
                                    return a !== t
                                }));
                                return n.length && !n.some((function(e) {
                                    return e.represent
                                })) && (n[0].represent = !0), ft(ft({}, a), {}, {
                                    orgUnits: n
                                })
                            }));
                            Le.update({
                                organizations: a
                            })
                        }
                    },
                    rt = function(e) {
                        return function(t) {
                            var a = Le.value.aliasEmails.map((function(a, n) {
                                return e !== n ? a : t
                            }));
                            Le.update({
                                aliasEmails: a
                            })
                        }
                    },
                    lt = function() {
                        var e = Le.value.aliasEmails.concat("@".concat(C));
                        Le.update({
                            aliasEmails: e
                        })
                    },
                    st = function() {
                        var e = Le.value.relations.concat({
                            name: "",
                            relation: x.isEdu ? "parent" : "",
                            userId: ""
                        });
                        Le.update({
                            relations: e
                        })
                    },
                    dt = function(e) {
                        return function(t) {
                            var a = Le.value.relations.map((function(a, n) {
                                return n === e ? t : a
                            }));
                            Le.update({
                                relations: a
                            })
                        }
                    },
                    vt = Object(h.f)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: vt.close
                        }, i("common.close")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: (t = e.selectedItems[0], function() {
                                var e = Le.value.organizations.map((function(e) {
                                    if (e.domainId !== He.current) return e;
                                    var a = e.orgUnits.concat({
                                        represent: 0 === e.orgUnits.length,
                                        id: t.id,
                                        name: t.name
                                    });
                                    return ft(ft({}, e), {}, {
                                        orgUnits: a
                                    })
                                }));
                                Le.update({
                                    organizations: e
                                }), vt.close()
                            })
                        }, i("common.confirm")));
                        var t
                    }), {
                        disabledIds: ((null == Ve ? void 0 : Ve.orgUnits) || []).map((function(e) {
                            return e.id
                        })),
                        supportRename: !0,
                        onRename: function(e) {
                            var t = e.id,
                                a = e.name,
                                n = tt.current.organizations.map((function(e) {
                                    if (e.domainId !== He.current) return e;
                                    var n = e.orgUnits.map((function(e) {
                                        return e.id === t ? ft(ft({}, e), {}, {
                                            name: a
                                        }) : e
                                    }));
                                    return ft(ft({}, e), {}, {
                                        orgUnits: n
                                    })
                                }));
                            Le.update({
                                organizations: n
                            })
                        }
                    });
                Object(M.a)(), Object(n.useEffect)((function() {
                    be || Le.update({
                        passwordCreation: D ? null : nt()
                    })
                }), [be]), Object(n.useEffect)((function() {
                    var e = Le.value.invitationEmail;
                    e && (Le.update({
                        privateEmail: ye ? e : ""
                    }), xe(Qe.b.PRIVATE_EMAIL))
                }), [ye, Le.value.invitationEmail]);
                var Et = Object(w.c)((function() {
                        return Object(S.a)()
                    }), [], {
                        default: !1
                    }),
                    yt = bt(Object(n.useState)({}), 2),
                    gt = yt[0],
                    ht = yt[1],
                    _t = function(e) {
                        var t = Object(H.c)(we, e),
                            a = t.errorData,
                            n = t.hasError;
                        return ht(a), n ? {
                            valid: !1,
                            errorData: a
                        } : {
                            valid: !0,
                            errorData: null
                        }
                    };
                return be ? r.a.createElement(Re, {
                    data: Le.value,
                    createdUser: be,
                    onAgain: function() {
                        Le.reset(), se(null), fe(!1), ve(null), ge(!1)
                    },
                    onClose: function() {
                        a({
                            hasChanges: !0
                        })
                    }
                }) : r.a.createElement(v.a, null, r.a.createElement(b.a, {
                    className: "ly_common ly_page ly_fadein ly_member_add"
                }, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, i("mmbr.addmmbr.lyrtit"), A !== N.d.SMALL && r.a.createElement("button", {
                    type: "button",
                    className: "btn_item_manage",
                    onClick: function() {
                        return Ie.open("/member/users#fields")
                    }
                }, r.a.createElement("span", {
                    className: "custom_tooltip"
                }, i("mmbr.setting.fieldmng")))), (I.isPaid || T.isChargeable) && r.a.createElement("span", {
                    className: "alert"
                }, "* ", i("mmbr.addmmbr.notice"))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: Ye
                }, i("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: We
                }, i("common.add"))), r.a.createElement("div", {
                    className: "scroller"
                }, Et && r.a.createElement(Je, {
                    form: Le,
                    changePasswordCreation: function(e) {
                        if (!D) {
                            var t = e.passwordCreation === p.c.USER;
                            Le.update(e), Fe.current = e.passwordCreation, ge(!!t)
                        }
                    },
                    changeShowDetail: fe,
                    changeAccountId: Ze
                }), r.a.createElement("p", {
                    className: "noti has_msg"
                }, (I.isPaid || T.isChargeable) && r.a.createElement("span", {
                    className: "alert"
                }, "* ", i("mmbr.addmmbr.notice")), r.a.createElement("em", {
                    className: "emp"
                }, i("mmbr.mmbrinfo.required"))), r.a.createElement("div", {
                    className: c()("fm_members", {
                        minimize: !de
                    })
                }, r.a.createElement("div", {
                    className: "member"
                }, r.a.createElement(O.a, {
                    src: ue || E.d,
                    fileExist: !!ue,
                    onChangeThumbFile: qe,
                    onDeleteThumbFile: function() {
                        Le.update({
                            photoPath: void 0,
                            deletedPhoto: !0
                        }), se("")
                    },
                    maxFileByte: 10485760,
                    maxFileByteLabel: "10MB"
                }), r.a.createElement(Z.a, {
                    invalidBind: Pe,
                    Invalid: ct.a,
                    name: Le.value.name,
                    onChangeName: Le.handleChange.name,
                    i18nNames: Le.value.i18nNames,
                    onChangeI18nNames: function(e) {
                        Le.update({
                            i18nNames: e
                        })
                    }
                })), r.a.createElement("div", {
                    className: "body"
                }, r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, i("mmbr.mmbrinfo.lbl.nickname")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: c()("lw_input", "w_limit", {
                        invalid: !!je[Qe.b.NICKNAME]
                    }),
                    placeholder: i("mmbr.mmbrinfo.lbl.nickname"),
                    value: Le.value.nickName,
                    maxLength: 100,
                    onChange: Le.handleChange.nickName,
                    onBlur: Pe.validate(Qe.b.NICKNAME, et.i)
                }), r.a.createElement(ct.a, {
                    message: je[Qe.b.NICKNAME]
                }))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, i("mmbr.mmbrinfo.required")), "ID"), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: c()("lw_input", "w_limit", {
                        invalid: !!je[Qe.b.ACCOUNT_ID]
                    }),
                    placeholder: "ID",
                    value: Ve.accountId.split("@")[0],
                    maxLength: 40,
                    onChange: function(e) {
                        var t = e.currentTarget.value.split("@")[0].trim();
                        Ze(t ? "".concat(t, "@").concat(C) : "", !0)
                    },
                    onBlur: function(e) {
                        Le.value.aliasEmails.includes(Ve.accountId) ? De(Qe.b.ACCOUNT_ID, it.a[Qe.b.ACCOUNT_ID][Qe.a.DUPLICATED]) : Pe.validate(Qe.b.ACCOUNT_ID, et.f)(e)
                    }
                }), r.a.createElement("strong", {
                    className: "domain"
                }, "@", C), r.a.createElement(ct.a, {
                    message: je[Qe.b.ACCOUNT_ID]
                }))), D && r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, i("mmbr.mmbrinfo.required")), "External Key"), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: c()("lw_input", {
                        invalid: je[Qe.b.EXTERNAL_KEY]
                    }),
                    placeholder: "External Key",
                    value: Le.value.externalKey,
                    maxLength: 100,
                    onChange: function(e) {
                        Le.update({
                            externalKey: e.target.value.trim()
                        })
                    },
                    onBlur: Pe.validate(Qe.b.EXTERNAL_KEY, et.c)
                }), r.a.createElement(ct.a, {
                    message: je[Qe.b.EXTERNAL_KEY]
                }))), r.a.createElement(X.a, {
                    value: Le.value.employmentTypeId,
                    onChange: function(e) {
                        Le.update({
                            employmentTypeId: e
                        })
                    }
                }), r.a.createElement(Y.a, {
                    value: Le.value.levelId,
                    autoSet: !0,
                    required: oe("level"),
                    onChange: function(e) {
                        Le.update({
                            levelId: e
                        })
                    }
                }), r.a.createElement("div", {
                    className: c()("field", {
                        set_position: Ve && !!Ve.orgUnits.length
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, oe("position") && r.a.createElement("em", {
                    className: "emp"
                }, i("mmbr.mmbrinfo.required")), (null == ne ? void 0 : ne.length) > 0 ? i("mmbr.mmbrinfo.header.orgposition") : i("common.org")), r.a.createElement("div", {
                    className: "box"
                }, null != Ve && Ve.domainId && Ve.orgUnits.length > 0 ? r.a.createElement(r.a.Fragment, null, Ve.orgUnits.map((function(e, t) {
                    return r.a.createElement(z.a, {
                        domainId: Ve.domainId,
                        key: e.id || t,
                        orgUnit: e,
                        orgUnitList: Ve.orgUnits,
                        useChangeOrg: !0,
                        autoSetPosition: !0,
                        onChangeOrgUnit: ze(Ve.domainId, t),
                        onChangeRepresent: $e(Ve.domainId, t),
                        onClickDelete: at(Ve.domainId, t)
                    })
                })), Ve.orgUnits.length < te.g && r.a.createElement("button", {
                    type: "button",
                    className: "add",
                    onClick: Xe(Ve.domainId)
                }, i("common.add"))) : r.a.createElement("button", {
                    type: "button",
                    className: "generate",
                    onClick: Xe(j)
                }, i("mmbr.mmbrinfo.btn.addaffiliation")))), r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, oe("telephone") && r.a.createElement("em", {
                    className: "emp"
                }, i("mmbr.mmbrinfo.required")), i("mmbr.mmbrinfo.lbl.phone")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: c()("lw_input", {
                        invalid: !!je[Qe.b.WORK_PHONE]
                    }),
                    placeholder: i("mmbr.mmbrinfo.lbl.phone"),
                    value: Le.value.workPhone,
                    maxLength: 100,
                    onChange: Le.handleChange.workPhone,
                    onBlur: Pe.validate(Qe.b.WORK_PHONE, et.k)
                }), r.a.createElement(ct.a, {
                    message: je[Qe.b.WORK_PHONE]
                }))), r.a.createElement(q.a, {
                    mobilePhone: Le.value.mobilePhone,
                    mobilePhoneCountryCode: Le.value.mobilePhoneCountryCode,
                    invalid: je[Qe.b.MOBILE_PHONE],
                    required: oe("cellPhone"),
                    onBlur: Pe.validate(Qe.b.MOBILE_PHONE, et.k),
                    onChangeMobilePhone: Le.handleChange.mobilePhone,
                    onChangeMobilePhoneCountryCode: function(e) {
                        Le.update({
                            mobilePhoneCountryCode: e
                        })
                    }
                }), R.has("mail") && r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, i("mmbr.mmbrinfo.lbl.emailalias")), Le.value.aliasEmails.length ? r.a.createElement("div", {
                    className: "box set_item fm_email"
                }, Le.value.aliasEmails.map((function(e, t) {
                    var a = "aliasEmails[".concat(t, "]");
                    return r.a.createElement(B.a, {
                        key: t,
                        value: e,
                        onChange: rt(t),
                        onClickDelete: function() {
                            xe(a),
                                function(e) {
                                    return function() {
                                        var t = Le.value.aliasEmails.filter((function(t, a) {
                                            return e !== a
                                        }));
                                        Le.update({
                                            aliasEmails: t
                                        })
                                    }
                                }(t)()
                        },
                        invalid: je[a],
                        onBlur: function() {
                            e.startsWith("@") || !((null == Ve ? void 0 : Ve.accountId) === e || 1 < Le.value.aliasEmails.reduce((function(t, a) {
                                return a === e && t++, t
                            }), 0)) ? Pe.custom(a, et.a, e)() : De(a, it.a[Qe.b.ALIAS_EMAILS][Qe.a.DUPLICATED])
                        }
                    })
                })), Ke < 10 && r.a.createElement("button", {
                    type: "button",
                    className: "add",
                    onClick: lt
                }, i("common.add"))) : r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "generate",
                    onClick: lt
                }, i("mmbr.mmbrinfo.btn.addemailalias")))), r.a.createElement($.a, {
                    value: Le.value.privateEmail,
                    invalid: je[Qe.b.PRIVATE_EMAIL],
                    readOnly: ye,
                    required: oe("privateEmail"),
                    onBlur: function() {
                        var e = bt(Le.value.privateEmail.split("@"), 2),
                            t = e[0],
                            a = e[1];
                        Pe.custom(Qe.b.PRIVATE_EMAIL, t && a ? et.m : function() {
                            return !0
                        }, Le.value.privateEmail)()
                    },
                    onChange: function(e) {
                        return Le.update({
                            privateEmail: e
                        })
                    }
                }), r.a.createElement(K.a, {
                    value: Le.value.language,
                    onChange: function(e) {
                        return Le.update({
                            language: e
                        })
                    }
                }), r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, i("mmbr.mmbrinfo.lbl.workplace")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: i("mmbr.mmbrinfo.plhd.workplace"),
                    value: Le.value.location,
                    maxLength: 100,
                    onChange: Le.handleChange.location
                }))), r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, i("mmbr.mmbrinfo.lbl.jobdesc")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: i("mmbr.mmbrinfo.plhd.jobdesc"),
                    value: Le.value.task,
                    maxLength: 100,
                    onChange: Le.handleChange.task
                }))), r.a.createElement(W.a, {
                    messenger: Le.value.messenger,
                    onChangeMessenger: function(e) {
                        return Le.update({
                            messenger: e
                        })
                    }
                }), r.a.createElement(G.a, {
                    birthday: Le.value.birthday,
                    onChangeBirthday: function(e) {
                        return Le.update({
                            birthday: e
                        })
                    }
                }), r.a.createElement(V.a, {
                    value: Le.value.hiredDate,
                    required: oe("hiredDate"),
                    disabled: _e,
                    invalidMessage: je[Qe.b.HIRED_DATE],
                    onChange: Le.handleChange.hiredDate,
                    onBlur: Pe.validate(Qe.b.HIRED_DATE, et.d)
                }), r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, oe("employeeNumber") && r.a.createElement("em", {
                    className: "emp"
                }, i("mmbr.mmbrinfo.required")), i("mmbr.mmbrinfo.empno")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement(o.j, {
                    className: c()("lw_input", {
                        invalid: !!je[Qe.b.EMPLOYEE_NUMBER]
                    }),
                    placeholder: i("mmbr.mmbrinfo.empno"),
                    value: Le.value.employeeNumber,
                    maxLength: 20,
                    onChange: Le.handleChange.employeeNumber,
                    onBlur: Pe.validate(Qe.b.EMPLOYEE_NUMBER, et.b)
                }), r.a.createElement(ct.a, {
                    message: je[Qe.b.EMPLOYEE_NUMBER]
                }))), r.a.createElement("div", {
                    className: "field minor"
                }, r.a.createElement("i", {
                    className: "hd"
                }, i("mmbr.mmbrinfo.lbl.emergcontact")), Le.value.relations.length > 0 ? r.a.createElement("div", {
                    className: "box set_item fm_contact"
                }, Le.value.relations.map((function(e, t) {
                    var a = "relations[".concat(t, "].relation");
                    return r.a.createElement(r.a.Fragment, {
                        key: t
                    }, r.a.createElement(J.a, {
                        key: t,
                        relation: e,
                        relations: Le.value.relations,
                        onChangeRelation: dt(t),
                        onClickDelete: function() {
                            xe(a),
                                function(e) {
                                    return function() {
                                        var t = Le.value.relations.filter((function(t, a) {
                                            return e !== a
                                        }));
                                        Le.update({
                                            relations: t
                                        })
                                    }
                                }(t)()
                        }
                    }))
                })), 10 > Le.value.relations.length && r.a.createElement("button", {
                    type: "button",
                    className: "add",
                    onClick: st
                }, i("common.add"))) : r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "generate",
                    onClick: st
                }, i("mmbr.mmbrinfo.btn.emergcontact")))), we && r.a.createElement(F.a, {
                    customInfo: we,
                    data: Le.value.custom,
                    onChange: function(e) {
                        return Le.update({
                            custom: e
                        })
                    },
                    errorData: gt,
                    onBlurInput: function(e) {
                        _t(e)
                    }
                }), !D && r.a.createElement(ot, {
                    form: Le,
                    pwTypeRef: Fe,
                    invalidBind: Pe,
                    saveEmail: ye,
                    onChangeSaveEmail: ge
                }), r.a.createElement(ie, {
                    value: {
                        activationDate: Le.value.activationDate,
                        inputsHiredDate: _e
                    },
                    onChange: function(e) {
                        var t, a = e.activationDate,
                            n = e.inputsHiredDate,
                            r = {
                                activationDate: a
                            };
                        n ? t = a ? Object(Q.a)(a, "yyyy. MM. dd") : l.DateTime.local().toFormat("yyyyLLdd") : _e && (t = ""), Ne(n), void 0 !== t && Object.assign(r, {
                            hiredDate: t
                        }), Le.update(r), void 0 !== a && Ae([])
                    }
                })), "jp" === P && r.a.createElement(Me, {
                    checkList: Se,
                    onChange: function(e, t) {
                        Ae((function(a) {
                            return t ? [].concat(ut(a), [e]) : a.filter((function(t) {
                                return t !== e
                            }))
                        }))
                    },
                    onActivationReserved: void 0 !== Le.value.activationDate
                })), r.a.createElement("button", {
                    type: "button",
                    className: c()("opt_toggle", {
                        fold: !de
                    }),
                    onClick: function() {
                        return fe(!de)
                    }
                }, i("mmbr.mmbrinfo.btn.showall"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: Ye
                }, i("common.close"))))
            }
            yt.propTypes = {
                defaultOrgUnit: s.a.object,
                onClose: s.a.func.isRequired
            }
        },
        2191: function(e, t, a) {
            "use strict";

            function n(e) {
                return (n = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function r(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function o(e, t) {
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, i(n.key), n)
                }
            }

            function i(e) {
                var t = function(e, t) {
                    if ("object" != n(e) || !e) return e;
                    var a = e[Symbol.toPrimitive];
                    if (void 0 !== a) {
                        var r = a.call(e, t || "default");
                        if ("object" != n(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == n(t) ? t : t + ""
            }

            function c(e, t) {
                return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function l(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var a, n = s(e);
                    if (t) {
                        var r = s(this).constructor;
                        a = Reflect.construct(n, arguments, r)
                    } else a = n.apply(this, arguments);
                    return u(this, a)
                }
            }

            function u(e, t) {
                if (t && ("object" == n(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function s(e) {
                return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var m = function(e) {
                ! function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), t && c(e, t)
                }(u, e);
                var t, a, n, i = l(u);

                function u() {
                    return r(this, u), i.apply(this, arguments)
                }
                return t = u, (a = [{
                    key: "getSharedStorage",
                    value: function() {
                        return this.get("/s/v1/shared-storage/quota")
                    }
                }, {
                    key: "getSharedStorageStatisticData",
                    value: function(e) {
                        return this.get("/s/v1/shared-storage/statistics", {
                            params: e
                        })
                    }
                }]) && o(t.prototype, a), n && o(t, n), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), u
            }(a(42).a);
            m.servicePath = "/storage";
            var d = new m;
            t.a = d
        },
        2578: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                o = a(45),
                i = a(46),
                c = a(1693),
                l = a(214),
                u = a(139),
                s = a(31),
                m = a(141),
                d = a(15),
                f = a(84),
                p = a(2180),
                b = a(6),
                v = b.a.CONTACT_URL,
                E = function(e) {
                    var t = e.shouldShowAddButton,
                        a = e.onClickAddButton,
                        n = Object(u.a)().t,
                        o = Object(f.b)(),
                        i = Object(d.e)().data,
                        c = i.activeDomainOwner,
                        l = i.instance,
                        s = "Y" === Object(d.e)().data["WORKS-partnerAccess"];
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "empty_data"
                    }, r.a.createElement("p", {
                        className: "msg",
                        dangerouslySetInnerHTML: {
                            __html: n("main.mmbr.none.plhd1")
                        }
                    }), t && r.a.createElement("button", {
                        type: "button",
                        className: "btn_task",
                        onClick: a
                    }, n("common.add"))), r.a.createElement("div", {
                        className: "empty_data"
                    }, r.a.createElement("p", {
                        className: "msg",
                        dangerouslySetInnerHTML: {
                            __html: n("main.mmbr.none.plhd2")
                        }
                    }), c && !(s && "jp2" === l) && r.a.createElement("button", {
                        type: "button",
                        className: "btn_task",
                        onClick: function() {
                            o.open("".concat(v, "/v2/p/popup/domain/invitation"))
                        }
                    }, n("main.invitation.invite"))))
                },
                y = a(1711),
                g = a(216),
                h = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                };

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var O = b.a.CONTACT_URL,
                S = function(e) {
                    var t, a = e.data,
                        i = e.shouldShowAddButton,
                        c = e.onClickAddButton,
                        l = Object(u.a)().t,
                        p = Object(d.e)().data,
                        v = p.activeDomainOwner,
                        E = p.instance,
                        N = p.gsaasProducts,
                        S = Object(s.h)(),
                        A = Object(f.b)(),
                        T = (t = Object(y.e)(), Object(n.useMemo)((function() {
                            var e = t.find((function(e) {
                                return e.id === y.a.MEMBER
                            }));
                            return !!e && !!e.lnbs.find((function(e) {
                                return e.id === y.a.MEMBER_INVITES
                            }))
                        }), [t])),
                        I = function() {
                            var e = this;
                            return Object(g.c)((function() {
                                return h(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, a, n;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (!b.g && !b.e) {
                                                    e.next = 2;
                                                    break
                                                }
                                                return e.abrupt("return", !1);
                                            case 2:
                                                return e.next = 4, m.f.getInvitationConfigs({
                                                    sendAudit: !1
                                                });
                                            case 4:
                                                if (n = e.sent, "NONE" !== (null === (t = null == n ? void 0 : n.data) || void 0 === t ? void 0 : t.invitationAuth)) {
                                                    e.next = 7;
                                                    break
                                                }
                                                return e.abrupt("return", !1);
                                            case 7:
                                                return e.abrupt("return", !(null === (a = null == n ? void 0 : n.data) || void 0 === a ? void 0 : a.useAutoApprove));
                                            case 8:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }), [])
                        }(),
                        R = _(Object(n.useState)(!!a.invitationApplicantCount && a.invitationApplicantCount > 0), 2),
                        w = R[0],
                        C = R[1],
                        j = "Y" === Object(d.e)().data["WORKS-partnerAccess"],
                        k = a.invitationAuth && v && !(j && "jp2" === E),
                        D = T && I;
                    return Object(n.useEffect)((function() {
                        var e = setTimeout((function() {
                            C(!1)
                        }), 5e3);
                        return function() {
                            return clearTimeout(e)
                        }
                    }), []), r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "hero"
                    }, r.a.createElement("strong", null, a.totalCount, r.a.createElement("span", {
                        className: "unit"
                    }, l("main.mmbr.count", {
                        N: ""
                    }))), i && r.a.createElement("button", {
                        type: "button",
                        className: "btn_task",
                        onClick: c
                    }, l("common.add"))), b.f && !b.e && k && r.a.createElement("div", {
                        className: "member_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_memeber",
                        onClick: function() {
                            A.open("".concat(O, "/v2/p/popup/domain/invitation"), "", "height=900,width=600,scrollbars=yes,toolbar=no,menubar=no,resizable=yes,status=no")
                        }
                    }, l("main.invitation.invite")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_memeber",
                        onClick: function() {
                            o.isMobile ? S.push("/member/invites/approve") : A.open("/member/invites/approve")
                        },
                        disabled: !D
                    }, l("main.invitation.tit"), " ", r.a.createElement("strong", null, D ? a.invitationApplicantCount : "0", r.a.createElement("span", {
                        className: "blind"
                    }, l("main.mmbr.count", {
                        N: ""
                    })))), w && r.a.createElement("div", {
                        className: "ly_main_dashboard_tooltip"
                    }, r.a.createElement("p", {
                        className: "ly_main_dashboard_tooltip_message"
                    }, l("main.mmbr.invite.tooltip")))), r.a.createElement("div", {
                        className: "info_cover"
                    }, 0 === a.totalCount ? r.a.createElement("div", {
                        className: "empty_data member_empty"
                    }, r.a.createElement("p", {
                        className: "msg",
                        dangerouslySetInnerHTML: {
                            __html: l("main.mmbr.none.plhd1")
                        }
                    })) : r.a.createElement("ul", null, r.a.createElement("li", {
                        className: "highlight"
                    }, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.inuse")), r.a.createElement("span", {
                        className: "value"
                    }, a.activeCount)), N.hasWhalespace && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", {
                        className: "sub_item"
                    }, r.a.createElement("span", {
                        className: "tit"
                    }, l("mmbr.mmbrinfo.orgassign.wait")), r.a.createElement("span", {
                        className: "value"
                    }, a.pendingOrgUnitMoveCount)), r.a.createElement("li", {
                        className: "sub_item"
                    }, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.groupcompanypending")), r.a.createElement("span", {
                        className: "value"
                    }, a.pendingOrganizationMoveCount))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.suspended")), r.a.createElement("span", {
                        className: "value"
                    }, a.suspendedCount)), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.pending")), r.a.createElement("span", {
                        className: "value"
                    }, a.passwordResetCount + a.invitationEmailResendCount)), r.a.createElement("li", {
                        className: "sub_item"
                    }, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.resetpassword")), r.a.createElement("span", {
                        className: "value"
                    }, a.passwordResetCount)), r.a.createElement("li", {
                        className: "sub_item"
                    }, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.resendinvitemail")), r.a.createElement("span", {
                        className: "value"
                    }, a.invitationEmailResendCount)), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "tit"
                    }, l("main.mmbr.deleted")), r.a.createElement("span", {
                        className: "value"
                    }, a.deletedCount)))))
                };

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var I = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                R = function(e) {
                    var t = e.memberMenuAuthority,
                        a = Object(u.a)().t,
                        c = Object(d.e)().data.user,
                        b = Object(s.h)(),
                        v = Object(f.b)(),
                        y = A(Object(n.useState)(), 2),
                        g = y[0],
                        h = y[1],
                        _ = A(Object(n.useState)(!1), 2),
                        N = _[0],
                        O = _[1],
                        T = A(Object(n.useState)(!1), 2),
                        R = T[0],
                        w = T[1],
                        C = function() {
                            w(!0)
                        };
                    return Object(n.useEffect)((function() {
                        t ? m.f.getDomainSyncConfigs().then((function(e) {
                            O(!(e.userSync || e.orgUnitSync))
                        })) : O(!1)
                    }), [t]), Object(n.useEffect)((function() {
                        I(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, a, n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Promise.all([i.h.getInvitationAuth(c.id), m.f.getUserCount()]);
                                    case 2:
                                        t = e.sent, a = A(t, 2), n = a[0], r = a[1].data, h((function(e) {
                                            return Object.assign(Object.assign(Object.assign({}, e), {
                                                invitationAuth: n
                                            }), r)
                                        }));
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), r.a.createElement(r.a.Fragment, null, R && r.a.createElement(p.a, {
                        onClose: function() {
                            return w(!1)
                        }
                    }), r.a.createElement("section", {
                        className: "column_item member_summary"
                    }, r.a.createElement("header", {
                        className: "item_title"
                    }, r.a.createElement(l.b, {
                        className: "item_title_link",
                        onClick: function() {
                            o.isMobile ? b.push("/member/users") : v.open("/member/users")
                        }
                    }, a("main.mmbr.tit"))), 0 === (null == g ? void 0 : g.totalCount) && r.a.createElement(E, {
                        shouldShowAddButton: N,
                        onClickAddButton: C
                    }), !!(null == g ? void 0 : g.totalCount) && r.a.createElement(S, {
                        data: g,
                        shouldShowAddButton: N,
                        onClickAddButton: C
                    })))
                },
                w = a(29),
                C = a(25),
                j = b.a.GUIDE_DOCS_URL,
                k = b.a.WHALE_HELP_CENTER_URL,
                D = b.a.WHALESPACE_URL,
                x = function() {
                    var e = Object(u.a)().t;
                    return r.a.createElement("section", {
                        className: "column_item banner"
                    }, w.a.ENT_LINE_JAPAN && r.a.createElement("div", {
                        className: "banner_box ico_jp_invitation"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.video.phrase")), r.a.createElement(f.a, {
                        href: "".concat(j, "/adm-mainkrpaid-qguide"),
                        className: "link"
                    }, e("main.video.start"))), r.a.createElement("div", {
                        className: "banner_box ico_jp_setup"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, "LINE WORKS", "ja_JP" !== C.a ? " " : "", e("main.guide.phrase")), r.a.createElement(f.a, {
                        href: "".concat(j, "/adm-main-card-hc"),
                        className: "link"
                    }, e("main.guide.start"))))
                },
                P = function() {
                    var e = Object(u.a)().t;
                    return r.a.createElement("section", {
                        className: "column_item banner"
                    }, r.a.createElement("div", {
                        className: "banner_box ico_kr_key_feature"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.introduce.tit")), r.a.createElement(f.a, {
                        href: "".concat(j, "/adm-mainkrpaid-qguide"),
                        className: "link"
                    }, e("main.video.start"))), r.a.createElement("div", {
                        className: "banner_box ico_kr_utilizing"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.basicguide.title")), r.a.createElement(f.a, {
                        href: "".concat(j, "/adm-main-card-hc"),
                        className: "link"
                    }, e("main.sharedstorage.alert.exceedguide"))))
                },
                L = function() {
                    var e = Object(u.a)().t;
                    return r.a.createElement("section", {
                        className: "column_item banner"
                    }, r.a.createElement("div", {
                        className: "banner_box ico_kr_key_feature"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.introduce.tit")), r.a.createElement(f.a, {
                        href: "".concat(D, "/features"),
                        className: "link"
                    }, e("usagestatus.common.button.moresstg"))), r.a.createElement("div", {
                        className: "banner_box ico_kr_utilizing"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.basicguide.title")), r.a.createElement(f.a, {
                        href: "".concat(k, "/ko/whalespace"),
                        className: "link"
                    }, e("shortcut.help"))))
                },
                M = function() {
                    var e = Object(d.e)().data,
                        t = e.gsaasProducts;
                    return "jp" === e.region ? r.a.createElement(x, null) : t.hasOnlyWhalespace ? r.a.createElement(L, null) : r.a.createElement(P, null)
                },
                U = a(2182),
                B = b.a.SERVICE_STATUS_URL,
                G = b.a.COPYRIGHT_URL,
                F = function() {
                    var e = Object(u.a)().t,
                        t = Object(d.e)().data,
                        a = t.gsaasProducts,
                        n = t.region,
                        o = Object(f.b)(),
                        i = Object(f.b)({
                            externalBrowser: !0
                        }),
                        c = Object(U.c)(),
                        s = c.termsURL,
                        m = c.privacyURL;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "footer"
                    }, r.a.createElement("p", null, !w.a.INHOUSE && Object(w.b)() && !a.hasOnlyWhalespace && r.a.createElement(l.b, {
                        onClick: function() {
                            return o.open(B)
                        }
                    }, e("footer.rule.sla")), r.a.createElement(l.b, {
                        onClick: function() {
                            return o.open(s)
                        }
                    }, e("footer.rule.service")), r.a.createElement(l.b, {
                        onClick: function() {
                            b.g ? i.open(m) : o.open(m)
                        }
                    }, e("footer.rule.private"))), r.a.createElement(l.b, {
                        className: "corp",
                        onClick: function() {
                            return o.open(G)
                        }
                    }, b.g ? e("lnb.copyright_works") : "kr" === n ? e("lnb.copyright_nw") : "jp" === n ? e("lnb.copyright_lw") : null)))
                },
                H = a(140),
                V = a(12),
                K = a.n(V),
                Y = a(1692),
                W = a(28),
                q = a(176),
                Z = a(1742),
                z = a(32);

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return J(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? J(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            Q.propTypes = {
                fee: K.a.any,
                monthlyFee: K.a.any,
                billingDate: K.a.string,
                unit: K.a.string
            };
            var X = H.DateTime.local();

            function Q(e) {
                var t = e.fee,
                    a = e.monthlyFee,
                    n = e.billingDate,
                    o = e.unit,
                    i = Object(u.a)().t,
                    c = "-" === t;
                return r.a.createElement("div", {
                    className: "info_cover"
                }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("span", {
                    className: "tit"
                }, i("main.plan.lbl.bill")), c ? r.a.createElement("span", {
                    className: "value"
                }, t) : r.a.createElement("span", {
                    className: "value",
                    dangerouslySetInnerHTML: {
                        __html: i("main.plan.cost.default", {
                            n: i(o, {
                                n: t,
                                context: w.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                            })
                        })
                    }
                })), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "tit"
                }, i("main.plan.lbl.total")), c ? r.a.createElement("span", {
                    className: "value price"
                }, a) : r.a.createElement("span", {
                    className: "value price",
                    dangerouslySetInnerHTML: {
                        __html: i(o, {
                            n: a
                        })
                    }
                })), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "tit"
                }, i("main.plan.lbl.payday")), r.a.createElement("span", {
                    className: "value"
                }, n))))
            }
            var ee, te = function() {
                    var e = Object(u.a)().t,
                        t = Object(d.e)().data,
                        a = t.instance,
                        i = t.domainStatusCode,
                        c = t.region,
                        m = $(Object(n.useState)(), 2),
                        p = m[0],
                        b = m[1],
                        v = $(Object(n.useState)(), 2),
                        E = v[0],
                        g = v[1],
                        h = $(Object(n.useState)(), 2),
                        _ = h[0],
                        N = h[1],
                        O = $(Object(n.useState)(0), 2),
                        S = O[0],
                        A = O[1],
                        T = $(Object(n.useState)(), 2),
                        I = T[0],
                        R = T[1],
                        w = $(Object(n.useState)(0), 2),
                        C = w[0],
                        j = w[1],
                        k = $(Object(n.useState)((function() {
                            return H.DateTime.local()
                        })), 2),
                        D = k[0],
                        x = k[1],
                        P = $(Object(n.useState)((function() {
                            return H.DateTime.local()
                        })), 2),
                        L = P[0],
                        M = P[1],
                        U = $(Object(n.useState)(), 2),
                        B = U[0],
                        G = U[1],
                        F = $(Object(n.useState)(), 2),
                        V = F[0],
                        K = F[1],
                        J = H.DateTime.local().set({
                            month: X.month + 1
                        }).startOf("month").toFormat("yyyy.MM.dd"),
                        ee = Object(f.b)(),
                        te = Object(s.h)(),
                        ae = "kr" === c ? "main.plan.monthlybill.kr" : "main.plan.monthlybill.jp",
                        ne = Object(y.e)(),
                        re = Object(n.useMemo)((function() {
                            if (!p) return !1;
                            if (null != p && p.isPremium || null != p && p.isAdvanced) return !1;
                            if (0 !== _) return !1;
                            if (i === W.e.WITHDRAW_STANDBY) return !1;
                            var e = ne.find((function(e) {
                                return [Z.a.PAY, Z.a.UPGRADE].includes(e.id)
                            }));
                            return !!e && e.lnbs.some((function(e) {
                                return [Z.a.PAY_UPGRADE, Z.a.UPGRADE_UPGRADE].includes(e.id)
                            }))
                        }), [ne, null == p ? void 0 : p.isPremium, _, i]),
                        oe = Object(n.useMemo)((function() {
                            return i === W.e.WITHDRAW_STANDBY
                        }), [i]),
                        ie = function(e, t) {
                            q.c.getProduct(e).then((function(e) {
                                var a = e.data;
                                t === q.b.MONTHLY ? j(a.priceInfo.monthlyPrice) : t != q.b.ANNUAL && t != q.b.ANNUAL_LICENSE || j(a.priceInfo.yearlyPrice)
                            }))
                        },
                        ce = function(e) {
                            if (!(e > 0)) {
                                var t = X.year,
                                    a = X.month - 1,
                                    n = X.year,
                                    r = X.month - 2;
                                1 === X.month ? (t = X.year - 1, a = 12, n = X.year - 1, r = 11) : 2 === X.month && (t = X.year, a = X.month - 1, n = X.year - 1, r = 12), q.c.getInvoice({
                                    year: t,
                                    month: a
                                }).then((function(e) {
                                    var t = e.data;
                                    t && G(t.paymentStatus)
                                })), q.c.getInvoice({
                                    year: n,
                                    month: r
                                }).then((function(e) {
                                    var t = e.data;
                                    t && K(t.paymentStatus)
                                }))
                            }
                        };

                    function le() {
                        var e = ue();
                        return e ? r.a.createElement("div", {
                            className: "lw_note"
                        }, e) : null
                    }
                    var ue = function() {
                            if (null != p && p.isTrial) return L < X ? r.a.createElement("span", {
                                dangerouslySetInnerHTML: {
                                    __html: e("kr1" === a ? "main.plan.info.trialend.kr" : "main.plan.info.trialend.jp")
                                }
                            }) : L.minus({
                                day: 7
                            }) < X ? r.a.createElement("span", {
                                dangerouslySetInnerHTML: {
                                    __html: e("kr1" === a ? "main.plan.info.trialapproach.kr" : "main.plan.info.trialapproach.jp")
                                }
                            }) : r.a.createElement("span", {
                                dangerouslySetInnerHTML: {
                                    __html: e("kr1" === a ? "main.plan.info.trial.kr" : "main.plan.info.trial.jp")
                                }
                            });
                            if (_ > 0) return "";
                            if ("UNPAID" !== B) {
                                if (null != p && p.isLite && D.plus({
                                        day: 7
                                    }) > X) return r.a.createElement("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: e("main.plan.info.adopt", {
                                            product: '<span class="product">Lite</span>',
                                            interpolation: {
                                                escapeValue: !1
                                            }
                                        })
                                    }
                                });
                                if (null != p && p.isBasic && D.plus({
                                        day: 7
                                    }) > X) return r.a.createElement("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: e("main.plan.info.adopt", {
                                            product: '<span class="product">Basic</span>',
                                            interpolation: {
                                                escapeValue: !1
                                            }
                                        })
                                    }
                                });
                                if (null != p && p.isPremium && D.plus({
                                        day: 7
                                    }) > X) return r.a.createElement("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: e("main.plan.info.adopt", {
                                            product: '<span class="product">Premium</span>',
                                            interpolation: {
                                                escapeValue: !1
                                            }
                                        })
                                    }
                                });
                                if (X.day === X.endOf("month").day) return e("main.plan.info.payday.tomorrow")
                            }
                            return 1 === X.day ? e("main.plan.info.payday.today") : ""
                        },
                        se = function(e) {
                            var t = null != p && p.isTrial || null != p && p.isFree ? "/upgrade/".concat(e) : "/pay/".concat(e);
                            o.isMobile ? te.push(t) : ee.open(t)
                        };
                    return Object(n.useEffect)((function() {
                        q.c.getSubscription().then((function(e) {
                            var t = e.data;
                            b(new z.c(t.productId)), g(t.plan), N(t.partnerId), A(t.member), R(t.license), x(H.DateTime.fromMillis(t.planStartYmd)), t.planEndYmd && M(H.DateTime.fromMillis(t.planEndYmd).endOf("day")), ie(t.productId, t.plan), ce(t.partnerId)
                        }))
                    }), []), r.a.createElement("div", {
                        className: "column_item product_summary"
                    }, r.a.createElement(r.a.Fragment, null, r.a.createElement("header", {
                        className: "item_title"
                    }, r.a.createElement(l.b, {
                        className: "item_title_link",
                        onClick: function() {
                            return se("usage-status")
                        }
                    }, e("main.plan.tit"))), r.a.createElement("div", {
                        className: "hero"
                    }, r.a.createElement("strong", null, "".concat(p)), re && r.a.createElement("button", {
                        type: "button",
                        className: "btn_task",
                        onClick: function() {
                            return se("upgrade")
                        }
                    }, e("main.plan.btn.upgrade"))), oe && r.a.createElement("div", {
                        className: "info_cover"
                    }, r.a.createElement("div", {
                        className: "empty_data product_empty"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.plan.info.withdrawpending"), " ", !_ && r.a.createElement(f.a, {
                        href: "/general/withdraw",
                        className: "link"
                    }, e("common.viewdetails"))))), !oe && (null == p ? void 0 : p.isFree) && r.a.createElement("div", {
                        className: "info_cover"
                    }, r.a.createElement("p", {
                        className: "free_plan",
                        dangerouslySetInnerHTML: {
                            __html: e("main.plan.info.upgrade.suggest")
                        }
                    })), E === q.b.TRIAL && 0 === _ && !oe && r.a.createElement(Q, {
                        fee: "-",
                        monthlyFee: "-",
                        billingDate: "-"
                    }), !(null != p && p.isFree) && _ > 0 && r.a.createElement("div", {
                        className: "info_cover"
                    }, r.a.createElement("div", {
                        className: "empty_data product_empty"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(Y.a, {
                        i18nKey: "main.plan.info.partner",
                        components: [r.a.createElement("strong", {
                            key: 0
                        })]
                    })))), E !== q.b.TRIAL && !(null != p && p.isFree) && 0 === _ && !oe && r.a.createElement(Q, {
                        fee: C,
                        monthlyFee: C * (null !== I ? I : S),
                        billingDate: J,
                        unit: ae
                    }), !(null != p && p.isFree) && "OVERDUE" !== V && r.a.createElement(le, null), "jp" === c && 0 === _ && !oe && (!(null != p && p.isFree) || E === q.b.TRIAL) && r.a.createElement("div", {
                        className: "product_option"
                    }, r.a.createElement("p", {
                        className: "product_option_message"
                    }, r.a.createElement(Y.a, {
                        i18nKey: "main.plan.optiondesc",
                        components: [r.a.createElement(l.b, {
                            key: "0",
                            className: "product_option_link",
                            onClick: function() {
                                return se("options")
                            }
                        })]
                    })))))
                },
                ae = a(69),
                ne = a(53),
                re = a(4),
                oe = function() {
                    var e = Object(u.a)().t,
                        t = Object(f.b)();
                    return r.a.createElement("div", {
                        className: "product_trial_promotion"
                    }, r.a.createElement("strong", {
                        className: "product_trial_promotion_title"
                    }, e("main.product.none.tit")), r.a.createElement("p", {
                        className: "product_trial_promotion_description"
                    }, e("main.product.none.desc")), r.a.createElement(l.b, {
                        className: "product_trial_promotion_link",
                        onClick: function() {
                            return t.open("/billing/apply-product")
                        }
                    }, e("main.product.none.link")))
                },
                ie = b.a.NCP_CLOUD_URL,
                ce = function(e) {
                    var t = e.data,
                        a = Object(u.a)().t,
                        n = Object(d.e)().data,
                        o = n.partnership,
                        i = n.region,
                        c = Object(f.b)();
                    return o ? r.a.createElement("div", {
                        className: "product_partner"
                    }, r.a.createElement("p", {
                        className: "product_partner_message"
                    }, r.a.createElement(Y.a, {
                        i18nKey: "main.plan.info.partner",
                        components: [r.a.createElement("strong", {
                            key: 0
                        })]
                    }))) : t.subscriptions.every((function(e) {
                        return e.product.isFree
                    })) ? r.a.createElement("div", {
                        className: "product_price_link_cover"
                    }, r.a.createElement(l.b, {
                        className: "product_showcase_link",
                        onClick: function() {
                            return c.open("/billing/apply-product")
                        }
                    }, a("main.product.free.link"))) : r.a.createElement("div", {
                        className: "product_price_link_cover"
                    }, r.a.createElement(l.b, {
                        className: "product_price_link",
                        onClick: function() {
                            var e = "kr" === i ? "".concat(ie, "/mypage/status/usage") : "/billing/usage-history";
                            c.open(e)
                        }
                    }, a("usagestatus.common.thismonth")))
                },
                le = a(21),
                ue = a.n(le),
                se = a(10),
                me = a(1736);

            function de(e) {
                return (de = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function fe(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != de(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != de(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == de(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var pe = (fe(ee = {}, re.e.CORE, "ico_works_collabo"), fe(ee, re.e.DRIVE, "ico_works_drive"), fe(ee, re.e.NOTE, "ico_clovanote"), fe(ee, re.e.APPROVAL, "ico_works_payment"), fe(ee, re.e.ATTENDANCE, "ico_works_absenteeism"), fe(ee, re.e.PAYROLL, "ico_works_salary"), fe(ee, re.e.FINANCE, "ico_works_finance"), fe(ee, re.e.STORAGE, null), fe(ee, re.e.WHALESPACE, "ico_whalespace"), fe(ee, re.e.WORKS, "ico_works_collabo"), fe(ee, re.e.NOTE_AI, "ico_clovanote"), fe(ee, re.e.ROGER, "ico_roger"), fe(ee, re.e.AISTUDIO, "ico_works_aistudio"), ee);

            function be(e) {
                return function(e) {
                    if (Array.isArray(e)) return ye(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ee(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || Ee(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ee(e, t) {
                if (e) {
                    if ("string" == typeof e) return ye(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ye(e, t) : void 0
                }
            }

            function ye(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var ge = function(e) {
                    var t = e.data,
                        a = Object(u.a)().t,
                        o = Object(d.e)().data,
                        i = o.partnership,
                        c = o.verticalCode,
                        l = ve(Object(n.useState)(1), 2),
                        s = l[0],
                        m = l[1],
                        f = i ? 3 : 4,
                        p = t.subscriptions.length > f,
                        b = Math.ceil(t.subscriptions.length / f);
                    return r.a.createElement("div", {
                        className: ue()("product_list", {
                            has_pagination: p
                        })
                    }, r.a.createElement("div", {
                        className: "product_list_inner_wrap",
                        style: {
                            transform: "translateX(".concat(-100 * (s - 1), "%)")
                        }
                    }, be(Array(b)).map((function(e, n) {
                        return r.a.createElement("div", {
                            key: n,
                            className: "product_list_inner"
                        }, t.subscriptions.slice(n * f, (n + 1) * f).map((function(e) {
                            return r.a.createElement("div", {
                                key: e.subscriptionId,
                                className: ue()("product_item", (n = e.product, null !== (o = pe[n.productGroupId]) && void 0 !== o ? o : ""))
                            }, r.a.createElement("strong", {
                                className: "product_title"
                            }, "".concat(e.product)), r.a.createElement("span", {
                                className: "product_info"
                            }, "WITHDRAWAL_STANDBY" === t.status ? a("pay.usagestatus.dashboard.withdrawalpending.title") : e.status === ae.f.BEFORE_CUSTOMER_AGREE ? a("usagestatus.product.agree.desc") : r.a.createElement(r.a.Fragment, null, function(e, t) {
                                var a = e.product;
                                if (e.status === ae.f.SUSPENDED_TRIALEND) return se.a.t("usagestatus.product.trialExpired");
                                if (t) {
                                    if (a.productId === re.f.COR_STD) return se.a.t("main.plan.whale.standardforedu");
                                    if (a.productId === re.f.COR_STD_P) return se.a.t("main.plan.whale.standardplusforedu")
                                }
                                switch (!0) {
                                    case a.isTrial:
                                        return se.a.t("pay.word.item.trial_kr");
                                    case a.productId.endsWith("_STD_P"):
                                        return "Standard+";
                                    case a.isFree:
                                        return se.a.t("gsaas.plan.free");
                                    case a.isStandard && !Object(me.d)(a.productGroupId):
                                        return se.a.t("gsaas.plan.standard");
                                    case a.isAdvanced:
                                        return se.a.t("pay.word.item.advanced.lbl");
                                    case a.productId.endsWith("_LT"):
                                        return se.a.t("gsaas.plan.lite");
                                    case a.productId.endsWith("_SL"):
                                        return se.a.t("gsaas.plan.solo");
                                    case a.productId.endsWith("_TM"):
                                        return se.a.t("gsaas.plan.team");
                                    case a.productId.endsWith("_BZ"):
                                        return se.a.t("gsaas.plan.business");
                                    case a.productId.endsWith("_BZP"):
                                        return se.a.t("clovanote.product.plan.bizplus");
                                    case a.productId.endsWith("_ENT"):
                                        return se.a.t("gsaas.plan.enterprise");
                                    default:
                                        return se.a.t("usagestatus.product.renewal.layer.done.info.paid")
                                }
                            }(e, c.isEdu), " ", e.product.productId !== re.f.COR_FR && e.planEndDate && r.a.createElement("span", {
                                className: "product_date"
                            }, e.status === ae.f.SUSPENDED_TRIALEND ? r.a.createElement(r.a.Fragment, null, "(", r.a.createElement("em", {
                                className: "hightlight"
                            }, a("usagestatus.product.expirationDday", {
                                dday: Math.ceil(e.planEndDate.plus({
                                    days: 30
                                }).diffNow().as("days"))
                            })), ")") : r.a.createElement(r.a.Fragment, null, "(", "".concat(e.planStartDate.toFormat("yy.MM.dd")), "~", e.planEndDate.toFormat("yy.MM.dd"), e.product.isTrial && r.a.createElement(r.a.Fragment, null, ", ", r.a.createElement("em", {
                                className: "hightlight"
                            }, a("usagestatus.product.trialDday", {
                                dday: Math.ceil(e.planEndDate.diffNow().as("days"))
                            }))), ")")))));
                            var n, o
                        })))
                    }))), p && r.a.createElement("ol", {
                        className: "product_pagination"
                    }, be(Array(b)).map((function(e, t) {
                        return r.a.createElement("li", {
                            key: t,
                            className: "product_pagination_item"
                        }, r.a.createElement("button", {
                            type: "button",
                            className: ue()("btn_pagination", {
                                selected: s === t + 1
                            }),
                            onClick: function() {
                                return m(t + 1)
                            }
                        }, r.a.createElement("span", {
                            className: "blind"
                        })))
                    }))))
                },
                he = a(1700),
                _e = b.a.NCP_CLOUD_URL,
                Ne = {
                    UNPAID: {
                        title: se.a.t("main.plan.info.payday.unpaid"),
                        message: se.a.t("usagestatus.common.body.unpaid")
                    },
                    FIRST_OVERDUE: {
                        title: se.a.t("main.plan.overdue.tooltip"),
                        message: se.a.t("pay.usagestatus.dashboard.overdue.suggest1stlate")
                    },
                    OVERDUE: {
                        title: se.a.t("main.plan.overdue.tooltip"),
                        message: se.a.t("usagestatus.common.body.overdue")
                    }
                },
                Oe = function(e) {
                    var t = e.data,
                        a = Object(u.a)().t,
                        n = Object(s.h)(),
                        i = Object(f.b)(),
                        c = Object(y.f)(),
                        m = Ne[t.status],
                        d = void 0 !== m,
                        p = c.some((function(e) {
                            return e.id === y.a.PURCHASE_BILLING_USAGE_STATUS
                        }));
                    return r.a.createElement("header", {
                        className: ue()("item_title", {
                            has_alert: d
                        })
                    }, p ? r.a.createElement(l.b, {
                        className: "item_title_link",
                        onClick: function() {
                            o.isMobile ? n.push("/billing/usage-status") : i.open("/billing/usage-status")
                        }
                    }, a("main.plan.tit")) : r.a.createElement("span", {
                        className: "item_title_link"
                    }, a("main.plan.tit")), d && r.a.createElement(he.d, {
                        className: "fail",
                        initialOpened: !0,
                        useCloseButton: !0
                    }, r.a.createElement("strong", {
                        className: "warn_tit"
                    }, m.title), r.a.createElement("p", {
                        className: "msg"
                    }, m.message), r.a.createElement(l.b, {
                        onClick: function() {
                            "naver" !== ne.a.TARGET ? i.open("/billing/billing-history") : i.open("".concat(_e, "/mypage/status/usage"))
                        }
                    }, a("usagestatus.common.btn.overdue"))))
                };

            function Se(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ae(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Ae(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Te = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                Ie = function() {
                    var e = Object(d.e)().data.partnership,
                        t = Se(Object(n.useState)(), 2),
                        a = t[0],
                        o = t[1];
                    return Object(n.useEffect)((function() {
                        Te(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.t0 = o, t.next = 3, Te(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                            var t, a;
                                            return regeneratorRuntime.wrap((function(e) {
                                                for (;;) switch (e.prev = e.next) {
                                                    case 0:
                                                        return e.next = 2, ae.g.getSubscriptions();
                                                    case 2:
                                                        return t = e.sent.data, a = t.subscriptions.map((function(e) {
                                                            return Object.assign(Object.assign({}, e), {
                                                                product: new re.b(e.productId),
                                                                planStartDate: H.DateTime.fromFormat(e.planStartDate, "yyyy-MM-dd"),
                                                                planEndDate: e.planEndDate ? H.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd") : null
                                                            })
                                                        })).filter((function(e) {
                                                            return e.product.productGroupId !== re.e.STORAGE
                                                        })), e.abrupt("return", a);
                                                    case 5:
                                                    case "end":
                                                        return e.stop()
                                                }
                                            }), e)
                                        })));
                                    case 3:
                                        return t.t1 = t.sent, t.next = 6, Te(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            var a, n, r;
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        if ("line" !== ne.a.TARGET) {
                                                            t.next = 6;
                                                            break
                                                        }
                                                        return t.next = 3, q.c.getWithdrawalStandBy().then((function(e) {
                                                            return e.data
                                                        })).catch((function() {}));
                                                    case 3:
                                                        if (!t.sent) {
                                                            t.next = 6;
                                                            break
                                                        }
                                                        return t.abrupt("return", "WITHDRAWAL_STANDBY");
                                                    case 6:
                                                        if ("line" !== ne.a.TARGET || e) {
                                                            t.next = 20;
                                                            break
                                                        }
                                                        return t.next = 9, ae.g.getOverdueCount();
                                                    case 9:
                                                        if (2 !== (n = t.sent)) {
                                                            t.next = 12;
                                                            break
                                                        }
                                                        return t.abrupt("return", "OVERDUE");
                                                    case 12:
                                                        if (1 !== n) {
                                                            t.next = 14;
                                                            break
                                                        }
                                                        return t.abrupt("return", "FIRST_OVERDUE");
                                                    case 14:
                                                        return t.next = 16, ae.g.getInvoices((o = void 0, {
                                                            year: (o = H.DateTime.local().minus({
                                                                month: 1
                                                            })).year,
                                                            month: o.month
                                                        }));
                                                    case 16:
                                                        if (r = t.sent.data.invoices, (null !== (a = r[0]) && void 0 !== a ? a : {}).paymentStatus !== q.a.UNPAID) {
                                                            t.next = 20;
                                                            break
                                                        }
                                                        return t.abrupt("return", "UNPAID");
                                                    case 20:
                                                        return t.next = 22, ae.g.getCustomer();
                                                    case 22:
                                                        if ("SUSPENDED_OVERDUE" !== t.sent.data.status) {
                                                            t.next = 25;
                                                            break
                                                        }
                                                        return t.abrupt("return", "OVERDUE");
                                                    case 25:
                                                        return t.abrupt("return", "NORMAL");
                                                    case 26:
                                                    case "end":
                                                        return t.stop()
                                                }
                                                var o
                                            }), t)
                                        })));
                                    case 6:
                                        t.t2 = t.sent, t.t3 = {
                                            subscriptions: t.t1,
                                            status: t.t2
                                        }, (0, t.t0)(t.t3);
                                    case 9:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }), []), r.a.createElement("div", {
                        className: "column_item product_summary"
                    }, a && r.a.createElement(r.a.Fragment, null, r.a.createElement(Oe, {
                        data: a
                    }), 0 === a.subscriptions.length && r.a.createElement(oe, null), a.subscriptions.length > 0 && r.a.createElement(r.a.Fragment, null, r.a.createElement(ge, {
                        data: a
                    }), r.a.createElement(ce, {
                        data: a
                    }))))
                },
                Re = function() {
                    var e = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "column_item product_summary"
                    }, r.a.createElement("header", {
                        className: "item_title"
                    }, e("main.plan.tit")), r.a.createElement("div", {
                        className: "empty_data"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, e("main.plan.info.none"))))
                },
                we = function() {
                    return b.g ? r.a.createElement(Re, null) : b.e ? r.a.createElement(te, null) : r.a.createElement(Ie, null)
                },
                Ce = a(94),
                je = function(e) {
                    var t = e.title,
                        a = e.description,
                        n = e.link,
                        o = Object(s.h)(),
                        i = Object(f.b)();
                    return r.a.createElement("li", {
                        className: "shortcut_item"
                    }, r.a.createElement(l.b, {
                        className: "shortcut_link",
                        href: n,
                        onClick: function() {
                            n.startsWith("https://") ? i.open(n) : o.push(n)
                        }
                    }, r.a.createElement("strong", {
                        className: "shortcut_title"
                    }, t), r.a.createElement("p", {
                        className: "shortcut_description"
                    }, a)))
                };

            function ke(e) {
                return (ke = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function De(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ke(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != ke(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ke(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function xe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Pe(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Pe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Le = b.a.WP_MANAGER_URL,
                Me = w.a.ENT_LINE ? "ainote" : "clovanote",
                Ue = function(e) {
                    var t = e.handleMemberMenuAuthority,
                        a = Object(u.a)().t,
                        o = Object(d.e)().data,
                        i = o.isGsaas,
                        c = o.gsaasProducts,
                        s = o.services,
                        m = o.user.name,
                        p = o.domainId,
                        b = Object(Ce.h)(),
                        v = Object(y.f)(),
                        E = Object(f.b)(),
                        g = xe(Object(n.useState)({}), 2),
                        h = g[0],
                        _ = g[1];
                    return Object(n.useEffect)((function() {
                        var e = function(e) {
                            _((function(t) {
                                return Object.assign(Object.assign({}, t), De({}, e, !0))
                            }))
                        };
                        v.forEach((function(a) {
                            switch (a.id) {
                                case Z.a.GENERAL_COMPANY:
                                    return e("companyInfo");
                                case Z.a.GENERAL_CUSTOM:
                                    return e("custom");
                                case Z.a.MEMBER_ORG_UNITS:
                                    return e("organization");
                                case Z.a.MEMBER_GROUPS:
                                    return e("group");
                                case Z.a.MEMBER_USERS:
                                    return t(!0), e("member");
                                case Z.a.SERVICE_BOARD:
                                    return e("board");
                                case Z.a.SERVICE_CALENDAR:
                                    return e("calendar");
                                case Z.a.SERVICE_DRIVE:
                                    return e("drive");
                                case Z.a.SERVICE_SUPPORT_WORKFLOW:
                                    return e("supportWorkflow");
                                case Z.a.SERVICE_SUPPORT_SCA:
                                    return e("supportSca");
                                case Z.a.SECURITY_ADMIN:
                                    return e("adminAuthority");
                                case Z.a.APPDIRECTORY_MAIN:
                                    return e("appdirectory");
                                case Z.a.SERVICE_CLOVANOTE:
                                    return e("clovanote")
                            }
                        }))
                    }), [v]), r.a.createElement(r.a.Fragment, null, r.a.createElement("section", {
                        className: "welcome_box"
                    }, r.a.createElement("header", {
                        className: "hello"
                    }, r.a.createElement("p", {
                        className: "hello_text"
                    }, r.a.createElement("span", {
                        className: "admin_name"
                    }, m), a("main.hello")), b && r.a.createElement(r.a.Fragment, null, r.a.createElement(l.b, {
                        className: "main_link",
                        onClick: function() {
                            return E.open(b, "", Ce.g)
                        }
                    }, a("main.footer.inquiry.start")))), r.a.createElement("div", {
                        className: "shortcut_list_cover"
                    }, r.a.createElement("ul", {
                        className: "shortcut_list"
                    }, h.companyInfo && r.a.createElement(je, {
                        title: a("main.shortcut.companyinfo.tit"),
                        description: a("main.shortcut.companyinfo.desc"),
                        link: "/general/company"
                    }), !w.a.ENT_LINE && h.custom && r.a.createElement(je, {
                        title: a("main.shortcut.customize.tit"),
                        description: a("main.shortcut.customize.desc"),
                        link: "/general/custom"
                    }), h.organization && r.a.createElement(je, {
                        title: a("main.shortcut.org.tit"),
                        description: a("main.shortcut.org.desc"),
                        link: "/member/org-units"
                    }), h.group && r.a.createElement(je, {
                        title: a("main.shortcut.group.tit"),
                        description: a("main.shortcut.group.desc"),
                        link: "/member/groups"
                    }), h.member && r.a.createElement(je, {
                        title: a("common.member"),
                        description: a("main.shortcut.member.desc"),
                        link: "/member/users"
                    }), h.adminAuthority && r.a.createElement(je, {
                        title: a("main.shortcut.adminauthority.tit"),
                        description: a("main.shortcut.adminauthority.desc"),
                        link: "/security/admin"
                    }), s.has("home") && h.board && r.a.createElement(je, {
                        title: a("main.shortcut.managehomeboard.tit"),
                        description: a("main.shortcut.managehomeboard.desc"),
                        link: "/service/board/boards"
                    }), s.has("calendar") && h.calendar && r.a.createElement(je, {
                        title: a("main.shortcut.companycalendar.tit"),
                        description: a("main.shortcut.companycalendar.desc"),
                        link: "/service/calendar/domain"
                    }), c.hasSupport && h.supportWorkflow && r.a.createElement(je, {
                        title: a("main.shortcut.managereservation.tit"),
                        description: a("main.shortcut.managereservation.desc"),
                        link: "".concat(Le, "/workflow?domainId=").concat(p)
                    }), c.hasSupport && h.supportSca && r.a.createElement(je, {
                        title: a("lnb.service.managesupport"),
                        description: a("main.shortcut.managesupport.desc"),
                        link: "".concat(Le, "/sca?domainId=").concat(p)
                    }), i && s.has("drive") && h.drive && r.a.createElement(je, {
                        title: a("main.shortcut.driveset.tit"),
                        description: a("main.shortcut.driveset.desc"),
                        link: "/service/drive/general"
                    }), w.a.ENT_LINE_JAPAN && h.appdirectory && r.a.createElement(je, {
                        title: a("gnb.appdirectory"),
                        description: a("main.shortcut.appdirectory.desc"),
                        link: "/appdirectory/main"
                    }), h.clovanote && r.a.createElement(je, {
                        title: a("main.shortcut.clovanote.tit"),
                        description: a("main.shortcut.clovanote.desc"),
                        link: "/".concat(Me, "/service")
                    })))))
                },
                Be = a(218),
                Ge = a(42);

            function Fe(e) {
                return (Fe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function He(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ve(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ve(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Ve(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ve(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Ke(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function Ye(e, t) {
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, We(n.key), n)
                }
            }

            function We(e) {
                var t = function(e, t) {
                    if ("object" != Fe(e) || !e) return e;
                    var a = e[Symbol.toPrimitive];
                    if (void 0 !== a) {
                        var n = a.call(e, t || "default");
                        if ("object" != Fe(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == Fe(t) ? t : t + ""
            }

            function qe() {
                return (qe = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(e, t, a) {
                    var n = Ze(e, t);
                    if (n) {
                        var r = Object.getOwnPropertyDescriptor(n, t);
                        return r.get ? r.get.call(arguments.length < 3 ? e : a) : r.value
                    }
                }).apply(null, arguments)
            }

            function Ze(e, t) {
                for (; !{}.hasOwnProperty.call(e, t) && null !== (e = Xe(e)););
                return e
            }

            function ze(e, t) {
                return (ze = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function $e(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var a, n = Xe(e);
                    if (t) {
                        var r = Xe(this).constructor;
                        a = Reflect.construct(n, arguments, r)
                    } else a = n.apply(this, arguments);
                    return Je(this, a)
                }
            }

            function Je(e, t) {
                if (t && ("object" == Fe(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function Xe(e) {
                return (Xe = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var Qe = function(e) {
                ! function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), t && ze(e, t)
                }(o, e);
                var t, a, n, r = $e(o);

                function o() {
                    return Ke(this, o), r.apply(this, arguments)
                }
                return t = o, (a = [{
                    key: "request",
                    value: function(e, t) {
                        for (var a, n = arguments.length, r = new Array(n > 2 ? n - 2 : 0), i = 2; i < n; i++) r[i - 2] = arguments[i];
                        var c = [].concat(He(r.filter((function(e) {
                            return void 0 !== e
                        }))), [{
                            headers: {
                                "CUSTOM-note-request-id": Date.now(),
                                "CUSTOM-request-user-id": Ge.a.getUserId()
                            }
                        }]);
                        return (a = qe(Xe(o.prototype), "request", this)).call.apply(a, [this, e, t].concat(He(c)))
                    }
                }, {
                    key: "getQuota",
                    value: function(e) {
                        return this.get("/saas-admin/domain/".concat(e, "/statistics/quota"))
                    }
                }]) && Ye(t.prototype, a), n && Ye(t, n), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), o
            }(Ge.a);
            Qe.servicePath = "/clovanote";
            var et = new Qe,
                tt = a(1765),
                at = a(1928),
                nt = function(e) {
                    var t = e.count,
                        a = e.status,
                        o = e.width,
                        i = e.height,
                        c = Object(u.a)().t,
                        l = Object(n.useMemo)((function() {
                            return a ? a.isExcess ? at.a.EXCESS : a.isLack ? at.a.LACK : at.a.NORMAL : at.a.NORMAL
                        }), [a]),
                        s = Object(n.useMemo)((function() {
                            return {
                                datasets: [{
                                    borderWidth: 1,
                                    data: [t.inUse, t.total - t.inUse],
                                    backgroundColor: [l, "#515265"],
                                    hoverBorderColor: "grey",
                                    hoverBorderWidth: 2
                                }]
                            }
                        }), [t, l]);
                    return Object(n.useEffect)((function() {
                        var e = document.querySelector("canvas.chartjs-render-monitor");
                        e && (e.style.transform = "scale(1.04)")
                    }), []), r.a.createElement("div", {
                        className: "graph"
                    }, r.a.createElement(tt.a, {
                        data: s,
                        width: o,
                        height: i,
                        options: Object.assign(Object.assign({}, at.c), {
                            cutout: "85%"
                        })
                    }), r.a.createElement("div", {
                        className: "capacity"
                    }, r.a.createElement("span", {
                        className: "data"
                    }, r.a.createElement("strong", null, Object(at.e)(t.ratio)), "%"), r.a.createElement("span", {
                        className: "tit"
                    }, c("stat.drive.usage.inuse.lbl"))))
                };

            function rt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ot(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ot(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ot(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var it = "line" === ne.a.TARGET ? "ainote" : "clovanote",
                ct = function(e) {
                    var t = e.title,
                        a = e.quota,
                        n = e.className,
                        o = Object(u.a)().t,
                        i = Number(Math.floor(a / 60)).toLocaleString();
                    return r.a.createElement("div", {
                        className: "capacity"
                    }, r.a.createElement("span", {
                        className: ue()("data", n)
                    }, r.a.createElement("strong", null, i), o("main.clovanote.min.lbl")), r.a.createElement("span", {
                        className: "tit"
                    }, t))
                },
                lt = function() {
                    var e = Object(u.a)().t,
                        t = Object(d.e)().data.domainId,
                        a = Object(s.h)(),
                        i = Object(f.b)(),
                        c = rt(Object(n.useState)(), 2),
                        m = c[0],
                        p = c[1];
                    return Object(n.useEffect)((function() {
                        et.getQuota(t).then((function(e) {
                            var t = e.data.contents.recognition,
                                a = t.total,
                                n = t.used;
                            p({
                                total: a || 1,
                                inUse: n || 0,
                                ratio: n / a || 0
                            })
                        }))
                    }), []), m ? r.a.createElement("div", {
                        className: "carousel_item storage_summary"
                    }, r.a.createElement("header", {
                        className: "item_title"
                    }, r.a.createElement(l.b, {
                        className: "item_title_link",
                        onClick: function() {
                            var e = "/".concat(it, "/statistics");
                            o.isMobile ? a.push(e) : i.open(e)
                        }
                    }, e("main.clovanote.time.tit"))), r.a.createElement("div", {
                        className: "capacity_cover"
                    }, r.a.createElement(nt, {
                        count: m,
                        width: 125,
                        height: 125
                    }), r.a.createElement("div", {
                        className: "status"
                    }, r.a.createElement(ct, {
                        title: e("main.sharedstorage.status.inuse"),
                        quota: m.inUse,
                        className: "used"
                    }), r.a.createElement(ct, {
                        title: e("main.sharedstorage.status.total"),
                        quota: m.total
                    })))) : null
                },
                ut = a(1705);

            function st(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return mt(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? mt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function mt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function dt() {
                var e = Object(u.a)().t,
                    t = Object(d.e)().data.region,
                    a = st(Object(n.useState)(), 2),
                    o = a[0],
                    i = a[1],
                    c = Object(n.useMemo)((function() {
                        return o ? {
                            isExcess: o.ratio >= .9,
                            isLack: o.ratio >= .8 && o.ratio < .9
                        } : {}
                    }), [o]);
                return Object(n.useEffect)((function() {
                    m.f.getContactsUsage().then((function(e) {
                        i({
                            total: e.maxLimit,
                            inUse: e.count,
                            ratio: e.count / e.maxLimit
                        })
                    }))
                }), []), o ? r.a.createElement("div", {
                    className: "carousel_item contact_summary"
                }, r.a.createElement("header", {
                    className: "item_title"
                }, r.a.createElement(f.a, {
                    className: "item_title_link",
                    href: "/service/contact/shared"
                }, e("main.contacts.title.lbl")), " ", c.isExcess && r.a.createElement(ut.a, {
                    className: "fail",
                    direction: "right_top",
                    initialOpened: !0
                }, r.a.createElement("strong", {
                    className: "warn_tit"
                }, e("main.contacts.exceed.alert.desc1")), r.a.createElement("p", {
                    className: "msg"
                }, e("main.contacts.exceed.alert.desc2")), r.a.createElement(f.a, {
                    href: "/service/contact/shared"
                }, e("contact.customer.cleanup.layer.title")), r.a.createElement("br", null), "jp" === t && r.a.createElement(f.a, {
                    href: "/pay/options"
                }, e("common.purchase.option")))), r.a.createElement("div", {
                    className: "capacity_cover"
                }, r.a.createElement(nt, {
                    count: o,
                    status: c,
                    width: 125,
                    height: 125
                }), r.a.createElement("div", {
                    className: "status"
                }, r.a.createElement("div", {
                    className: "capacity"
                }, r.a.createElement("span", {
                    className: "data used"
                }, r.a.createElement("strong", null, o.inUse.toLocaleString()), e("cal_admin_resource_company_select_no")), r.a.createElement("span", {
                    className: "tit"
                }, e("stat.drive.usage.inuse.lbl"))), r.a.createElement("div", {
                    className: "capacity"
                }, r.a.createElement("span", {
                    className: "data"
                }, r.a.createElement("strong", null, o.total.toLocaleString()), e("cal_admin_resource_company_select_no")), r.a.createElement("span", {
                    className: "tit"
                }, e("common.all.lbl")))))) : null
            }
            var ft = a(2191),
                pt = a(1709);

            function bt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return vt(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? vt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function vt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Et, yt, gt = b.a.GUIDE_URL,
                ht = function(e) {
                    var t = e.title,
                        a = e.quota,
                        n = e.className,
                        o = Object(pt.c)(a, "byte", " ").split(" ")[1],
                        i = Object(pt.g)(a, o);
                    return r.a.createElement("div", {
                        className: "capacity"
                    }, r.a.createElement("span", {
                        className: ue()("data", n)
                    }, r.a.createElement("strong", null, i), o), r.a.createElement("span", {
                        className: "tit"
                    }, t))
                },
                _t = function() {
                    var e = Object(u.a)().t,
                        t = Object(d.e)().data.region,
                        a = Object(f.b)(),
                        i = Object(s.h)(),
                        c = bt(Object(n.useState)(), 2),
                        m = c[0],
                        p = c[1],
                        b = Object(n.useMemo)((function() {
                            if (!m) return {};
                            var e = m.total <= m.inUse;
                            return {
                                isExcess: e,
                                isLack: m.ratio >= .8 && !e
                            }
                        }), [m]);
                    return Object(n.useEffect)((function() {
                        ft.a.getSharedStorage().then((function(e) {
                            var t = e.data;
                            p({
                                total: t.totalQuota || 1,
                                inUse: t.totalUsedQuota || 0,
                                ratio: t.totalUsedQuota / t.totalQuota || 0
                            })
                        }))
                    }), []), m ? r.a.createElement("div", {
                        className: "carousel_item storage_summary"
                    }, r.a.createElement("header", {
                        className: "item_title"
                    }, r.a.createElement(l.b, {
                        className: "item_title_link",
                        onClick: function() {
                            o.isMobile ? i.push("/statistics/shared-storage") : a.open("/statistics/shared-storage")
                        }
                    }, e("main.sharedstorage.tit")), b.isExcess && r.a.createElement(ut.a, {
                        className: "fail",
                        direction: "right_top",
                        initialOpened: !0
                    }, r.a.createElement("strong", {
                        className: "warn_tit"
                    }, e("main.sharedstorage.alert.exceed.tit")), r.a.createElement("p", {
                        className: "msg"
                    }, e("main.sharedstorage.alert.exceed.desc")), r.a.createElement(f.a, {
                        href: "".concat(gt, "/").concat("kr" === t ? "kr" : "jp", "/shared-storage")
                    }, e("common.view.guide")), r.a.createElement("br", null), "jp" === t && r.a.createElement(f.a, {
                        href: "/pay/options"
                    }, e("common.purchase.option")))), r.a.createElement("div", {
                        className: "capacity_cover"
                    }, r.a.createElement(nt, {
                        count: m,
                        status: b,
                        width: 125,
                        height: 125
                    }), r.a.createElement("div", {
                        className: ue()("status", Object.assign({}, b))
                    }, r.a.createElement(ht, {
                        title: e("main.sharedstorage.status.inuse"),
                        quota: m.inUse,
                        className: "used"
                    }), r.a.createElement(ht, {
                        title: e("main.sharedstorage.status.total"),
                        quota: m.total
                    })))) : null
                };

            function Nt(e) {
                return (Nt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ot(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return St(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? St(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function St(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function At(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Nt(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Nt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Nt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }! function(e) {
                e.STORAGE_STATUS = "0", e.CLOVANOTE_USAGE_TIME = "1", e.SHARED_CONTACTS_STATUS = "2"
            }(yt || (yt = {}));
            var Tt = (At(Et = {}, yt.STORAGE_STATUS, {
                    visibleProducts: [re.e.DRIVE, re.e.WORKS, re.e.CORE, re.e.AISTUDIO, re.e.APPROVAL]
                }), At(Et, yt.CLOVANOTE_USAGE_TIME, {
                    visibleProducts: [re.e.NOTE, re.e.NOTE_AI]
                }), At(Et, yt.SHARED_CONTACTS_STATUS, {
                    visibleProducts: [re.e.CORE, re.e.WORKS]
                }), Et),
                It = function() {
                    var e, t = Object(u.a)().t,
                        a = Object(Be.c)({
                            visibleInfo: Tt
                        }).isVisible,
                        o = Ot(Object(n.useState)(0), 2),
                        i = o[0],
                        c = o[1],
                        l = (At(e = {}, yt.STORAGE_STATUS, b.g || b.e || a(yt.STORAGE_STATUS)), At(e, yt.CLOVANOTE_USAGE_TIME, !b.e && a(yt.CLOVANOTE_USAGE_TIME)), At(e, yt.SHARED_CONTACTS_STATUS, a(yt.SHARED_CONTACTS_STATUS)), e),
                        s = Object.entries(l).filter((function(e) {
                            return Ot(e, 2)[1]
                        })).map((function(e) {
                            return Ot(e, 1)[0]
                        }));
                    return 0 === s.length ? null : r.a.createElement("section", {
                        className: "column_item carousel_cover"
                    }, r.a.createElement("div", {
                        className: "carousel_item_list"
                    }, s[i] === yt.STORAGE_STATUS && r.a.createElement(_t, null), s[i] === yt.CLOVANOTE_USAGE_TIME && r.a.createElement(lt, null), s[i] === yt.SHARED_CONTACTS_STATUS && r.a.createElement(dt, null)), i > 0 && r.a.createElement("button", {
                        type: "button",
                        className: "nav_prev",
                        onClick: function() {
                            return c((function(e) {
                                return e - 1
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, t("common.prev"))), i < s.length - 1 && r.a.createElement("button", {
                        type: "button",
                        className: "nav_next",
                        onClick: function() {
                            return c((function(e) {
                                return e + 1
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, t("common.next"))))
                };

            function Rt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return wt(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? wt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function wt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            t.default = function() {
                var e = Rt(Object(n.useState)(!1), 2),
                    t = e[0],
                    a = e[1];
                return Object(n.useEffect)((function() {
                    i.h.sendDashboardLog()
                }), []), r.a.createElement(c.c, null, r.a.createElement("div", {
                    className: "contents main_dashboard"
                }, r.a.createElement("div", {
                    className: "admin_main"
                }, r.a.createElement(Ue, {
                    handleMemberMenuAuthority: function(e) {
                        a(e)
                    }
                }), r.a.createElement("div", {
                    className: "summary"
                }, r.a.createElement("div", {
                    className: "card_column"
                }, r.a.createElement(R, {
                    memberMenuAuthority: t
                })), !o.isMobile && r.a.createElement("div", {
                    className: "card_column"
                }, r.a.createElement(we, null)), r.a.createElement("div", {
                    className: "card_column"
                }, r.a.createElement(It, null), r.a.createElement(M, null))), r.a.createElement("div", {
                    className: "cs_cover"
                }, r.a.createElement(F, null)))))
            }
        }
    }
]);
//# sourceMappingURL=1185.2d339c3586bcf5c3818a.js.map