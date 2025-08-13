(window.webpackJsonp = window.webpackJsonp || []).push([
    [1264], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "e", (function() {
                return w
            })), n.d(t, "d", (function() {
                return C.a
            })), n.d(t, "b", (function() {
                return x.a
            }));
            var r = n(0),
                a = n.n(r),
                i = n(214),
                l = n(21),
                o = n.n(l),
                c = n(45),
                u = n(139),
                s = n(1692),
                m = n(1699),
                d = n(142);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var b = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        l = e.direction,
                        p = e.message,
                        b = e.children,
                        v = Object(u.a)().t,
                        y = Object(m.c)(),
                        g = f(Object(r.useState)(!1), 2),
                        h = g[0],
                        E = g[1],
                        O = Object(r.useRef)(null),
                        _ = Object(r.useRef)(!1),
                        k = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || E(!1)
                            }), 100)
                        },
                        w = c.isMobile ? {
                            onClick: function() {
                                E((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, E(!0)
                            },
                            onMouseLeave: k
                        };
                    return Object(d.e)(O, k), n ? a.a.createElement("div", Object.assign({
                        ref: O,
                        className: o()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, w), b, h && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(l)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(i.b, {
                        onClick: y
                    }, v("tooltip.fr02"))) : p && a.a.createElement("p", {
                        className: "msg"
                    }, p))) : a.a.createElement(a.a.Fragment, null, b)
                },
                v = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                y = function(e) {
                    var t = e.children,
                        n = e.className;
                    return a.a.createElement("div", {
                        className: n
                    }, t)
                },
                g = function(e) {
                    var t = e.children,
                        n = e.open,
                        i = e.desc,
                        l = e.close,
                        o = e.Tag,
                        c = void 0 === o ? y : o,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        d = e.shouldShow,
                        f = void 0 !== d && d,
                        p = e.iconClassName,
                        b = void 0 === p ? "ico_help" : p,
                        g = e.iconDesc,
                        h = void 0 === g ? "help" : g,
                        E = e.style,
                        O = void 0 === E ? {} : E,
                        _ = v(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        k = Object(u.a)().t,
                        w = r.Fragment === c ? {} : {
                            className: m
                        },
                        C = Object(r.useRef)(null),
                        x = Object(r.useRef)(null),
                        j = Object(r.useCallback)((function(e) {
                            C.current && C.current.contains(e.target) || x.current && x.current.contains(e.target) || l()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", j),
                            function() {
                                document.body.removeEventListener("click", j)
                            }
                    }), []), a.a.createElement(c, Object.assign({}, w), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: b
                    }, _, {
                        ref: C
                    }), h), t, f && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: x
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, i), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, k("common.closetooltip.label.btn")))))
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

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function w() {
                var e = _(Object(r.useState)(!1), 2),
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
            var C = n(1701),
                x = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n.n(r),
                i = n(21),
                l = n.n(i),
                o = n(12),
                c = n.n(o),
                u = n(139),
                s = n(142),
                m = n(37);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function p(e) {
                var t = e.children,
                    n = e.direction,
                    i = e.useCloseButton,
                    o = void 0 !== i && i,
                    c = e.className,
                    f = void 0 === c ? "" : c,
                    p = e.isDisabled,
                    b = void 0 !== p && p,
                    v = e.initialOpened,
                    y = void 0 !== v && v,
                    g = e.onToggle,
                    h = void 0 === g ? function() {} : g,
                    E = Object(u.a)().t,
                    O = d(Object(r.useState)(y), 2),
                    _ = O[0],
                    k = O[1],
                    w = Object(r.useRef)(),
                    C = Object(s.d)((function(e) {
                        var t = e.target;
                        w.current.contains(t) || k(!1)
                    }));
                return Object(r.useEffect)((function() {
                    h(_)
                }), [_]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: l()("ico_help", {
                        on: _
                    }, f),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !b && k((function(e) {
                            return !e
                        }))
                    })),
                    style: b ? {
                        cursor: "default"
                    } : null,
                    ref: w
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.help"))), _ && a.a.createElement("div", {
                    className: l()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: C,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, o && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return k(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.closetooltip.label.btn")))))
            }
            p.propTypes = {
                children: c.a.node.isRequired,
                direction: c.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: c.a.bool,
                className: c.a.any,
                isDisabled: c.a.bool,
                initialOpened: c.a.bool,
                onToggle: c.a.func
            }
        },
        2585: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                i = n(1691),
                l = n(139),
                o = n(31),
                c = n(1699),
                u = n(44),
                s = n(6),
                m = n(15),
                d = n(1693),
                f = n(1697),
                p = n(108),
                b = n(1783),
                v = n(1698),
                y = n(214),
                g = n(21),
                h = n.n(g),
                E = n(7),
                O = n.n(E),
                _ = n(46),
                k = n(84),
                w = n(1700),
                C = {
                    className: "status",
                    editClassName: "option_box",
                    editSubClassName: "toggle",
                    optionClassName: "radio"
                },
                x = n(1731),
                j = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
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
                            }))).then(l, o)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                N = function(e, t) {
                    return j(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                        var r, a, i, l, o, c, u;
                        return regeneratorRuntime.wrap((function(n) {
                            for (;;) switch (n.prev = n.next) {
                                case 0:
                                    return i = e.externalMdmUse.value, l = !!t && (null === (r = t.externalMdmUse) || void 0 === r ? void 0 : r.defaultValue) !== (null === (a = t.externalMdmUse) || void 0 === a ? void 0 : a.value), o = !(l && !i) && e.externalOtherDomainRestrict.value, c = e.disableScreenCapture.value ? e.screenCaptureLogType.value : "", u = {
                                        dataTerm: e.limitDataDay.value,
                                        enableTextCopy: e.enableTextCopy.value,
                                        disableScreenCapture: e.disableScreenCapture.value,
                                        screenCaptureLogType: c,
                                        mdmDTO: {
                                            thirdPartyMdmDTO: {
                                                authCode: e.externalAuthCode.value,
                                                authCodeAuto: e.externalAuthCodeAuto.value,
                                                enable: i,
                                                otherDomainRestrict: o
                                            }
                                        },
                                        passCodeLockDTO: {
                                            essential: e.lockRequired.value,
                                            limit: e.lockLimit.value,
                                            type: e.lockType.value
                                        }
                                    }, n.next = 7, _.h.setMobileSecurity(u);
                                case 7:
                                    return n.next = 9, x.b.setLoginPolicy({
                                        loginSessionTime: {
                                            mobileApp: e.limitSessionDay.value
                                        }
                                    });
                                case 9:
                                case "end":
                                    return n.stop()
                            }
                        }), n)
                    })))
                },
                S = n(29),
                A = n(4),
                D = n(218),
                R = A.e.CORE,
                T = A.e.WORKS,
                P = A.e.APPROVAL,
                L = A.e.DRIVE,
                I = {
                    lockRequired: {
                        visibleProducts: [R, T, P, L]
                    },
                    lockType: {
                        visibleProducts: [R, T, P, L]
                    },
                    lockLimit: {
                        visibleProducts: [R, T, P, L]
                    },
                    limitSessionDay: {
                        visibleProducts: [R, T, P, L, A.e.NOTE, A.e.NOTE_AI]
                    },
                    limitDataDay: {
                        visibleProducts: [R, T]
                    },
                    enableTextCopy: {
                        visibleProducts: [R, T, P]
                    },
                    disableScreenCapture: {
                        visibleProducts: [R, P, L]
                    }
                },
                U = function() {
                    var e = Object(m.e)().data.domainSyncConfig.ssoUse,
                        t = Object(D.c)({
                            visibleInfo: I
                        }).isVisible,
                        n = {
                            screenLock: {
                                lockRequired: t("lockRequired"),
                                lockType: t("lockType"),
                                lockLimit: t("lockLimit")
                            },
                            restriction: {
                                limitSessionDay: t("limitSessionDay") && !e,
                                limitDataDay: t("limitDataDay"),
                                enableTextCopy: t("enableTextCopy"),
                                disableScreenCapture: t("disableScreenCapture") && !S.a.ENT_LINE
                            }
                        };
                    return {
                        isAvailable: function(e) {
                            if (e in n) return Object.values(n[e]).some(Boolean);
                            for (var t = 0, r = Object.keys(n); t < r.length; t++) {
                                var a = r[t];
                                if (e in n[a]) return n[a][e]
                            }
                            return !1
                        }
                    }
                };

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var V = function() {
                    var e = M(Object(r.useState)(), 2),
                        t = e[0],
                        n = e[1],
                        a = function() {
                            Promise.all([_.h.getMobileSecurity(!0), x.b.getLoginPolicy()]).then((function(e) {
                                var t = M(e, 2),
                                    r = t[0].data,
                                    a = t[1].data;
                                n(function(e, t) {
                                    var n = e.passCodeLockDTO,
                                        r = e.mdmDTO.thirdPartyMdmDTO,
                                        a = t.loginSessionTime;
                                    return {
                                        lockRequired: Object(b.i)(n, "essential"),
                                        lockType: Object(b.i)(n, "type"),
                                        lockLimit: Object(b.i)(n, "limit"),
                                        limitSessionDay: Object(b.i)(a, "mobileApp"),
                                        limitDataDay: Object(b.i)(e, "dataTerm"),
                                        enableTextCopy: Object(b.i)(e, "enableTextCopy"),
                                        disableScreenCapture: Object(b.i)(e, "disableScreenCapture"),
                                        screenCaptureLogType: Object(b.i)(e, "screenCaptureLogType"),
                                        externalMdmUse: Object(b.i)(r, "enable"),
                                        externalOtherDomainRestrict: Object(b.i)(r, "otherDomainRestrict"),
                                        externalAuthCodeAuto: Object(b.i)(r, "authCodeAuto"),
                                        externalAuthCode: Object(b.i)(r, "authCode")
                                    }
                                }(r, a))
                            }))
                        };
                    return Object(r.useEffect)((function() {
                        a()
                    }), []), {
                        data: t,
                        reloadData: a
                    }
                },
                q = n(1708),
                $ = {
                    lockRequired: {
                        type: q.d.EXCLUDE_PAID,
                        products: [A.e.APPROVAL, A.e.DRIVE]
                    },
                    lockType: {
                        type: q.d.EXCLUDE_PAID,
                        products: [A.e.APPROVAL, A.e.DRIVE]
                    },
                    lockLimit: {
                        type: q.d.EXCLUDE_PAID,
                        products: [A.e.APPROVAL, A.e.DRIVE]
                    },
                    limitSessionDay: {
                        type: q.d.ALL_FREE
                    },
                    limitDataDay: {
                        type: q.d.SOME_FREE
                    },
                    enableTextCopy: {
                        type: q.d.EXCLUDE_PAID,
                        products: [A.e.APPROVAL]
                    },
                    disableScreenCapture: {
                        type: q.d.EXCLUDE_PAID,
                        products: [A.e.APPROVAL, A.e.DRIVE]
                    },
                    externalMdmUse: {
                        type: q.d.EXCLUDE_PAID,
                        products: [A.e.APPROVAL, A.e.DRIVE, A.e.NOTE, A.e.NOTE_AI]
                    }
                },
                B = function() {
                    return Object(q.e)({
                        freePlanInfo: $
                    })
                };

            function X(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return K(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var G = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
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
                            }))).then(l, o)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                J = s.a.GUIDE_DOCS_URL,
                W = /\w{15,15}$/,
                H = function(e) {
                    var t = e.data,
                        n = e.reloadData,
                        i = e.onMainUpdate,
                        o = Object(l.a)().t,
                        c = Object(b.l)(t, b.k),
                        s = c.state,
                        m = c.dispatch,
                        p = Object(k.b)(),
                        g = B().isFreePlan,
                        E = X(Object(r.useState)(!0), 2),
                        C = E[0],
                        x = E[1],
                        j = X(Object(r.useState)(""), 2),
                        S = j[0],
                        A = j[1],
                        D = X(Object(r.useState)(t.externalAuthCode.value || ""), 2),
                        R = D[0],
                        T = D[1],
                        P = Object(r.useRef)(null),
                        L = s.externalAuthCode,
                        I = s.externalAuthCodeAuto,
                        U = s.externalMdmUse,
                        M = s.externalOtherDomainRestrict,
                        F = function() {
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (C) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(v.a)();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        V = function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                                t = arguments.length > 1 ? arguments[1] : void 0;
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var r, a, i;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if ((r = e || R).trim()) {
                                                n.next = 3;
                                                break
                                            }
                                            return n.abrupt("return");
                                        case 3:
                                            return m({
                                                type: b.a.Change,
                                                payload: {
                                                    field: "externalAuthCode",
                                                    value: r
                                                }
                                            }), n.next = 6, _.h.checkExternalMdmAuthCodeDuplication({
                                                authCode: r,
                                                otherDomainRestrict: O.a.isUndefined(t) ? M.value : t
                                            });
                                        case 6:
                                            a = n.sent, i = a.data, A(i ? M.value ? o("3rdmdm.keyval.ertxt.overlap") : o("3rdmdm.keyval.ertxt.groupcompany") : "");
                                        case 9:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        q = function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                                t = arguments.length > 1 ? arguments[1] : void 0;
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            W.test((e || R).trim()) ? V(e, t) : A(o("3rdmdm.keyval.custom.desc"));
                                        case 1:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        $ = function() {
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            m({
                                                type: b.a.Change,
                                                payload: {
                                                    field: "externalAuthCodeAuto",
                                                    value: !I.value
                                                }
                                            });
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return Object(r.useLayoutEffect)((function() {
                        q(R, M.value)
                    }), [R, I.value, L.value, M.value]), Object(r.useEffect)((function() {
                        var e;
                        e = s, P.current = e, x(!Object(b.j)(e))
                    }), [s]), Object(r.useEffect)((function() {
                        T(t.externalAuthCode.value || "")
                    }), [t]), Object(r.useEffect)((function() {
                        G(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!U.value || U.defaultValue || L.value) {
                                            e.next = 15;
                                            break
                                        }
                                        if (m({
                                                type: b.a.Change,
                                                payload: {
                                                    field: "externalAuthCodeAuto",
                                                    value: !0
                                                }
                                            }), L.value) {
                                            e.next = 15;
                                            break
                                        }
                                        return e.prev = 3, e.next = 6, _.h.generateExternalMdmAuthCode();
                                    case 6:
                                        t = e.sent, n = t.data, q(n), T(n), e.next = 15;
                                        break;
                                    case 12:
                                        e.prev = 12, e.t0 = e.catch(3), console.error(e.t0);
                                    case 15:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [3, 12]
                            ])
                        })))
                    }), [U.value]), a.a.createElement(d.d, {
                        className: "security",
                        title: o("3rdmdm.header"),
                        task: a.a.createElement(b.g, {
                            cancelDisabled: C,
                            saveDisabled: !!S || C,
                            onCancel: function() {
                                return G(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, F();
                                            case 2:
                                                n();
                                            case 3:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            },
                            onSave: function() {
                                return G(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.prev = 0, e.next = 3, Object(u.c)((function(e, t) {
                                                    return {
                                                        title: o("common.alert.confirmsave.tit"),
                                                        description: o("common.alert.confirmsave.desc.five"),
                                                        onConfirm: e,
                                                        onCancel: t
                                                    }
                                                }));
                                            case 3:
                                                return x(!0), e.next = 6, N(P.current, s);
                                            case 6:
                                                Object(f.a)(o("common.toast.saved")), e.next = 12;
                                                break;
                                            case 9:
                                                e.prev = 9, e.t0 = e.catch(0), console.error(e.t0);
                                            case 12:
                                                return e.prev = 12, n(), i(), e.finish(12);
                                            case 16:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [0, 9, 12, 16]
                                    ])
                                })))
                            }
                        }),
                        onLeave: function(e) {
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, F();
                                        case 2:
                                            e();
                                        case 3:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, a.a.createElement("div", {
                        className: "settings_external_mdm"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_security"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, o("3rdmdm.header"), a.a.createElement(w.b, null, o("3rdmdm.tooltip"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "toggle"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "toggle_external_mdm",
                        disabled: g("externalMdmUse"),
                        checked: U.value,
                        value: U.value,
                        onChange: function(e) {
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if ("false" !== (n = e.target.value)) {
                                                t.next = 5;
                                                break
                                            }
                                            return t.next = 4, Object(u.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: o("3rdmdm.alert.confirmchange.tit"),
                                                    description: o("3rdmdm.alert.confirmchange.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            V();
                                        case 5:
                                            m({
                                                type: b.a.Change,
                                                payload: {
                                                    field: "externalMdmUse",
                                                    value: "true" !== n
                                                }
                                            });
                                        case 6:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "toggle_external_mdm"
                    }, o("3rdmdm.header"))))), U.value && a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "chk"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "checkbox2",
                        disabled: g("externalMdmUse"),
                        checked: M.value,
                        value: M.value,
                        onChange: function(e) {
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            n = "true" !== e.target.value, m({
                                                type: b.a.Change,
                                                payload: {
                                                    field: "externalOtherDomainRestrict",
                                                    value: n
                                                }
                                            }), q(void 0, n);
                                        case 3:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "checkbox2"
                    }, o("3rdmdm.restrictdomain.lbl")), a.a.createElement(w.b, null, o("3rdmdm.restrictdomain.tooltip"))), a.a.createElement("p", {
                        className: "desc"
                    }, o("3rdmdm.desc"), " ", a.a.createElement(y.b, {
                        onClick: function() {
                            return p.open("".concat(J, "/adm-secmobile-extmdm"))
                        },
                        className: "link",
                        rel: "noreferrer",
                        target: "_blank"
                    }, o("3rdmdm.guide.link")))))), U.value && a.a.createElement("div", {
                        className: "lw_box"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, o("3rdmdm.confkey.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "inp"
                    }, a.a.createElement("label", {
                        htmlFor: "config_key",
                        className: "blind"
                    }, o("3rdmdm.confkey.lbl")), a.a.createElement("input", {
                        type: "text",
                        id: "config_key",
                        className: "lw_input",
                        placeholder: "LineworksAuthCode",
                        disabled: !0
                    })))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, o("3rdmdm.valtype.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, "String")), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, o("3rdmdm.keyval.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "type"
                    }, a.a.createElement("span", {
                        className: "radio"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "key_value_type",
                        id: "key_value_type_radio1",
                        disabled: g("externalMdmUse"),
                        checked: I.value,
                        onChange: $
                    }), a.a.createElement("label", {
                        htmlFor: "key_value_type_radio1"
                    }, o("3rdmdm.keyval.auto.lbl"))), a.a.createElement("span", {
                        className: "radio"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "key_value_type",
                        id: "key_value_type_radio2",
                        disabled: g("externalMdmUse"),
                        checked: !I.value,
                        onChange: $
                    }), a.a.createElement("label", {
                        htmlFor: "key_value_type_radio2"
                    }, o("3rdmdm.keyval.custom.lbl")))), a.a.createElement("div", {
                        className: "key_validation validating"
                    }, a.a.createElement("span", {
                        className: h()("inp", {
                            invalid: !I.value && !!S,
                            valid: !I.value && !S
                        })
                    }, a.a.createElement("label", {
                        htmlFor: "key_value",
                        className: "blind"
                    }, o("3rdmdm.keyval.lbl")), a.a.createElement("input", {
                        type: "text",
                        id: "key_value",
                        className: "lw_input",
                        value: R || "",
                        onChange: function(e) {
                            return T(e.target.value)
                        },
                        disabled: I.value,
                        maxLength: 15
                    }), a.a.createElement("span", {
                        className: "ico_checked"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, "check"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_replace",
                        style: I.value ? {} : {
                            display: "none"
                        },
                        onClick: function() {
                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(u.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: o("3rdmdm.keyval.alert.confirmchange"),
                                                    description: o("3rdmdm.keyval.alert.confirmchangeDesc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 2:
                                            return e.prev = 2, e.next = 5, _.h.generateExternalMdmAuthCode();
                                        case 5:
                                            t = e.sent, n = t.data, T(n), m({
                                                type: b.a.Change,
                                                payload: {
                                                    field: "externalAuthCode",
                                                    value: n
                                                }
                                            }), e.next = 14;
                                            break;
                                        case 11:
                                            e.prev = 11, e.t0 = e.catch(2), console.error(e.t0);
                                        case 14:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [2, 11]
                                ])
                            })))
                        }
                    }, o("3rdmdm.keyval.btn.reissue")), a.a.createElement("p", {
                        className: h()("infor", {
                            warning: !!S
                        })
                    }, S || o("3rdmdm.keyval.custom.desc")))))))))
                },
                Y = n(1983),
                z = function(e) {
                    var t = e.editing,
                        n = e.isFreePlan,
                        r = e.label,
                        i = e.tooltip,
                        o = e.onToggle,
                        c = e.children,
                        u = Object(l.a)().t,
                        s = Object(Y.b)(),
                        m = function() {
                            n || null == o || o(!t)
                        };
                    return a.a.createElement("div", {
                        className: h()("lw_tr", {
                            expanded: t,
                            ui_freeplus: n
                        }),
                        onClick: m
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("em", null, r), i && a.a.createElement(Y.a, Object.assign({
                        desc: i
                    }, s)), n && a.a.createElement(q.b, null)), a.a.createElement("div", {
                        className: "lw_td"
                    }, !!o && !n && a.a.createElement("button", {
                        type: "button",
                        className: "btn_expand"
                    }, u("mobilesecurity.mdmexcpt.lbl.setting")), a.a.createElement("div", {
                        onClick: t ? void 0 : m
                    }, c)))
                },
                Q = function(e) {
                    var t = e.className,
                        n = void 0 === t ? "" : t,
                        r = e.title,
                        i = e.children;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", {
                        className: "sub_title"
                    }, r), a.a.createElement("div", {
                        className: h()("lw_table tb_security", n)
                    }, i))
                },
                Z = function(e) {
                    var t = e.state,
                        n = Object(l.a)().t,
                        r = Object(d.f)(),
                        i = B().isFreePlan,
                        o = t.externalMdmUse,
                        c = t.externalOtherDomainRestrict,
                        u = t.externalAuthCode;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "external_mdm"
                    }, a.a.createElement(Q, {
                        title: n("mobilesecurity.3rdmdm.lbl")
                    }, a.a.createElement(z, {
                        label: n("mobilesecurity.3rdmdm.lbl"),
                        editing: !1,
                        tooltip: n("mobilesecurity.3rdmdm.tooltip"),
                        isFreePlan: i("externalMdmUse")
                    }, a.a.createElement("span", {
                        className: "status"
                    }, o.value ? n("common.use") : n("common.notuse")), !!o.value && !!c.value && a.a.createElement("span", {
                        className: "sub_status"
                    }, "(", n("mobilesecurity.3rdmdm.restrictdomain.opn.y"), ")"), a.a.createElement("button", {
                        type: "button",
                        className: "btn_setting",
                        onClick: function() {
                            return r.push("#external-mdm")
                        }
                    }, n("mobilesecurity.mdmexcpt.lbl.manage")))), !!o.value && a.a.createElement("div", {
                        className: "lw_box"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("3rdmdm.confkey.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "inp"
                    }, a.a.createElement("label", {
                        htmlFor: "config_key",
                        className: "blind"
                    }, n("3rdmdm.confkey.lbl")), a.a.createElement("input", {
                        type: "text",
                        id: "config_key",
                        className: "lw_input",
                        value: "LineworksAuthCode",
                        disabled: !0
                    })))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("3rdmdm.valtype.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, "String")), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("3rdmdm.keyval.lbl")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "inp"
                    }, a.a.createElement("label", {
                        htmlFor: "key_value",
                        className: "blind"
                    }, n("3rdmdm.keyval.lbl")), a.a.createElement("input", {
                        type: "text",
                        id: "key_value",
                        className: "lw_input",
                        value: u.value,
                        disabled: !0
                    }))))))), a.a.createElement("p", {
                        className: "lw_note"
                    }, n("mobilesecurity.3rdmdm.multiproduct.desc")))
                },
                ee = n(10),
                te = n(1711),
                ne = 86400,
                re = 2592e3,
                ae = 15552e3,
                ie = 31536e3;

            function le(e) {
                return function(e) {
                    if (Array.isArray(e)) return oe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return oe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oe(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ce = function(e) {
                    switch (e) {
                        case ne:
                            return ee.a.t("mobilesecurity.restriction.timeout.opn.1d");
                        case re:
                            return ee.a.t("mobilesecurity.restriction.timeout.opn.30d");
                        case ae:
                            return ee.a.t("mobilesecurity.restriction.timeout.opn.180d");
                        case ie:
                            return ee.a.t("mobilesecurity.restriction.timeout.opn.1yr");
                        default:
                            return ""
                    }
                },
                ue = function(e) {
                    var t = e.state,
                        n = e.dispatch,
                        r = e.bindToggle,
                        i = Object(l.a)().t,
                        o = Object(te.e)(),
                        c = Object(k.b)(),
                        m = B().isFreePlan,
                        d = U().isAvailable,
                        f = t.limitSessionDay,
                        p = t.limitDataDay,
                        v = t.enableTextCopy,
                        y = t.disableScreenCapture,
                        g = t.screenCaptureLogType;
                    return a.a.createElement(Q, {
                        title: i("mobilesecurity.restriction.header")
                    }, d("limitSessionDay") && a.a.createElement(z, {
                        label: i("mobilesecurity.restriction.timeout.lbl"),
                        editing: f.editing,
                        tooltip: i("mobilesecurity.restriction.timeout.tooltip", {
                            day: ce(f.value)
                        }),
                        onToggle: r("limitSessionDay"),
                        isFreePlan: m("limitSessionDay")
                    }, a.a.createElement(b.f, Object.assign({}, C, {
                        id: "mobile_limit_session_day",
                        editing: f.editing,
                        selectedValue: f.value,
                        selectOptions: [].concat(le(s.e ? [{
                            value: ne,
                            label: ce(ne)
                        }] : []), [{
                            value: re,
                            label: ce(re)
                        }, {
                            value: ae,
                            label: ce(ae)
                        }, {
                            value: ie,
                            label: ce(ie)
                        }]),
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "limitSessionDay",
                                    value: parseInt(e, 10)
                                }
                            })
                        }
                    }))), d("limitDataDay") && a.a.createElement(z, {
                        label: i("mobilesecurity.restriction.storeperiod.lbl"),
                        editing: p.editing,
                        tooltip: i("mobilesecurity.restriction.storeperiod.tooltip"),
                        onToggle: r("limitDataDay"),
                        isFreePlan: m("limitDataDay")
                    }, a.a.createElement(b.f, Object.assign({}, C, {
                        id: "mobile_limit_session_day",
                        editing: p.editing,
                        selectedValue: p.value.toString(),
                        selectOptions: [{
                            value: "0",
                            label: i("mobilesecurity.restriction.storeperiod.opn.none")
                        }, {
                            value: "3",
                            label: i("mobilesecurity.restriction.storeperiod.opn.3d")
                        }, {
                            value: "7",
                            label: i("mobilesecurity.restriction.storeperiod.opn.7d")
                        }, {
                            value: "30",
                            label: i("mobilesecurity.restriction.storeperiod.opn.30d")
                        }],
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "limitDataDay",
                                    value: parseInt(e, 10)
                                }
                            })
                        }
                    }))), d("enableTextCopy") && a.a.createElement(z, {
                        label: i("mobilesecurity.restriction.textcopy.lbl"),
                        editing: v.editing,
                        tooltip: i("mobilesecurity.restriction.textcopy.tooltip"),
                        onToggle: r("enableTextCopy"),
                        isFreePlan: m("enableTextCopy")
                    }, a.a.createElement(b.h, Object.assign({}, C, {
                        id: "mobile_limit_text_copy",
                        onLabel: i("filesecurity.mobileapp.textcopy.status.on"),
                        offLabel: i("filesecurity.mobileapp.textcopy.status.off"),
                        used: !v.value,
                        editing: v.editing,
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "enableTextCopy",
                                    value: !e
                                }
                            })
                        }
                    }))), d("disableScreenCapture") && a.a.createElement(z, {
                        label: i("mobilesecurity.restriction.capture.lbl"),
                        editing: y.editing,
                        tooltip: i("mobilesecurity.restriction.capture.tooltip"),
                        onToggle: r("disableScreenCapture"),
                        isFreePlan: m("disableScreenCapture")
                    }, a.a.createElement(b.h, Object.assign({}, C, {
                        id: "mobile_restrict_capture",
                        onLabel: i("filesecurity.mobileapp.capture.status.on"),
                        offLabel: i("filesecurity.mobileapp.capture.status.off"),
                        used: y.value,
                        editing: y.editing,
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "disableScreenCapture",
                                    value: e
                                }
                            }), e && "" === g.value && n({
                                type: b.a.Change,
                                payload: {
                                    field: "screenCaptureLogType",
                                    value: "BLOCK"
                                }
                            })
                        }
                    })), !!y.value && a.a.createElement(b.e, Object.assign({}, C, {
                        id: "mobile_restrict_capture_android",
                        editing: y.editing,
                        selectedValue: g.value,
                        selectOptions: [{
                            value: "BLOCK",
                            label: i("mobilesecurity.restriction.capture.opn.block")
                        }, {
                            value: "LOG",
                            label: i("mobilesecurity.restriction.capture.opn.log")
                        }],
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "screenCaptureLogType",
                                    value: e
                                }
                            })
                        }
                    })), y.editing && a.a.createElement("div", {
                        className: "option_box"
                    }, a.a.createElement("p", {
                        className: "lw_note_list_head"
                    }, i("filesecurity.mobileapp.capture.description.header")), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, i("filesecurity.mobileapp.capture.description.desc0")), a.a.createElement("li", null, i("filesecurity.mobileapp.capture.description.desc1"), " ", a.a.createElement("a", {
                        href: "#",
                        onClick: function(e) {
                            var t, n;
                            (e.preventDefault(), e.stopPropagation(), (n = o.find((function(e) {
                                return e.id === te.a.AUDIT
                            }))) && (null === (t = n.lnbs) || void 0 === t ? void 0 : t.find((function(e) {
                                return e.id === te.a.AUDIT_SCREEN_CAPTURE
                            })))) ? c.open("/audit/mobile-capture"): Object(u.c)((function(e) {
                                return {
                                    title: i("filesecurity.mobileapp.capture.description.alert"),
                                    onConfirm: e
                                }
                            }))
                        }
                    }, i("filesecurity.mobileapp.capture.description.link")))))))
                },
                se = function(e) {
                    var t = e.state,
                        n = e.dispatch,
                        r = e.bindToggle,
                        i = Object(l.a)().t,
                        o = B().isFreePlan,
                        c = U().isAvailable,
                        u = t.lockRequired,
                        s = t.lockType,
                        m = t.lockLimit;
                    return a.a.createElement(Q, {
                        title: i("mobilesecurity.screenlock.header")
                    }, c("lockRequired") && a.a.createElement(z, {
                        label: i("mobilesecurity.screenlock.enforce.lbl"),
                        editing: u.editing,
                        onToggle: r("lockRequired"),
                        isFreePlan: o("lockRequired")
                    }, a.a.createElement(b.e, Object.assign({}, C, {
                        id: "mobile_lock_required",
                        editing: u.editing,
                        selectedValue: u.value ? "required" : "option",
                        selectOptions: [{
                            value: "required",
                            label: i("mobilesecurity.screenlock.enforce.opn.mandatory")
                        }, {
                            value: "option",
                            label: i("mobilesecurity.screenlock.enforce.opn.opnal")
                        }],
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "lockRequired",
                                    value: "required" === e
                                }
                            })
                        }
                    }))), c("lockType") && a.a.createElement(z, {
                        label: i("mobilesecurity.screenlock.pintype.lbl"),
                        editing: s.editing,
                        onToggle: r("lockType"),
                        isFreePlan: o("lockType")
                    }, a.a.createElement(b.e, Object.assign({}, C, {
                        id: "mobile_lock_type",
                        editing: s.editing,
                        selectedValue: s.value,
                        selectOptions: [{
                            value: "NF4",
                            label: i("mobilesecurity.screenlock.pintype.opn.4num")
                        }, {
                            value: "EM6",
                            label: i("mobilesecurity.screenlock.pintype.opn.6charnum")
                        }, {
                            value: "EM8",
                            label: i("mobilesecurity.screenlock.pintype.opn.8charnum")
                        }],
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "lockType",
                                    value: e
                                }
                            })
                        }
                    }))), c("lockLimit") && a.a.createElement(z, {
                        label: i("mobilesecurity.screenlock.unlocktry.lbl"),
                        editing: m.editing,
                        onToggle: r("lockLimit"),
                        isFreePlan: o("lockLimit")
                    }, a.a.createElement(b.f, Object.assign({}, C, {
                        id: "mobile_lock_limit",
                        editing: m.editing,
                        selectedValue: m.value.toString(),
                        selectOptions: O.a.range(3, 11).map((function(e) {
                            return {
                                value: e.toString(),
                                label: i("mobilesecurity.screenlock.unlocktry.opn", {
                                    n: e
                                })
                            }
                        })),
                        onChange: function(e) {
                            n({
                                type: b.a.Change,
                                payload: {
                                    field: "lockLimit",
                                    value: parseInt(e, 10)
                                }
                            })
                        }
                    }))))
                };

            function me(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return de(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? de(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function de(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var fe = function(e) {
                var t = e.data,
                    n = e.onUpdate,
                    i = Object(l.a)().t,
                    o = Object(b.l)(t, b.k),
                    c = U().isAvailable,
                    u = me(Object(r.useState)(!1), 2),
                    m = u[0],
                    d = u[1],
                    f = !c("screenLock") && !c("restriction");
                return Object(r.useEffect)((function() {
                    n(o.state)
                }), [o.state]), a.a.createElement(a.a.Fragment, null, c("screenLock") && a.a.createElement(se, Object.assign({}, o)), c("restriction") && a.a.createElement(ue, Object.assign({}, o)), f ? a.a.createElement(Z, {
                    state: o.state
                }) : a.a.createElement(a.a.Fragment, null, !s.e && a.a.createElement("div", {
                    className: "toggle_external_mdm"
                }, a.a.createElement("button", {
                    type: "button",
                    className: h()("ico_more", {
                        on: !m
                    }),
                    onClick: function() {
                        d(!m)
                    }
                }, i("common.advanced"), a.a.createElement("i", null, i(m ? "common.opn.open" : "common.opn.fold")))), m && a.a.createElement(Z, {
                    state: o.state
                })))
            };

            function pe(e) {
                return function(e) {
                    if (Array.isArray(e)) return ye(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ve(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function be(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || ve(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, t) {
                if (e) {
                    if ("string" == typeof e) return ye(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ye(e, t) : void 0
                }
            }

            function ye(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ge = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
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
                            }))).then(l, o)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                he = a.a.createElement(i.a, null, (function(e) {
                    return e("common.alert.confirmexit")
                }));

            function Ee(e) {
                return (e = e || window.event) && (e.returnValue = he), he
            }
            t.default = function() {
                var e = Object(l.a)().t,
                    t = Object(o.i)(),
                    n = Object(m.e)().data.domainSyncConfig,
                    i = V(),
                    y = i.data,
                    g = i.reloadData,
                    h = B().isFreePlan,
                    E = be(Object(r.useState)(!0), 2),
                    O = E[0],
                    _ = E[1],
                    k = Object(r.useRef)(null),
                    w = function() {
                        return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, Object(u.c)((function(t, n) {
                                            return {
                                                title: e("common.alert.confirmsave.tit"),
                                                description: e("common.alert.confirmsave.desc.five"),
                                                onConfirm: t,
                                                onCancel: n
                                            }
                                        }));
                                    case 2:
                                        return t.prev = 2, _(!0), t.next = 6, N(k.current);
                                    case 6:
                                        Object(f.a)(e("common.toast.saved")), t.next = 12;
                                        break;
                                    case 9:
                                        t.prev = 9, t.t0 = t.catch(2), console.error(t.t0);
                                    case 12:
                                        return t.prev = 12, g(), t.finish(12);
                                    case 15:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [2, 9, 12, 15]
                            ])
                        })))
                    },
                    C = function() {
                        return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (O) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(v.a)();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    x = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        k.current = e, _(!Object(b.j)(e))
                    };
                return Object(r.useEffect)((function() {
                    if (!O) return window.addEventListener("beforeunload", Ee),
                        function() {
                            window.removeEventListener("beforeunload", Ee)
                        }
                }), [O]), "#external-mdm" === t.hash && h("externalMdmUse") ? a.a.createElement(p.c, null) : a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.security")
                    }],
                    banners: pe(n.ssoUse ? [c.b.SSO_SYNC_STRICT] : [])
                }, a.a.createElement(d.b, {
                    className: "security",
                    title: e("mobilesecurity.pgtit"),
                    guide: "/adm-secmobile-qm",
                    task: a.a.createElement(b.g, {
                        cancelDisabled: O,
                        saveDisabled: O,
                        onCancel: function() {
                            return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, C();
                                        case 2:
                                            g();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onSave: w
                    }),
                    onLeave: function(e) {
                        return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        if (!t.hash.startsWith("#external-mdm")) {
                                            n.next = 2;
                                            break
                                        }
                                        return n.abrupt("return");
                                    case 2:
                                        return n.next = 4, C();
                                    case 4:
                                        g(), e();
                                    case 6:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    }
                }, !!y && a.a.createElement(fe, {
                    data: y,
                    onUpdate: x
                }), a.a.createElement(b.g, {
                    cancelDisabled: O,
                    saveDisabled: O,
                    onCancel: function() {
                        return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, C();
                                    case 2:
                                        g();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    onSave: w,
                    atBottom: !0
                })), !s.e && a.a.createElement(d.e, {
                    hash: "#external-mdm"
                }, !!y && a.a.createElement(H, {
                    data: y,
                    reloadData: g,
                    onMainUpdate: x
                })))
            }
        }
    }
]);
//# sourceMappingURL=1264.349785a7a7a55f5c5dea.js.map