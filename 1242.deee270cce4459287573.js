(window.webpackJsonp = window.webpackJsonp || []).push([
    [1242], {
        1702: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return f
            }));
            var n = a(0),
                r = a(7),
                l = a.n(r);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function o(e) {
                return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, a) {
                var n = null;
                return "object" !== o(t) || null === t || Object.entries(t).forEach((function(r) {
                    var l = c(r, 2),
                        i = l[0],
                        p = l[1];
                    a(e[i], p) || (n = null != n ? n : {}, "object" === o(e[i]) && "object" === o(p) ? n[i] = s(e[i], t[i], a) : n[i] = p)
                })), n
            }

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var d = {
                added: null,
                removed: null
            };
            var f = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.a.isEqual,
                    a = Object(n.useState)(e),
                    r = u(a, 2),
                    c = r[0],
                    i = r[1],
                    o = Object(n.useState)(d),
                    m = u(o, 2),
                    f = m[0],
                    y = m[1];
                Object(n.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== p(e) || "object" !== p(c) ? e === c ? void y(d) : void y({
                            added: e,
                            removed: c
                        }) : void y({
                            added: s(c, e, t),
                            removed: s(e, c, t)
                        });
                        i(e)
                    }
                }), [e]);
                var b = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), y(d)
                };
                return [f, b, c]
            }
        },
        2093: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(139),
                c = a(1692),
                i = a(1724),
                o = a(215),
                s = a(1694),
                p = a(25),
                u = a(1773);
            t.a = function(e) {
                var t = e.type,
                    a = e.onClose,
                    n = Object(l.a)().t;
                return r.a.createElement(s.a, null, r.a.createElement(o.a, {
                    className: "ly_common ly_app_description"
                }, t === i.b.BOT && r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
                    className: "ico_bot"
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("h3", {
                    className: "tit"
                }, n("appdirectory.detail.layertext.description.bot")), r.a.createElement("p", {
                    className: "cont"
                }, r.a.createElement(c.a, {
                    i18nKey: "appdirectory.detail.layertext.description.botlocation",
                    components: [r.a.createElement("strong", {
                        key: "0",
                        className: "point"
                    })]
                })), r.a.createElement("div", {
                    className: "shot_cover"
                }, r.a.createElement("img", {
                    alt: "",
                    src: Object(u.c)(t, p.a)
                }))), t === i.b.MSG_ADD_ON && r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
                    className: "ico_message"
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("h3", {
                    className: "tit"
                }, n("appdirectory.detail.layertext.description.msgaddon")), r.a.createElement("p", {
                    className: "cont"
                }, r.a.createElement(c.a, {
                    i18nKey: "appdirectory.detail.layertext.msgaddonlocation",
                    components: [r.a.createElement("strong", {
                        key: "0",
                        className: "point"
                    })]
                })), r.a.createElement("div", {
                    className: "shot_cover"
                }, r.a.createElement("img", {
                    alt: "",
                    src: Object(u.c)(t, p.a)
                }))), t === i.b.EXTERNAL_INTEGRATION && r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
                    className: "ico_login"
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("h3", {
                    className: "tit"
                }, n("appdirectory.detail.layertext.oidc")), r.a.createElement("div", {
                    className: "shot_cover"
                }, r.a.createElement("img", {
                    alt: "",
                    src: Object(u.c)(t, p.a)
                }))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: a
                }, n("common.close"))))
            }
        },
        2192: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(139),
                c = a(1724),
                i = a(15),
                o = a(84),
                s = a(216),
                p = a(2093),
                u = function(e) {
                    var t = e.type,
                        a = e.onClick,
                        n = Object(l.a)().t;
                    return r.a.createElement("a", {
                        href: "#",
                        className: "app_type",
                        onClick: function(e) {
                            e.preventDefault(), a(t)
                        }
                    }, t === c.b.BOT && n("appdirectory.detail.apptype.bot"), t === c.b.MSG_ADD_ON && n("appdirectory.detail.apptype.msgaddon"), t === c.b.EXTERNAL_INTEGRATION && n("appdirectory.detail.apptype.oidc"))
                },
                m = a(1773),
                d = a(1769);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            t.a = function() {
                var e, t, a = Object(l.a)().t,
                    y = f(Object(n.useState)(), 2),
                    b = y[0],
                    v = y[1],
                    E = Object(d.a)(),
                    g = E.appId,
                    _ = E.version,
                    N = Object(i.e)().data.region,
                    h = Object(s.c)((function() {
                        return c.c.getApp(g, _).then((function(e) {
                            return e.data
                        }))
                    }), [g, _]),
                    O = Object(s.c)((function() {
                        return c.c.getAppPaymentType(g, _).then((function(e) {
                            return "PAID" === e
                        }))
                    }), [g, _]),
                    j = Object(n.useMemo)((function() {
                        return (null == h ? void 0 : h.plans.length) ? h.plans.includes("ALL") ? m.a.map(m.d) : h.plans.map(m.d) : [a("ad_no_plan")]
                    }), [h]),
                    A = Object(n.useMemo)((function() {
                        if (h) return m.g.filter((function(e) {
                            return h.serviceAuths.includes(e)
                        })).map((function(e) {
                            return Object(m.e)(e)
                        }))
                    }), [null == h ? void 0 : h.serviceAuths]);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "apps_information"
                }, r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("app_info_payment")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, "boolean" == typeof O && r.a.createElement("span", {
                    className: "text"
                }, a(O ? "app_info_paid" : "app_info_free")))), !!(null === (e = null == h ? void 0 : h.types) || void 0 === e ? void 0 : e.length) && h.types.length > 0 && r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title app_type"
                }, a("appdirectory.detail.subtitle.apptype")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, r.a.createElement("div", {
                    className: "app_type_cover"
                }, h.types.map((function(e, t) {
                    return r.a.createElement(u, {
                        key: t,
                        type: e,
                        onClick: v
                    })
                }))))), j && "jp" === N && r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("appdirectory.detail.subtitle.plan")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, j.map((function(e) {
                    return r.a.createElement("span", {
                        className: "plan",
                        key: e
                    }, e)
                })))), A && "jp" !== N && r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("appdirectory.detail.subtitle.service")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, A.map((function(e) {
                    return r.a.createElement("span", {
                        className: "service"
                    }, e)
                })))), r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("appdirectory.detail.subtitle.third_party")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, r.a.createElement(o.a, {
                    href: null !== (t = null == h ? void 0 : h.solutionPartnerSiteUrl) && void 0 !== t ? t : "#",
                    className: "link"
                }, null == h ? void 0 : h.solutionPartnerName)))), b && r.a.createElement(p.a, {
                    type: b,
                    onClose: function() {
                        return v(void 0)
                    }
                }))
            }
        },
        2649: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return K
            }));
            var n = a(0),
                r = a.n(n),
                l = a(214),
                c = a(21),
                i = a.n(c),
                o = a(140),
                s = a(139),
                p = a(1692),
                u = a(31),
                m = a(1724),
                d = a(1962),
                f = a(1699),
                y = a(28),
                b = a(44),
                v = a(1702),
                E = a(142),
                g = a(175),
                _ = a(1693),
                N = a(216),
                h = a(1697),
                O = a(1735),
                j = a(2192),
                A = a(1769),
                S = a(2293),
                w = function(e) {
                    var t = e.title,
                        a = Object(A.a)(),
                        n = a.appId,
                        l = a.version,
                        c = Object(N.c)((function() {
                            return m.c.getAppPermissions(n, l)
                        }), [n, l]);
                    return (null == c ? void 0 : c.length) ? r.a.createElement(r.a.Fragment, null, t && r.a.createElement("h4", {
                        className: "sub_title"
                    }, t), r.a.createElement("div", {
                        className: "lw_table tb_rows_drop tb_apps_service_auth"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement(p.a, {
                        i18nKey: "appdirectory.setting.lbl.svcauthority"
                    })), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(S.a, {
                        permissions: c
                    }))))) : null
                },
                I = a(2294),
                k = a(2094),
                x = a(215),
                U = a(1694),
                C = a(25),
                P = a(1773),
                T = function(e) {
                    var t = e.appName,
                        a = void 0 === t ? "" : t,
                        n = e.types,
                        l = void 0 === n ? [] : n,
                        c = e.onClose,
                        i = Object(s.a)().t;
                    return r.a.createElement(U.a, null, r.a.createElement(x.a, {
                        className: "ly_common ly_app_description"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, r.a.createElement(p.a, {
                        i18nKey: "appdirectory.setting.installedlayer.title",
                        values: {
                            appName: a
                        },
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "point"
                        })]
                    })), r.a.createElement("p", {
                        className: "cont"
                    }, i("appdirectory.setting.installedlayer.description")), l.map((function(e) {
                        return r.a.createElement(r.a.Fragment, null, e === m.b.BOT && r.a.createElement("div", {
                            className: "app_type"
                        }, r.a.createElement("span", {
                            className: "type_name"
                        }, "[", i("appdirectory.detail.apptype.bot"), "]"), r.a.createElement("p", {
                            className: "desc"
                        }, r.a.createElement(p.a, {
                            i18nKey: "appdirectory.setting.installedlayer.botlocation",
                            components: [r.a.createElement("strong", {
                                key: "0",
                                className: "point"
                            })]
                        })), r.a.createElement("div", {
                            className: "shot_cover"
                        }, r.a.createElement("img", {
                            alt: "",
                            src: Object(P.b)(e, C.a)
                        }))), e === m.b.MSG_ADD_ON && r.a.createElement("div", {
                            className: "app_type"
                        }, r.a.createElement("span", {
                            className: "type_name"
                        }, "[", i("appdirectory.detail.apptype.msgaddon"), "]"), r.a.createElement("p", {
                            className: "desc"
                        }, r.a.createElement(p.a, {
                            i18nKey: "appdirectory.setting.installedlayer.msgaddonocation",
                            components: [r.a.createElement("strong", {
                                key: "0",
                                className: "point"
                            })]
                        })), r.a.createElement("div", {
                            className: "shot_cover"
                        }, r.a.createElement("img", {
                            alt: "",
                            src: Object(P.b)(e, C.a)
                        }))), e === m.b.EXTERNAL_INTEGRATION && r.a.createElement("div", {
                            className: "app_type"
                        }, r.a.createElement("span", {
                            className: "type_name"
                        }, i("appdirectory.detail.layer.oidc.01")), r.a.createElement("p", {
                            className: "desc"
                        }, i("appdirectory.detail.layer.oidc.02")), r.a.createElement("div", {
                            className: "shot_cover"
                        }, r.a.createElement("img", {
                            alt: "",
                            src: Object(P.b)(e, C.a)
                        }))))
                    })), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: c
                    }, i("appdirectory.setting.alert.confirm"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: c
                    }, i("common.close"))))
                };

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var M = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            try {
                                o(n.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                },
                D = [m.a.INSTALLED, m.a.UNUPDATABLE],
                F = Symbol("ERROR_APP"),
                G = Symbol("ERROR_INSTALL_STATUS");

            function K() {
                var e, t, a = this,
                    c = Object(s.a)().t,
                    S = Object(u.h)(),
                    x = Object(A.a)(),
                    U = x.appId,
                    C = x.version,
                    P = R(Object(O.b)(), 2),
                    L = P[0],
                    K = P[1],
                    B = R(Object(n.useState)(null), 2),
                    q = B[0],
                    $ = B[1],
                    X = Object(N.c)((function() {
                        return m.c.getApp(U, C).then((function(e) {
                            return e.data
                        })).catch((function() {
                            $(F)
                        }))
                    }), [U, C]),
                    H = Object(N.c)((function() {
                        return m.c.getAppInstallationInfo(U, C).catch((function() {
                            $(G)
                        }))
                    }), [U, C]),
                    J = Object(N.c)((function() {
                        return m.c.getLicenseAppBillingType(U)
                    }), [U]),
                    z = Object(n.useMemo)((function() {
                        return !!J && ["LICENSE_ITEM", "LICENSE_USER"].includes(J)
                    }), [J]),
                    V = Object(N.c)((function() {
                        return M(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, a, n, r, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (z) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", null);
                                    case 2:
                                        return e.next = 4, Promise.all([d.a.getAppProducts(U), d.a.getUsingApps(U)]);
                                    case 4:
                                        return t = e.sent, a = R(t, 2), n = a[0], r = a[1], l = n.ecoAppProducts.find((function(e) {
                                            return e.productId === r.productId
                                        })), e.abrupt("return", {
                                            appProducts: n,
                                            usingProduct: l,
                                            usage: r
                                        });
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [z, L.saved]),
                    W = Object(E.c)().setHandler;
                Object(n.useEffect)((function() {
                    q !== F ? (q === G || H && !D.includes(H)) && S.push("/appdirectory/detail/".concat(U, "/").concat(C)) : S.push("/appdirectory/main")
                }), [q, H, U, C]);
                var Y = R(Object(n.useState)({
                        isForAllUsers: void 0,
                        users: [],
                        addUsers: [],
                        removeUsers: []
                    }), 2),
                    Q = Y[0],
                    Z = Y[1],
                    ee = R(Object(n.useState)(!1), 2),
                    te = ee[0],
                    ae = ee[1],
                    ne = R(Object(v.a)(te ? Q : void 0), 2),
                    re = ne[0],
                    le = ne[1],
                    ce = Object(n.useMemo)((function() {
                        return !(!re.added && !re.removed)
                    }), [re]),
                    ie = Object(N.c)((function() {
                        return !!(null == X ? void 0 : X.isTestApp) || m.c.getAppVersion(U).then((function(e) {
                            return e.isInstalledServiceAppLatest
                        }))
                    }), [null == X ? void 0 : X.isTestApp], {
                        default: !1
                    }),
                    oe = Object(n.useMemo)((function() {
                        return !!ie && (!!ce && (!!Q.isForAllUsers || Q.users.length > 0))
                    }), [Q, ce, ie]);
                return Object(n.useEffect)((function() {
                    L.saved && Object(h.a)(c("common.toast.saved"))
                }), [L.saved]), H && D.includes(H) && J ? r.a.createElement(_.c, {
                    breadcrumbs: [{
                        label: c("gnb.appdirectory")
                    }, {
                        label: c("appdirectory.detail.title")
                    }],
                    banners: (null == X ? void 0 : X.isSuspension) ? [f.b.SUSPENDED_APP] : [],
                    isSubPage: !0
                }, L.afterAdd && r.a.createElement(T, {
                    appName: null == X ? void 0 : X.name,
                    types: null == X ? void 0 : X.types,
                    onClose: function() {
                        return K()
                    }
                }), r.a.createElement(_.b, {
                    className: "sub app_market app_market_setting",
                    title: c("appdirectory.setting.title", {
                        name: null == X ? void 0 : X.name
                    }),
                    guide: "/adm-app-qm",
                    smallSubTitleBar: r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "sub_h_tit"
                    }, r.a.createElement("strong", null, null == X ? void 0 : X.name)), r.a.createElement("button", {
                        type: "button",
                        className: "toggle_subpage",
                        onClick: function() {
                            y.a ? S.replace("/appdirectory/detail/".concat(U, "/").concat(C)) : S.goBack()
                        }
                    }, c("common.close"))),
                    task: r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn btn_cancel",
                        onClick: function() {
                            return S.push("/appdirectory/main")
                        }
                    }, c("appdirectory.setting.mainbtn.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point btn_save",
                        onClick: function() {
                            return M(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, n, r, l, i, o;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if ("LICENSE_USER" !== J) {
                                                e.next = 5;
                                                break
                                            }
                                            if (!((a = null == V ? void 0 : V.usage.licenseCount) && a < Q.users.length)) {
                                                e.next = 5;
                                                break
                                            }
                                            return Object(b.a)({
                                                title: c("appdirectory.appview.add.alert.count.01", {
                                                    n: a
                                                })
                                            }), e.abrupt("return");
                                        case 5:
                                            return e.next = 7, Object(b.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: c("appdirectory.setting.alert.ask_save"),
                                                    description: c("appdirectory.setting.alert.appadd_time_delay"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 7:
                                            if (n = Q.isForAllUsers, r = Q.addUsers, l = Q.removeUsers, i = Q.users, o = {
                                                    isForAllUsers: null != n && n,
                                                    addUsers: n ? [] : r.map((function(e) {
                                                        return {
                                                            userIdNo: e.userIdNo
                                                        }
                                                    })),
                                                    removeUsers: n ? [] : l.map((function(e) {
                                                        return {
                                                            userIdNo: e.userIdNo
                                                        }
                                                    }))
                                                }, e.prev = 9, g.a.show(), "LICENSE_USER" !== J) {
                                                e.next = 16;
                                                break
                                            }
                                            return e.next = 14, m.c.updateLicenseAppUserMeta(U, C, Object.assign(Object.assign({}, o), {
                                                licenseCount: null !== (t = null == V ? void 0 : V.usage.licenseCount) && void 0 !== t ? t : 0
                                            }));
                                        case 14:
                                            e.next = 18;
                                            break;
                                        case 16:
                                            return e.next = 18, m.c.updateAppUserMeta(U, C, o);
                                        case 18:
                                            e.next = 24;
                                            break;
                                        case 20:
                                            return e.prev = 20, e.t0 = e.catch(9), Object(b.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    description: c("appdirectory.setting.erroralert.description"),
                                                    onConfirm: t
                                                }
                                            })), e.abrupt("return");
                                        case 24:
                                            return e.prev = 24, g.a.hide(), e.finish(24);
                                        case 27:
                                            Object(b.c)({
                                                type: "confirm",
                                                title: c("appdirectory.setting.addalert.description"),
                                                onConfirm: b.c.close
                                            }), Object(h.a)(c("common.toast.saved")), Z({
                                                isForAllUsers: n,
                                                addUsers: [],
                                                removeUsers: [],
                                                users: n ? [] : i
                                            }), le();
                                        case 31:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [9, 20, 24, 27]
                                ])
                            })))
                        },
                        disabled: !oe
                    }, c("appdirectory.setting.mainbtn.save")))
                }, r.a.createElement("div", {
                    className: "apps_cover"
                }, r.a.createElement("section", {
                    className: "apps_summary"
                }, r.a.createElement("span", {
                    className: i()("thumb_cover", {
                        dimmed: null == X ? void 0 : X.isSuspension
                    })
                }, r.a.createElement("img", {
                    src: null == X ? void 0 : X.profileImageUrl,
                    alt: null == X ? void 0 : X.name,
                    className: "thumb"
                })), r.a.createElement("h3", {
                    className: "title"
                }, null == X ? void 0 : X.name), r.a.createElement("span", {
                    className: "category"
                }, null == X ? void 0 : X.categories.join(", ")), r.a.createElement("strong", {
                    className: "version"
                }, c("appdirectory.detail.requesttoadd11"), " ", null == X ? void 0 : X.version), r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "apps_btn_warning",
                    onClick: function() {
                        return M(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.c.getAppPaymentType(U, C).then((function(e) {
                                            return "PAID" === e
                                        }));
                                    case 2:
                                        return t = e.sent, e.next = 5, Object(b.c)((function(e, a) {
                                            return {
                                                type: "alert",
                                                title: c("appdirectory.setting.lyrtit.appdelete", {
                                                    name: null == X ? void 0 : X.name
                                                }),
                                                description: r.a.createElement(r.a.Fragment, null, r.a.createElement(l.q.Paragraph, null, c("appdirectory.setting.delete.desc.01")), t && r.a.createElement(l.q.Paragraph, null, c("appdirectory.setting.delete.desc.02"))),
                                                onDelete: e,
                                                onCancel: a
                                            }
                                        }));
                                    case 5:
                                        M(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                                            var t, a;
                                            return regeneratorRuntime.wrap((function(e) {
                                                for (;;) switch (e.prev = e.next) {
                                                    case 0:
                                                        return e.prev = 0, g.a.show(), e.next = 4, m.c.uninstallApp(U, C);
                                                    case 4:
                                                        Object(b.c)({
                                                            type: "confirm",
                                                            title: c("appdirectory.setting.delealert.description"),
                                                            onConfirm: function() {
                                                                var e;
                                                                b.c.close();
                                                                var t = null === (e = S.location.state) || void 0 === e ? void 0 : e.appMainPagePath;
                                                                S.push(t || "/appdirectory/main")
                                                            }
                                                        }), e.next = 18;
                                                        break;
                                                    case 7:
                                                        if (e.prev = 7, e.t0 = e.catch(0), !(a = null === (t = null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.response) || void 0 === t ? void 0 : t.data.code)) {
                                                            e.next = 18;
                                                            break
                                                        }
                                                        e.t1 = a, e.next = "APP_IS_MODIFYING_CONFIG" === e.t1 ? 14 : 16;
                                                        break;
                                                    case 14:
                                                        return Object(b.a)({
                                                            title: c("appdirectory.erroralert.processing")
                                                        }), e.abrupt("break", 18);
                                                    case 16:
                                                        return Object(b.a)({
                                                            title: c("default.error.msg")
                                                        }), e.abrupt("break", 18);
                                                    case 18:
                                                        return e.prev = 18, g.a.hide(), e.finish(18);
                                                    case 21:
                                                    case "end":
                                                        return e.stop()
                                                }
                                            }), e, null, [
                                                [0, 7, 18, 21]
                                            ])
                                        })));
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, c("appdirectory.setting.mainbtn.delete_to_domain"))), r.a.createElement(j.a, null)), r.a.createElement("section", {
                    className: "apps_settings"
                }, (null == X ? void 0 : X.isUsing3rdPartyConfig) && r.a.createElement("div", {
                    className: "intro"
                }, r.a.createElement("strong", {
                    className: "intro_title"
                }, c("appdirectory.setting.subtitle.appbasicsetting", {
                    name: null == X ? void 0 : X.name
                })), r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: null == X ? void 0 : X.configDescription
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn btn_link",
                    onClick: function() {
                        if (null == X ? void 0 : X.isUsing3rdPartyConfig) {
                            var e = Object(k.a)(U, C, "setting");
                            y.a ? window.location.replace(e) : window.open(e)
                        }
                    }
                }, c("appdirectory.setting.layerentrance.redirect"))), r.a.createElement("h4", {
                    className: "sub_title"
                }, c("appdirectory.setting.lbl.appstatus")), r.a.createElement("div", {
                    className: "lw_table tb_rows_drop tb_apps_history"
                }, z && V && r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, c("appdirectory.setting.lbl.appplan")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "service_box"
                }, r.a.createElement("strong", {
                    className: "service_name"
                }, null === (e = V.usingProduct) || void 0 === e ? void 0 : e.productName), "LICENSE" === V.appProducts.chargeUnitType && r.a.createElement("p", {
                    className: "text"
                }, r.a.createElement(p.a, {
                    i18nKey: "appdirectory.setting.appplan.countstatus",
                    components: [r.a.createElement("em", {
                        key: "0",
                        className: "highlight"
                    })],
                    values: {
                        n: V.usage.licenseCount
                    }
                })), r.a.createElement(l.d, {
                    label: c("appdirectory.setting.appplan.btn.change"),
                    size: "medium",
                    onClick: function() {
                        ! function() {
                            var e = "/appdirectory/change-product/".concat(U, "/").concat(C);
                            if (y.a) window.location.replace(e);
                            else {
                                var t = window.open(e);
                                if (!t) return;
                                t.focus(), W((function(e) {
                                    var a = e.data,
                                        n = a.from,
                                        r = a.nextPath;
                                    "WORKS_APP_SETTING_POPUP" === n && (r && S.push(r), t.close())
                                }))
                            }
                        }()
                    }
                })))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, c("appdirectory.setting.lbl.dateadded")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("p", {
                    className: "text"
                }, X && o.DateTime.fromISO(null !== (t = X.installedDate.split("[")[0]) && void 0 !== t ? t : "").toFormat("yyyy. MM. dd")))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, c("appdirectory.setting.lbl.selectmmbr")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("p", {
                    className: "text"
                }, Q.isForAllUsers ? c("appdirectory.setting.description.allmmbr") : r.a.createElement(r.a.Fragment, null, c("appdirectory.setting.opn.somemmbr"), r.a.createElement(p.a, {
                    i18nKey: "appdirectory.setting.mmbr.countstatus",
                    components: [r.a.createElement("em", {
                        key: "0",
                        className: "highlight"
                    })],
                    values: {
                        n: Q.users.length
                    }
                }))), X && r.a.createElement(I.a, {
                    appUserListInfo: Q,
                    onChangeAppUserListInfo: function(e) {
                        Z(e), ae(!0)
                    },
                    isPreInstallApp: X.isPreInstallApp,
                    isUnupdatable: H === m.a.UNUPDATABLE,
                    isGroupApp: "GROUP" === X.joinTypes,
                    isSuspendedApp: X.isSuspension,
                    disableAllUsers: "LICENSE_USER" === J
                })))), r.a.createElement(w, {
                    title: c("appdirectory.setting.lbl.authority")
                })), r.a.createElement("section", {
                    className: "apps_detail_footer"
                }, r.a.createElement("strong", {
                    className: "version"
                }, c("appdirectory.detail.requesttoadd11"), " ", null == X ? void 0 : X.version))))) : null
            }
        }
    }
]);
//# sourceMappingURL=1242.deee270cce4459287573.js.map