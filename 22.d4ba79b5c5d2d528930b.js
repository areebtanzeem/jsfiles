(window.webpackJsonp = window.webpackJsonp || []).push([
    [22], {
        1700: function(t, a, e) {
            "use strict";
            e.d(a, "a", (function() {
                return T
            })), e.d(a, "c", (function() {
                return E
            })), e.d(a, "e", (function() {
                return y
            })), e.d(a, "d", (function() {
                return N.a
            })), e.d(a, "b", (function() {
                return v.a
            }));
            var r = e(0),
                o = e.n(r),
                n = e(214),
                s = e(21),
                c = e.n(s),
                u = e(45),
                l = e(139),
                i = e(1692),
                p = e(1699),
                f = e(142);

            function d(t, a) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, a) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var r, o, n, s, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (n = (e = e.call(t)).next, 0 === a) {
                                if (Object(e) !== e) return;
                                u = !1
                            } else
                                for (; !(u = (r = n.call(e)).done) && (c.push(r.value), c.length !== a); u = !0);
                        } catch (t) {
                            l = !0, o = t
                        } finally {
                            try {
                                if (!u && null != e.return && (s = e.return(), Object(s) !== s)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(t, a) || function(t, a) {
                    if (t) {
                        if ("string" == typeof t) return g(t, a);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? g(t, a) : void 0
                    }
                }(t, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(t, a) {
                (null == a || a > t.length) && (a = t.length);
                for (var e = 0, r = Array(a); e < a; e++) r[e] = t[e];
                return r
            }
            var T = function(t) {
                    var a = t.type,
                        e = t.isHoverEnabled,
                        s = t.direction,
                        g = t.message,
                        T = t.children,
                        _ = Object(l.a)().t,
                        S = Object(p.c)(),
                        E = d(Object(r.useState)(!1), 2),
                        A = E[0],
                        m = E[1],
                        R = Object(r.useRef)(null),
                        O = Object(r.useRef)(!1),
                        b = function() {
                            O.current = !1, setTimeout((function() {
                                O.current || m(!1)
                            }), 100)
                        },
                        y = u.isMobile ? {
                            onClick: function() {
                                m((function(t) {
                                    return !t
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                O.current = !0, m(!0)
                            },
                            onMouseLeave: b
                        };
                    return Object(f.e)(R, b), e ? o.a.createElement("div", Object.assign({
                        ref: R,
                        className: c()({
                            lwds_bubbletip: "basic" === a,
                            lwds_bubbletip_freeplan: "freeplan" === a
                        })
                    }, y), T, A && o.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(s)
                    }, "freeplan" === a ? o.a.createElement(o.a.Fragment, null, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(i.a, {
                        i18nKey: "tooltip.fr01",
                        components: [o.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), o.a.createElement(n.b, {
                        onClick: S
                    }, _("tooltip.fr02"))) : g && o.a.createElement("p", {
                        className: "msg"
                    }, g))) : o.a.createElement(o.a.Fragment, null, T)
                },
                _ = function(t, a) {
                    var e = {};
                    for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && a.indexOf(r) < 0 && (e[r] = t[r]);
                    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(t); o < r.length; o++) a.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[o]) && (e[r[o]] = t[r[o]])
                    }
                    return e
                },
                S = function(t) {
                    var a = t.children,
                        e = t.className;
                    return o.a.createElement("div", {
                        className: e
                    }, a)
                },
                E = function(t) {
                    var a = t.children,
                        e = t.open,
                        n = t.desc,
                        s = t.close,
                        c = t.Tag,
                        u = void 0 === c ? S : c,
                        i = t.className,
                        p = void 0 === i ? "help_box" : i,
                        f = t.shouldShow,
                        d = void 0 !== f && f,
                        g = t.iconClassName,
                        T = void 0 === g ? "ico_help" : g,
                        E = t.iconDesc,
                        A = void 0 === E ? "help" : E,
                        m = t.style,
                        R = void 0 === m ? {} : m,
                        O = _(t, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        b = Object(l.a)().t,
                        y = r.Fragment === u ? {} : {
                            className: p
                        },
                        N = Object(r.useRef)(null),
                        v = Object(r.useRef)(null),
                        I = Object(r.useCallback)((function(t) {
                            N.current && N.current.contains(t.target) || v.current && v.current.contains(t.target) || s()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", I),
                            function() {
                                document.body.removeEventListener("click", I)
                            }
                    }), []), o.a.createElement(u, Object.assign({}, y), o.a.createElement("a", Object.assign({
                        href: "#",
                        className: T
                    }, O, {
                        ref: N
                    }), A), a, d && o.a.createElement("div", {
                        className: "ly_tooltip",
                        style: R,
                        ref: v
                    }, o.a.createElement("div", {
                        className: "msg",
                        onClick: e
                    }, n), o.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: O.onClose
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, b("common.closetooltip.label.btn")))))
                };

            function A(t) {
                return (A = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function m(t, a) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    a && (r = r.filter((function(a) {
                        return Object.getOwnPropertyDescriptor(t, a).enumerable
                    }))), e.push.apply(e, r)
                }
                return e
            }

            function R(t, a, e) {
                return (a = function(t) {
                    var a = function(t, a) {
                        if ("object" != A(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, a || "default");
                            if ("object" != A(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == A(a) ? a : a + ""
                }(a)) in t ? Object.defineProperty(t, a, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[a] = e, t
            }

            function O(t, a) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, a) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var r, o, n, s, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (n = (e = e.call(t)).next, 0 === a) {
                                if (Object(e) !== e) return;
                                u = !1
                            } else
                                for (; !(u = (r = n.call(e)).done) && (c.push(r.value), c.length !== a); u = !0);
                        } catch (t) {
                            l = !0, o = t
                        } finally {
                            try {
                                if (!u && null != e.return && (s = e.return(), Object(s) !== s)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(t, a) || function(t, a) {
                    if (t) {
                        if ("string" == typeof t) return b(t, a);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? b(t, a) : void 0
                    }
                }(t, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(t, a) {
                (null == a || a > t.length) && (a = t.length);
                for (var e = 0, r = Array(a); e < a; e++) r[e] = t[e];
                return r
            }

            function y() {
                var t = O(Object(r.useState)(!1), 2),
                    a = t[0],
                    e = t[1];
                return function(t) {
                    for (var a = 1; a < arguments.length; a++) {
                        var e = null != arguments[a] ? arguments[a] : {};
                        a % 2 ? m(Object(e), !0).forEach((function(a) {
                            R(t, a, e[a])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : m(Object(e)).forEach((function(a) {
                            Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(e, a))
                        }))
                    }
                    return t
                }({
                    shouldShow: a
                }, {
                    onClose: function(t) {
                        t.preventDefault(), e(!1)
                    },
                    open: function() {
                        e(!0)
                    },
                    close: function() {
                        e(!1)
                    },
                    onClick: function(t) {
                        t.preventDefault(), e((function(t) {
                            return !t
                        }))
                    }
                })
            }
            var N = e(1701),
                v = e(1705)
        },
        1701: function(t, a, e) {
            "use strict";
            e.d(a, "a", (function() {
                return g
            }));
            var r = e(0),
                o = e.n(r),
                n = e(21),
                s = e.n(n),
                c = e(12),
                u = e.n(c),
                l = e(139),
                i = e(142),
                p = e(37);

            function f(t, a) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, a) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var r, o, n, s, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (n = (e = e.call(t)).next, 0 === a) {
                                if (Object(e) !== e) return;
                                u = !1
                            } else
                                for (; !(u = (r = n.call(e)).done) && (c.push(r.value), c.length !== a); u = !0);
                        } catch (t) {
                            l = !0, o = t
                        } finally {
                            try {
                                if (!u && null != e.return && (s = e.return(), Object(s) !== s)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(t, a) || function(t, a) {
                    if (t) {
                        if ("string" == typeof t) return d(t, a);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? d(t, a) : void 0
                    }
                }(t, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(t, a) {
                (null == a || a > t.length) && (a = t.length);
                for (var e = 0, r = Array(a); e < a; e++) r[e] = t[e];
                return r
            }

            function g(t) {
                var a = t.children,
                    e = t.direction,
                    n = t.useCloseButton,
                    c = void 0 !== n && n,
                    u = t.className,
                    d = void 0 === u ? "" : u,
                    g = t.isDisabled,
                    T = void 0 !== g && g,
                    _ = t.initialOpened,
                    S = void 0 !== _ && _,
                    E = t.onToggle,
                    A = void 0 === E ? function() {} : E,
                    m = Object(l.a)().t,
                    R = f(Object(r.useState)(S), 2),
                    O = R[0],
                    b = R[1],
                    y = Object(r.useRef)(),
                    N = Object(i.d)((function(t) {
                        var a = t.target;
                        y.current.contains(a) || b(!1)
                    }));
                return Object(r.useEffect)((function() {
                    A(O)
                }), [O]), o.a.createElement("div", {
                    className: "tooltip_cover"
                }, o.a.createElement("a", {
                    href: "#",
                    className: s()("ico_help", {
                        on: O
                    }, d),
                    onClick: Object(p.a)((function(t) {
                        t.stopPropagation(), !T && b((function(t) {
                            return !t
                        }))
                    })),
                    style: T ? {
                        cursor: "default"
                    } : null,
                    ref: y
                }, o.a.createElement("i", {
                    className: "blind"
                }, m("common.help"))), O && o.a.createElement("div", {
                    className: s()("ly_tooltip", {
                        direction_top: "top" === e,
                        arr_right_top: "right_top" === e,
                        arr_right_bottom: "right_bottom" === e,
                        arr_left_bottom: "bottom" === e
                    }),
                    ref: N,
                    onClick: function(t) {
                        return t.stopPropagation()
                    }
                }, a, c && o.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return b(!1)
                    }
                }, o.a.createElement("i", {
                    className: "blind"
                }, m("common.closetooltip.label.btn")))))
            }
            g.propTypes = {
                children: u.a.node.isRequired,
                direction: u.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: u.a.bool,
                className: u.a.any,
                isDisabled: u.a.bool,
                initialOpened: u.a.bool,
                onToggle: u.a.func
            }
        },
        1707: function(t, a, e) {
            "use strict";
            e.d(a, "c", (function() {
                return f
            })), e.d(a, "d", (function() {
                return d
            })), e.d(a, "b", (function() {
                return g
            })), e.d(a, "g", (function() {
                return T
            })), e.d(a, "e", (function() {
                return _
            })), e.d(a, "h", (function() {
                return S
            })), e.d(a, "a", (function() {
                return E
            })), e.d(a, "f", (function() {
                return A
            }));
            var r, o, n, s, c = e(10),
                u = e(4),
                l = e(217);

            function i(t) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function p(t, a, e) {
                return (a = function(t) {
                    var a = function(t, a) {
                        if ("object" != i(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var r = e.call(t, a || "default");
                            if ("object" != i(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == i(a) ? a : a + ""
                }(a)) in t ? Object.defineProperty(t, a, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[a] = e, t
            }
            var f = (p(r = {}, l.a.core.productGroupId, c.a.t("gsaas.product.collabo")), p(r, u.f.COR_FR, c.a.t("gsaas.product.collabo")), p(r, u.f.COR_LT, c.a.t("gsaas.product.collabo")), p(r, u.f.COR_STD, c.a.t("gsaas.product.collabo")), p(r, u.f.COR_STD_P, c.a.t("gsaas.product.collabo")), p(r, u.f.COR_T, c.a.t("gsaas.product.collabo")), p(r, l.a.drive.productGroupId, c.a.t("gsaas.product.drive")), p(r, u.f.DRV_LT, c.a.t("gsaas.product.drive")), p(r, u.f.DRV_STD, c.a.t("gsaas.product.drive")), p(r, u.f.DRV_STD_P, c.a.t("gsaas.product.drive")), p(r, u.f.DRV_T, c.a.t("gsaas.product.drive")), p(r, l.a.clovaNote.productGroupId, c.a.t("product.clovanote")), p(r, u.f.CNT_LT, c.a.t("product.clovanote")), p(r, u.f.CNT_TM, c.a.t("product.clovanote")), p(r, u.f.CNT_BZ, c.a.t("product.clovanote")), p(r, u.f.CNT_BZP, c.a.t("product.clovanote")), p(r, u.f.CNT_ENT, c.a.t("product.clovanote")), p(r, u.f.CNT_T, c.a.t("product.clovanote")), p(r, l.a.approval.productGroupId, c.a.t("gsaas.category.support")), p(r, u.f.APP_STD, c.a.t("gsaas.category.support")), p(r, u.f.APP_T, c.a.t("gsaas.category.support")), p(r, l.a.attendance.productGroupId, c.a.t("gsaas.category.support")), p(r, u.f.ATT_STD, c.a.t("gsaas.category.support")), p(r, u.f.ATT_T, c.a.t("gsaas.category.support")), p(r, l.a.payroll.productGroupId, c.a.t("gsaas.category.support")), p(r, u.f.PAY_STD, c.a.t("gsaas.category.support")), p(r, u.f.PAY_T, c.a.t("gsaas.category.support")), p(r, l.a.finance.productGroupId, c.a.t("gsaas.category.support")), p(r, u.f.FIN_STD, c.a.t("gsaas.category.support")), p(r, u.f.FIN_T, c.a.t("gsaas.category.support")), p(r, l.a.storage.productGroupId, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_1T, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_5T, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_10T, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_25T, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_50T, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_100T, c.a.t("gsaas.product.sstg")), p(r, u.f.STG_500T, c.a.t("gsaas.product.sstg")), p(r, l.a.lineWorks.productGroupId, c.a.t("gsaas.product.lw")), p(r, u.f.WORKS_FREE, c.a.t("gsaas.product.lw")), p(r, u.f.WORKS_STANDARD, c.a.t("gsaas.product.lw")), p(r, u.f.WORKS_STANDARD_TRIAL, c.a.t("gsaas.product.lw")), p(r, u.f.WORKS_ADVANCED, c.a.t("gsaas.product.lw")), p(r, u.f.WORKS_ADVANCED_TRIAL, c.a.t("gsaas.product.lw")), p(r, l.a.roger.productGroupId, c.a.t("gsaas.product.roger")), p(r, u.f.ROGER_FREE, c.a.t("gsaas.product.roger")), p(r, u.f.ROGER_STANDARD, c.a.t("gsaas.product.roger")), p(r, u.f.ROGER_STANDARD_TRIAL, c.a.t("gsaas.product.roger")), p(r, u.f.ROGER_ADVANCED, c.a.t("gsaas.product.roger")), p(r, u.f.ROGER_ADVANCED_TRIAL, c.a.t("gsaas.product.roger")), p(r, l.a.aiNote.productGroupId, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_FREE, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_SOLO, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_SOLO_TRIAL, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_TEAM, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_TEAM_TRIAL, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_BUSINESS, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_BUSINESS_TRIAL, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_ENTERPRISE, c.a.t("gsaas.product.ainote")), p(r, u.f.AINOTE_ENTERPRISE_TRIAL, c.a.t("gsaas.product.ainote")), r),
                d = (p(o = {}, l.a.core.productGroupId, c.a.t("gsaas.product.collabo")), p(o, u.f.COR_FR, c.a.t("gsaas.product.collabo")), p(o, u.f.COR_LT, c.a.t("gsaas.product.collabo")), p(o, u.f.COR_STD, c.a.t("gsaas.product.collabo")), p(o, u.f.COR_STD_P, c.a.t("gsaas.product.collabo")), p(o, u.f.COR_T, c.a.t("gsaas.product.collabo")), p(o, l.a.drive.productGroupId, c.a.t("gsaas.product.drive")), p(o, u.f.DRV_LT, c.a.t("gsaas.product.drive")), p(o, u.f.DRV_STD, c.a.t("gsaas.product.drive")), p(o, u.f.DRV_STD_P, c.a.t("gsaas.product.drive")), p(o, u.f.DRV_T, c.a.t("gsaas.product.drive")), p(o, l.a.clovaNote.productGroupId, c.a.t("product.clovanote")), p(o, u.f.CNT_LT, c.a.t("product.clovanote")), p(o, u.f.CNT_TM, c.a.t("product.clovanote")), p(o, u.f.CNT_BZ, c.a.t("product.clovanote")), p(o, u.f.CNT_BZP, c.a.t("product.clovanote")), p(o, u.f.CNT_ENT, c.a.t("product.clovanote")), p(o, u.f.CNT_T, c.a.t("product.clovanote")), p(o, l.a.approval.productGroupId, c.a.t("gsaas.product.approval")), p(o, u.f.APP_STD, c.a.t("gsaas.product.approval")), p(o, u.f.APP_T, c.a.t("gsaas.product.approval")), p(o, l.a.attendance.productGroupId, c.a.t("gsaas.product.attendance")), p(o, u.f.ATT_STD, c.a.t("gsaas.product.attendance")), p(o, u.f.ATT_T, c.a.t("gsaas.product.attendance")), p(o, l.a.payroll.productGroupId, c.a.t("gsaas.product.payroll")), p(o, u.f.PAY_STD, c.a.t("gsaas.product.payroll")), p(o, u.f.PAY_T, c.a.t("gsaas.product.payroll")), p(o, l.a.finance.productGroupId, c.a.t("gsaas.product.finance")), p(o, u.f.FIN_STD, c.a.t("gsaas.product.finance")), p(o, u.f.FIN_T, c.a.t("gsaas.product.finance")), p(o, l.a.storage.productGroupId, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_1T, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_5T, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_10T, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_25T, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_50T, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_100T, c.a.t("gsaas.product.sstg")), p(o, u.f.STG_500T, c.a.t("gsaas.product.sstg")), p(o, l.a.lineWorks.productGroupId, c.a.t("gsaas.product.lw")), p(o, u.f.WORKS_FREE, c.a.t("gsaas.product.lw")), p(o, u.f.WORKS_STANDARD, c.a.t("gsaas.product.lw")), p(o, u.f.WORKS_STANDARD_TRIAL, c.a.t("gsaas.product.lw")), p(o, u.f.WORKS_ADVANCED, c.a.t("gsaas.product.lw")), p(o, u.f.WORKS_ADVANCED_TRIAL, c.a.t("gsaas.product.lw")), p(o, l.a.roger.productGroupId, c.a.t("gsaas.product.roger")), p(o, u.f.ROGER_FREE, c.a.t("gsaas.product.roger")), p(o, u.f.ROGER_STANDARD, c.a.t("gsaas.product.roger")), p(o, u.f.ROGER_STANDARD_TRIAL, c.a.t("gsaas.product.roger")), p(o, u.f.ROGER_ADVANCED, c.a.t("gsaas.product.roger")), p(o, u.f.ROGER_ADVANCED_TRIAL, c.a.t("gsaas.product.roger")), p(o, l.a.aiNote.productGroupId, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_FREE, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_SOLO, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_SOLO_TRIAL, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_TEAM, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_TEAM_TRIAL, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_BUSINESS, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_BUSINESS_TRIAL, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_ENTERPRISE, c.a.t("gsaas.product.ainote")), p(o, u.f.AINOTE_ENTERPRISE_TRIAL, c.a.t("gsaas.product.ainote")), o),
                g = (p(n = {}, u.f.COR_FR, c.a.t("gsaas.plan.free")), p(n, u.f.COR_LT, c.a.t("gsaas.plan.lite")), p(n, u.f.COR_STD, c.a.t("gsaas.plan.standard")), p(n, u.f.COR_STD_P, c.a.t("gsaas.plan.standardPlus")), p(n, u.f.COR_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.DRV_LT, c.a.t("gsaas.plan.lite")), p(n, u.f.DRV_STD, c.a.t("gsaas.plan.standard")), p(n, u.f.DRV_STD_P, c.a.t("gsaas.plan.standardPlus")), p(n, u.f.DRV_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.CNT_LT, c.a.t("gsaas.plan.lite")), p(n, u.f.CNT_TM, c.a.t("gsaas.plan.team")), p(n, u.f.CNT_BZ, c.a.t("gsaas.plan.business")), p(n, u.f.CNT_BZP, c.a.t("clovanote.product.plan.bizplus")), p(n, u.f.CNT_ENT, c.a.t("gsaas.plan.enterprise")), p(n, u.f.CNT_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.APP_STD, c.a.t("gsaas.product.approval")), p(n, u.f.APP_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.ATT_STD, c.a.t("gsaas.product.attendance")), p(n, u.f.ATT_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.PAY_STD, c.a.t("gsaas.product.payroll")), p(n, u.f.PAY_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.FIN_STD, c.a.t("gsaas.product.finance")), p(n, u.f.FIN_T, c.a.t("pay.usagestatus.dashboard.attr.trial_kr")), p(n, u.f.STG_1T, "1TB"), p(n, u.f.STG_5T, "5TB"), p(n, u.f.STG_10T, "10TB"), p(n, u.f.STG_25T, "25TB"), p(n, u.f.STG_50T, "50TB"), p(n, u.f.STG_100T, "100TB"), p(n, u.f.STG_500T, "500TB"), p(n, u.f.WORKS_FREE, c.a.t("pay.word.item.free.extension")), p(n, u.f.WORKS_STANDARD, c.a.t("pay.word.item.standard.extension")), p(n, u.f.WORKS_STANDARD_TRIAL, c.a.t("pay.word.item.standard.extension")), p(n, u.f.WORKS_ADVANCED, c.a.t("pay.word.item.advanced.extension")), p(n, u.f.WORKS_ADVANCED_TRIAL, c.a.t("pay.word.item.advanced.extension")), p(n, u.f.ROGER_FREE, c.a.t("pay.word.item.free.extension")), p(n, u.f.ROGER_STANDARD, c.a.t("pay.word.item.standard.extension")), p(n, u.f.ROGER_STANDARD_TRIAL, c.a.t("pay.word.item.standard.extension")), p(n, u.f.ROGER_ADVANCED, c.a.t("pay.word.item.advanced.extension")), p(n, u.f.ROGER_ADVANCED_TRIAL, c.a.t("pay.word.item.advanced.extension")), p(n, u.f.AINOTE_FREE, c.a.t("ainote.free.plan.name")), p(n, u.f.AINOTE_SOLO, c.a.t("ainote.solo.plan.name")), p(n, u.f.AINOTE_SOLO_TRIAL, c.a.t("ainote.solo.plan.name")), p(n, u.f.AINOTE_TEAM, c.a.t("ainote.team.plan.name")), p(n, u.f.AINOTE_TEAM_TRIAL, c.a.t("ainote.team.plan.name")), p(n, u.f.AINOTE_BUSINESS, c.a.t("ainote.business.plan.name")), p(n, u.f.AINOTE_BUSINESS_TRIAL, c.a.t("ainote.business.plan.name")), p(n, u.f.AINOTE_ENTERPRISE, c.a.t("ainote.enterprise.plan.name")), p(n, u.f.AINOTE_ENTERPRISE_TRIAL, c.a.t("ainote.enterprise.plan.name")), n),
                T = function(t) {
                    switch (t) {
                        case u.g.BUSINESS_CONTACT_250K:
                            return 25;
                        case u.g.BUSINESS_CONTACT_500K:
                            return 50;
                        case u.g.BUSINESS_CONTACT_1500K:
                            return 150;
                        case u.g.BUSINESS_CONTACT_5000K:
                            return 500;
                        case u.g.SHARED_STORAGE_1TB:
                            return 1;
                        case u.g.SHARED_STORAGE_5TB:
                            return 5;
                        case u.g.SHARED_STORAGE_10TB:
                            return 10;
                        case u.g.SHARED_STORAGE_25TB:
                            return 25;
                        case u.g.SHARED_STORAGE_50TB:
                            return 50;
                        case u.g.SHARED_STORAGE_100TB:
                            return 100;
                        case u.g.SHARED_STORAGE_500TB:
                            return 500;
                        default:
                            return 0
                    }
                },
                _ = function(t) {
                    var a;
                    switch (t) {
                        case u.g.BUSINESS_CONTACT_250K:
                        case u.g.BUSINESS_CONTACT_500K:
                        case u.g.BUSINESS_CONTACT_1500K:
                        case u.g.BUSINESS_CONTACT_5000K:
                            a = T(t);
                            break;
                        default:
                            return ""
                    }
                    return c.a.t("usagestatus.product.renewal.layer.done.info.contact", {
                        maxnum: a
                    })
                },
                S = function(t) {
                    var a;
                    switch (t) {
                        case u.g.SHARED_STORAGE_1TB:
                        case u.g.SHARED_STORAGE_5TB:
                        case u.g.SHARED_STORAGE_10TB:
                        case u.g.SHARED_STORAGE_25TB:
                        case u.g.SHARED_STORAGE_50TB:
                        case u.g.SHARED_STORAGE_100TB:
                        case u.g.SHARED_STORAGE_500TB:
                            a = T(t);
                            break;
                        default:
                            return ""
                    }
                    return c.a.t("pay.usagestatus.option.sharedstorage.desc_2", {
                        N: a
                    })
                },
                E = (p(s = {}, u.g.ACV400, c.a.t("gsaas.option.arcMessage")), p(s, u.g.ACV401, c.a.t("gsaas.option.arcMessage")), p(s, u.g.ACV500, c.a.t("gsaas.option.arcMail")), p(s, u.g.ACV501, c.a.t("gsaas.option.arcMail")), p(s, u.g.OCE101, c.a.t("gsaas.option.coedit")), p(s, u.g.OCE201, c.a.t("gsaas.option.coedit")), p(s, u.g.TXI01, c.a.t("gsaas.option.taxInvoice")), p(s, u.g.PLG00, c.a.t("gsaas.option.pledge")), p(s, u.g.PLG01, c.a.t("gsaas.option.pledge")), p(s, u.g.RSV00, c.a.t("gsaas.option.reservation")), p(s, u.g.RSV01, c.a.t("gsaas.option.reservation")), p(s, u.g.COC00, c.a.t("gsaas.option.corpCard")), p(s, u.g.COC01, c.a.t("gsaas.option.corpCard")), p(s, u.g.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, c.a.t("clovanote.option.onetime")), p(s, u.g.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, c.a.t("clovanote.option.monthly")), p(s, u.g.MESSAGE_ARCHIVING, c.a.t("pay.option.message-archive.lbl")), p(s, u.g.MAIL_ARCHIVING, c.a.t("pay.option.mail-archive.lbl")), p(s, u.g.DRIVE, c.a.t("pay.option.drive.lbl")), p(s, u.g.DRIVE_PLUS_STANDARD, c.a.t("gsaas.option.drivePlus")), p(s, u.g.DRIVE_PLUS_ADVANCED, c.a.t("gsaas.option.drivePlus")), p(s, u.g.CSTALK_S, c.a.t("cxtalk.product.name.s")), p(s, u.g.CSTALK_M, c.a.t("cxtalk.product.name.m")), p(s, u.g.CSTALK_L, c.a.t("cxtalk.product.name.l")), p(s, u.g.SHARED_STORAGE_1TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.SHARED_STORAGE_5TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.SHARED_STORAGE_10TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.SHARED_STORAGE_25TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.SHARED_STORAGE_50TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.SHARED_STORAGE_100TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.SHARED_STORAGE_500TB, c.a.t("pay.option.shared-storage.lbl")), p(s, u.g.BUSINESS_CONTACT_250K, c.a.t("pay.option.contact.lbl")), p(s, u.g.BUSINESS_CONTACT_500K, c.a.t("pay.option.contact.lbl")), p(s, u.g.BUSINESS_CONTACT_1500K, c.a.t("pay.option.contact.lbl")), p(s, u.g.BUSINESS_CONTACT_5000K, c.a.t("pay.option.contact.lbl")), p(s, u.g.TRANSITION_TIME_ADD_TYPE1_ONCE, c.a.t("ainote.option.onetime")), p(s, u.g.TRANSITION_TIME_ADD_TYPE1_MONTHLY, c.a.t("ainote.option.monthly")), p(s, u.g.TRANSITION_TIME_ADD_TYPE2_ONCE, c.a.t("ainote.option.montly.6000")), p(s, u.g.TRANSITION_TIME_ADD_TYPE2_MONTHLY, c.a.t("ainote.option.once.6000")), s),
                A = function(t) {
                    switch (t) {
                        case u.g.SHARED_STORAGE_1TB:
                        case u.g.SHARED_STORAGE_5TB:
                        case u.g.SHARED_STORAGE_10TB:
                        case u.g.SHARED_STORAGE_25TB:
                        case u.g.SHARED_STORAGE_50TB:
                        case u.g.SHARED_STORAGE_100TB:
                        case u.g.SHARED_STORAGE_500TB:
                            return S(t);
                        case u.g.BUSINESS_CONTACT_250K:
                        case u.g.BUSINESS_CONTACT_500K:
                        case u.g.BUSINESS_CONTACT_1500K:
                        case u.g.BUSINESS_CONTACT_5000K:
                            return _(t);
                        default:
                            return ""
                    }
                }
        },
        2219: function(t, a, e) {
            "use strict";
            e.d(a, "b", (function() {
                return i
            })), e.d(a, "a", (function() {
                return p
            }));
            var r = e(0),
                o = e.n(r),
                n = e(21),
                s = e.n(n),
                c = e(1700);

            function u(t, a) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, a) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var r, o, n, s, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (n = (e = e.call(t)).next, 0 === a) {
                                if (Object(e) !== e) return;
                                u = !1
                            } else
                                for (; !(u = (r = n.call(e)).done) && (c.push(r.value), c.length !== a); u = !0);
                        } catch (t) {
                            l = !0, o = t
                        } finally {
                            try {
                                if (!u && null != e.return && (s = e.return(), Object(s) !== s)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(t, a) || function(t, a) {
                    if (t) {
                        if ("string" == typeof t) return l(t, a);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? l(t, a) : void 0
                    }
                }(t, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(t, a) {
                (null == a || a > t.length) && (a = t.length);
                for (var e = 0, r = Array(a); e < a; e++) r[e] = t[e];
                return r
            }
            var i = function(t) {
                    var a = t.title,
                        e = t.price,
                        n = t.tooltip,
                        l = t.subItems,
                        i = u(Object(r.useState)(!1), 2),
                        p = i[0],
                        f = i[1];
                    return o.a.createElement(o.a.Fragment, null, o.a.createElement("li", null, o.a.createElement("div", {
                        className: "label"
                    }, a, n && o.a.createElement(c.d, {
                        useCloseButton: !0
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, n)), l.length > 0 && o.a.createElement("button", {
                        type: "button",
                        className: s()("btn_toggle", {
                            on: !p
                        }),
                        onClick: function() {
                            return f((function(t) {
                                return !t
                            }))
                        }
                    }, o.a.createElement("i", {
                        className: "blind"
                    }))), o.a.createElement("div", {
                        className: "amount"
                    }, o.a.createElement("strong", null, e)), p && o.a.createElement("ul", {
                        className: "sub_item"
                    }, l.map((function(t) {
                        return o.a.createElement("li", {
                            key: "".concat(t.title)
                        }, o.a.createElement("div", {
                            className: "label"
                        }, t.title), o.a.createElement("div", {
                            className: "amount"
                        }, t.price))
                    })))))
                },
                p = function(t) {
                    var a = t.colCounts,
                        e = void 0 === a ? 6 : a,
                        r = t.items;
                    return o.a.createElement(o.a.Fragment, null, r.map((function(t, a) {
                        return !1 === t.show ? null : o.a.createElement("tr", {
                            key: a,
                            className: "total_item"
                        }, o.a.createElement("td", {
                            colSpan: 3
                        }, t.title), o.a.createElement("td", {
                            colSpan: e - 3,
                            className: "price"
                        }, t.price))
                    })))
                }
        }
    }
]);
//# sourceMappingURL=22.d4ba79b5c5d2d528930b.js.map