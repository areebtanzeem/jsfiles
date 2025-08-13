(window.webpackJsonp = window.webpackJsonp || []).push([
    [1283], {
        2177: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                c = a(21),
                l = a.n(c),
                i = a(139),
                s = a(1692),
                o = a(15),
                p = a(1704);
            t.a = function(e) {
                var t = e.productsData,
                    a = e.selectedId,
                    n = e.onChange,
                    c = Object(i.a)().t,
                    u = Object(o.e)().data.region;
                return r.a.createElement(r.a.Fragment, null, t.ecoAppProducts.map((function(e) {
                    return r.a.createElement("div", {
                        className: l()("apps_plan_box", {
                            selected: e.productId === a
                        }),
                        onClick: (i = e.productId, function() {
                            n(i)
                        })
                    }, r.a.createElement("div", {
                        className: "apps_plan_option"
                    }, r.a.createElement("strong", {
                        className: "apps_plan_text"
                    }, e.productName)), r.a.createElement("div", {
                        className: "apps_price_option"
                    }, r.a.createElement("strong", {
                        className: "apps_price_text"
                    }, e.priceUse ? r.a.createElement(s.a, {
                        i18nKey: "jp" === u ? "appdirectory.appview.add.plan.unit.jp" : "appdirectory.appview.add.plan.unit.kr",
                        values: {
                            price: Object(p.a)(e.price)
                        },
                        components: [r.a.createElement("span", {
                            key: "0"
                        })]
                    }) : c("app_info_free")), e.priceUse && r.a.createElement("span", {
                        className: "apps_price_sub_text"
                    }, "LICENSE" === t.chargeUnitType && c("appdirectory.appview.add.plan.productid.perlicense"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_apps_plan_select"
                    }, r.a.createElement("span", {
                        className: "blind"
                    }, c("common.select"))));
                    var i
                })))
            }
        },
        2666: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                c = a(214),
                l = a(21),
                i = a.n(l),
                s = a(139),
                o = a(1692),
                p = a(31),
                u = a(1946),
                d = a(1724),
                m = a(1962),
                f = a(28),
                v = a(44),
                b = a(25),
                E = a(175),
                y = a(216),
                h = a(147),
                g = a(2293),
                _ = a(2177),
                N = a(2294),
                j = a(2094),
                w = a(1769),
                I = a(1773),
                A = a(84);

            function O(e) {
                return function(e) {
                    if (Array.isArray(e)) return S(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || C(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, i = [],
                            s = !0,
                            o = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = c.call(a)).done) && (i.push(n.value), i.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || C(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                if (e) {
                    if ("string" == typeof e) return S(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? S(e, t) : void 0
                }
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var U = function(e) {
                var t = e.app,
                    a = e.isPaidApp,
                    l = e.onChangeAllChecked,
                    i = e.initValue,
                    p = Object(s.a)().t,
                    u = k(Object(n.useState)((function() {
                        return new Array(4).fill(i)
                    })), 2),
                    d = u[0],
                    m = u[1],
                    f = Object(n.useMemo)((function() {
                        return d.every((function(e) {
                            return e
                        }))
                    }), [d]),
                    v = function(e, t) {
                        var a = O(d);
                        a[e] = t, m(a)
                    };
                Object(n.useEffect)((function() {
                    a || v(3, !0)
                }), [a]), Object(n.useEffect)((function() {
                    l(f)
                }), [f]);
                var b = function(e) {
                    return function(t) {
                        var a = t.currentTarget;
                        v(e, a.checked)
                    }
                };
                return r.a.createElement("div", {
                    className: "apps_installation_terms_box"
                }, r.a.createElement("div", {
                    className: "apps_installation_all_terms"
                }, r.a.createElement(c.e, {
                    label: r.a.createElement("strong", {
                        className: "highlight"
                    }, p("appdirectory.appview.add.agree.all")),
                    checked: f,
                    onChange: function(e) {
                        var t = e.currentTarget,
                            a = d.map((function() {
                                return t.checked
                            }));
                        m(a)
                    }
                })), r.a.createElement("ul", {
                    className: "apps_installation_terms_list"
                }, r.a.createElement("li", {
                    className: "apps_installation_terms_item"
                }, r.a.createElement(c.e, {
                    label: r.a.createElement(r.a.Fragment, null, r.a.createElement(o.a, {
                        i18nKey: "appdirectory.appview.add.agree.01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "highlight"
                        }), r.a.createElement(A.a, {
                            key: "1",
                            className: "link",
                            href: t.termsUrl
                        }), r.a.createElement(A.a, {
                            key: "2",
                            className: "link",
                            href: t.privacyPolicyUrl
                        })],
                        values: {
                            name: t.solutionPartnerName
                        }
                    })),
                    checked: d[0],
                    onChange: b(0)
                })), r.a.createElement("li", {
                    className: "apps_installation_terms_item"
                }, r.a.createElement(c.e, {
                    label: r.a.createElement(r.a.Fragment, null, r.a.createElement(o.a, {
                        i18nKey: "appdirectory.appview.add.agree.02",
                        values: {
                            name: t.name
                        },
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "highlight"
                        })]
                    })),
                    checked: d[1],
                    onChange: b(1)
                })), r.a.createElement("li", {
                    className: "apps_installation_terms_item"
                }, r.a.createElement(c.e, {
                    label: p("appdirectory.appview.add.agree.03"),
                    checked: d[2],
                    onChange: b(2)
                })), a && r.a.createElement("li", {
                    className: "apps_installation_terms_item"
                }, r.a.createElement(c.e, {
                    label: p("appdirectory.appview.add.agree.04"),
                    checked: d[3],
                    onChange: b(3)
                }))))
            };

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, i = [],
                            s = !0,
                            o = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = c.call(a)).done) && (i.push(n.value), i.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return P(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? P(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function P(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var L = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, c) {
                    function l(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e, t = Object(s.a)().t,
                    a = Object(p.h)(),
                    l = x(Object(n.useState)(0), 2),
                    A = l[0],
                    O = l[1],
                    k = x(Object(n.useState)(0), 2),
                    C = k[0],
                    S = k[1],
                    P = Object(n.useRef)(!1),
                    R = Object(w.a)(),
                    T = R.appId,
                    M = R.version,
                    K = Object(y.c)((function() {
                        return d.c.getAppPermissions(T, M)
                    }), [T, M]),
                    D = Object(u.a)("".concat(T, "/").concat(M), (function() {
                        return d.c.getApp(T, M).then((function(e) {
                            return e.data
                        }))
                    })),
                    B = D.data,
                    G = D.error,
                    z = Object(y.c)((function() {
                        return d.c.getLicenseAppBillingType(T)
                    }), []),
                    J = Object(y.c)((function() {
                        return d.c.getAppPaymentType(T, M)
                    }), []),
                    V = Object(y.c)((function() {
                        if (z && J) return "PAID" === J && ["LICENSE_ITEM", "LICENSE_USER"].includes(z) ? m.a.getAppProducts(T).catch() : void 0
                    }), [z, J]),
                    $ = x(Object(n.useState)({
                        productId: void 0,
                        licenseCount: void 0
                    }), 2),
                    Y = $[0],
                    q = $[1];
                Object(n.useEffect)((function() {
                    G && a.push("/appdirectory/main")
                }), [G]), Object(n.useEffect)((function() {
                    var e;
                    if ("FREE" === J || "FREE" === z) return S(1), void O(1);
                    V && (null === (e = V.ecoAppProducts) || void 0 === e ? void 0 : e.length) > 0 && S(0)
                }), [J, z, V]), Object(n.useEffect)((function() {
                    var e = new URL(window.location.toString()).searchParams,
                        t = e.get("productId"),
                        a = e.get("licenseCount");
                    t && a && (O(2), q({
                        productId: parseInt(t, 10),
                        licenseCount: parseInt(a, 10)
                    }), P.current = !0)
                }), []);
                var H = "".concat(T, "/").concat(M, "/installStatus"),
                    Q = Object(u.a)(H, (function() {
                        return d.c.getAppInstallationInfo(T, M)
                    })),
                    W = Q.data,
                    X = Q.error;
                Object(n.useEffect)((function() {
                    (X || W && W !== d.a.INSTALLABLE) && a.push("/appdirectory/detail/".concat(T, "/").concat(M))
                }), [X, W, T, M]);
                var Z = x(Object(n.useState)({
                        isForAllUsers: void 0,
                        users: [],
                        addUsers: [],
                        removeUsers: []
                    }), 2),
                    ee = Z[0],
                    te = Z[1],
                    ae = x(Object(n.useState)(!1), 2),
                    ne = ae[0],
                    re = ae[1],
                    ce = Object(n.useMemo)((function() {
                        return !ne || !ee.isForAllUsers && ee.users.length < 1
                    }), [ee, ne]);
                return W !== d.a.INSTALLABLE ? null : r.a.createElement("div", {
                    className: i()("popup", "popup_apps_installation", b.a)
                }, r.a.createElement("header", {
                    className: "apps_popup_header"
                }, r.a.createElement("h3", {
                    className: "apps_popup_header_title"
                }, t("appdirectory.appview.add.header"), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        f.a ? a.replace("/appdirectory/detail/".concat(T, "/").concat(M)) : Object(I.f)()
                    }
                }, t("common.close")))), r.a.createElement("div", {
                    className: "apps_popup_task_area"
                }, r.a.createElement("div", {
                    className: "apps_popup_task_area_inner"
                }, A > C && r.a.createElement("div", {
                    className: "apps_popup_task task_previous"
                }, r.a.createElement(c.d, {
                    size: "large",
                    label: t("common.back"),
                    onClick: function() {
                        return O((function(e) {
                            return e - 1
                        }))
                    }
                })), A < 2 && r.a.createElement("div", {
                    className: "apps_popup_task"
                }, r.a.createElement(c.d, {
                    type: "contained",
                    size: "large",
                    label: t("common.next"),
                    onClick: function() {
                        if (1 === A && (null == B ? void 0 : B.isUsing3rdPartyConfig) && (null == V ? void 0 : V.ecoAppProducts.length) && !P.current) {
                            var e = {
                                    productId: String(Y.productId),
                                    licenseCount: String(Y.licenseCount)
                                },
                                t = Object(j.a)(T, M, "add", e);
                            window.location.replace(t)
                        } else O((function(e) {
                            return e + 1
                        }))
                    },
                    disabled: 0 === A && (!Y.productId || "FREE" !== z && !Y.licenseCount) || 1 === A && !ne || 2 === A && ee.isForAllUsers
                })), 2 === A && r.a.createElement("div", {
                    className: "apps_popup_task"
                }, r.a.createElement(c.d, {
                    type: "contained",
                    size: "large",
                    label: t("common.save"),
                    onClick: function() {
                        return L(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n, c, l, i, s, p, u, m;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("LICENSE_USER" !== z) {
                                            e.next = 5;
                                            break
                                        }
                                        if (!((i = null == Y ? void 0 : Y.licenseCount) && i < ee.addUsers.length)) {
                                            e.next = 5;
                                            break
                                        }
                                        return Object(v.a)({
                                            title: t("userselection.alert.max.people", {
                                                max: i
                                            })
                                        }), e.abrupt("return");
                                    case 5:
                                        return e.next = 7, Object(v.c)((function(e, a) {
                                            return {
                                                title: t("appdirectory.appview.addalert.title"),
                                                description: t("appdirectory.appview.addalert.description"),
                                                onCancel: a,
                                                onConfirm: e
                                            }
                                        }));
                                    case 7:
                                        E.a.show(), e.prev = 8, s = ee.isForAllUsers, p = ee.addUsers, e.t0 = z, e.next = "FREE" === e.t0 ? 13 : "LICENSE_ITEM" === e.t0 || "LICENSE_USER" === e.t0 ? 16 : 19;
                                        break;
                                    case 13:
                                        return e.next = 15, d.c.installApp(T, M, {
                                            isForAllUsers: s,
                                            addUsers: s ? [] : p.map(F)
                                        });
                                    case 15:
                                        return e.abrupt("break", 20);
                                    case 16:
                                        return e.next = 18, d.c.installLicenseApp(T, M, {
                                            appBillingType: z,
                                            appLicense: {
                                                productId: null !== (n = Y.productId) && void 0 !== n ? n : 0,
                                                licenseCount: null !== (c = Y.licenseCount) && void 0 !== c ? c : 0
                                            },
                                            isForAllUsers: null != s && s,
                                            addUsers: p.map(F)
                                        });
                                    case 18:
                                        return e.abrupt("break", 20);
                                    case 19:
                                        return e.abrupt("return");
                                    case 20:
                                        return u = "/appdirectory/setting/".concat(T, "/").concat(M, "?afterAdd=true"), f.a ? a.replace(u) : Object(I.f)(u), e.next = 24, Object(h.a)(1e3);
                                    case 24:
                                        return e.next = 26, Object(v.c)((function(e) {
                                            return {
                                                title: t("appdirectory.appview.added"),
                                                confirmLabel: t("appdirectory.setting.alert.confirm"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 26:
                                        window.location.href = "".concat(window.location.origin, "/assets/self-close.html"), e.next = 40;
                                        break;
                                    case 29:
                                        if (e.prev = 29, e.t1 = e.catch(8), !(m = null === (l = null === e.t1 || void 0 === e.t1 ? void 0 : e.t1.response) || void 0 === l ? void 0 : l.data.code)) {
                                            e.next = 40;
                                            break
                                        }
                                        e.t2 = m, e.next = "APP_CONFIG_MODIFYING" === e.t2 ? 36 : 38;
                                        break;
                                    case 36:
                                        return Object(v.a)({
                                            title: r.a.createElement(o.a, {
                                                i18nKey: "appdirectory.erroralert.processing"
                                            })
                                        }), e.abrupt("break", 40);
                                    case 38:
                                        return Object(v.a)({
                                            title: t("default.error.msg")
                                        }), e.abrupt("break", 40);
                                    case 40:
                                        return e.prev = 40, E.a.hide(), e.finish(40);
                                    case 43:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [8, 29, 40, 43]
                            ])
                        })))
                    },
                    disabled: ce
                })))), r.a.createElement("section", {
                    className: "intro"
                }, r.a.createElement("div", {
                    className: "intro_inner"
                }, r.a.createElement("h3", {
                    className: "title"
                }, r.a.createElement(o.a, {
                    i18nKey: "appdirectory.appview.add.title",
                    values: {
                        name: null !== (e = null == B ? void 0 : B.name) && void 0 !== e ? e : ""
                    }
                })), r.a.createElement("div", {
                    className: "thumb_area"
                }, r.a.createElement("span", {
                    className: "thumb_cover"
                }, r.a.createElement("img", {
                    src: null == B ? void 0 : B.profileImageUrl,
                    alt: null == B ? void 0 : B.solutionPartnerName,
                    className: "thumb"
                })), r.a.createElement("span", {
                    className: "ico_double_arrow"
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("span", {
                    className: "thumb_cover"
                }, r.a.createElement("img", {
                    src: "https://static.worksmobile.net/static/wm/admin/img_logo_works.png",
                    alt: t("common.servicename"),
                    className: "thumb"
                }))))), r.a.createElement("section", {
                    className: "apps_installation",
                    style: {
                        display: 0 !== A ? "none" : void 0
                    }
                }, r.a.createElement("h4", {
                    className: "apps_installation_title"
                }, t("appdirectory.appview.add.plan.tit")), r.a.createElement("p", {
                    className: "apps_installation_description"
                }, r.a.createElement("strong", {
                    className: "highlight"
                }, t("appdirectory.appview.add.plan.desc", {
                    name: null == B ? void 0 : B.name
                }))), V && r.a.createElement(_.a, {
                    productsData: V,
                    selectedId: null == Y ? void 0 : Y.productId,
                    onChange: function(e) {
                        q((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                productId: e
                            })
                        }))
                    }
                }), "FREE" !== z && r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "apps_installation_title"
                }, t("appdirectory.appview.add.licensecount.tit")), r.a.createElement("div", {
                    className: "apps_plan_range"
                }, r.a.createElement(c.j, {
                    type: "number",
                    value: Y.licenseCount ? String(Y.licenseCount) : "",
                    placeholder: "0",
                    onChange: function(e) {
                        var t = e.target.value;
                        t.length > 10 && (t = t.slice(0, 10));
                        var a = parseInt(t, 10);
                        q((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                licenseCount: a
                            })
                        }))
                    },
                    min: 0
                }, r.a.createElement("span", {
                    className: "text"
                }, t("appdirectory.appview.add.licensecount.unit")))))), r.a.createElement("section", {
                    className: "apps_installation",
                    style: {
                        display: 1 !== A ? "none" : void 0
                    }
                }, r.a.createElement("h4", {
                    className: "apps_installation_title"
                }, t("appdirectory.appview.add.scope.tit")), r.a.createElement("p", {
                    className: "apps_installation_description"
                }, r.a.createElement(o.a, {
                    i18nKey: "appdirectory.appview.add.scope.desc",
                    components: [r.a.createElement("strong", {
                        key: "0",
                        className: "highlight"
                    })],
                    values: {
                        name: null == B ? void 0 : B.name
                    }
                })), K && r.a.createElement(g.a, {
                    permissions: K
                }), B && r.a.createElement(U, {
                    app: B,
                    isPaidApp: "PAID" === J,
                    onChangeAllChecked: function(e) {
                        return re(e)
                    },
                    initValue: 2 === A
                })), r.a.createElement("section", {
                    className: "apps_installation",
                    style: {
                        display: 2 !== A ? "none" : void 0
                    }
                }, r.a.createElement("h4", {
                    className: "apps_installation_title"
                }, t("appdirectory.appview.lbl.add_mmbr")), B && r.a.createElement(N.a, {
                    appUserListInfo: ee,
                    onChangeAppUserListInfo: te,
                    initSelectedUser: !0,
                    isPreInstallApp: B.isPreInstallApp,
                    isGroupApp: "GROUP" === B.joinTypes,
                    disableAllUsers: "LICENSE_USER" === z
                })))
            };

            function F(e) {
                return {
                    userIdNo: e.userIdNo,
                    name: e.name,
                    position: e.position,
                    department: e.department
                }
            }
        }
    }
]);
//# sourceMappingURL=1283.973c52764e41b85b33cf.js.map