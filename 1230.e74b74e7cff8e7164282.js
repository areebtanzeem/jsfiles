(window.webpackJsonp = window.webpackJsonp || []).push([
    [1230], {
        1769: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return r
            }));
            var n = a(31);

            function r() {
                var e = Object(n.k)().params;
                return {
                    appId: e.appId,
                    version: e.version
                }
            }
        },
        1773: function(e, t, a) {
            "use strict";
            a.d(t, "c", (function() {
                return i
            })), a.d(t, "b", (function() {
                return s
            })), a.d(t, "d", (function() {
                return p
            })), a.d(t, "a", (function() {
                return u
            })), a.d(t, "f", (function() {
                return l
            })), a.d(t, "g", (function() {
                return m
            })), a.d(t, "e", (function() {
                return d
            }));
            var n = a(10),
                r = a(1724),
                c = a(28),
                o = a(6),
                i = function(e, t) {
                    var a = "",
                        n = t === c.h.ko_KR ? "kr" : t === c.h.ja_JP ? "jp" : t === c.h.en_US ? "en" : t === c.h.zh_CN ? "cn" : t === c.h.zh_TW ? "tw" : "",
                        i = "kr" === o.a.REGION ? "nw" : "lw";
                    switch (e) {
                        case r.b.BOT:
                            a = "bot";
                            break;
                        case r.b.MSG_ADD_ON:
                            a = "addon";
                            break;
                        case r.b.EXTERNAL_INTEGRATION:
                            return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_login_".concat(i, "_").concat(n, "_240219.png")
                    }
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_".concat(a, "_").concat(n, ".png")
                },
                s = function(e, t) {
                    if (e !== r.b.EXTERNAL_INTEGRATION) return i(e, t);
                    var a = t === c.h.ko_KR ? "kr" : t === c.h.ja_JP ? "jp" : t === c.h.en_US ? "en" : t === c.h.zh_CN ? "cn" : t === c.h.zh_TW ? "tw" : "";
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_external_".concat(a, ".png")
                };

            function p(e) {
                switch (e) {
                    case "FR":
                        return n.a.t("appdirectory.detail.subtitle.free");
                    case "LT":
                        return n.a.t("appdirectory.detail.subtitle.lite");
                    case "BS":
                        return n.a.t("appdirectory.detail.subtitle.basic");
                    case "PRM":
                        return n.a.t("appdirectory.detail.subtitle.premium");
                    case "LT_T":
                        return n.a.t("appdirectory.detail.subtitle.litetrial");
                    case "BS_T":
                        return n.a.t("appdirectory.detail.subtitle.basictrial");
                    case "PRM_T":
                        return n.a.t("appdirectory.detail.subtitle.premiumtrial");
                    case "STD":
                        return n.a.t("appdirectory.detail.subtitle.standard");
                    case "STD_T":
                        return n.a.t("appdirectory.detail.subtitle.standardtrial");
                    case "ADV":
                        return n.a.t("appdirectory.detail.subtitle.advanced");
                    case "ADV_T":
                        return n.a.t("appdirectory.detail.subtitle.advancedtrial");
                    default:
                        return ""
                }
            }
            var u = ["FR", "LT", "BS", "PRM"],
                l = function(e) {
                    var t, a = {
                        from: "WORKS_APP_SETTING_POPUP",
                        nextPath: e
                    };
                    null === (t = window.opener) || void 0 === t || t.postMessage(a, "*")
                },
                m = ["contact", "login", "message", "calendar", "form", "task", "home", "mail", "drive", "mywork", "approval"],
                d = function(e) {
                    switch (e) {
                        case "message":
                            return n.a.t("common.service.message");
                        case "calendar":
                            return n.a.t("common.service.calendar");
                        case "home":
                            return n.a.t("common.service.home");
                        case "mail":
                            return n.a.t("common.service.mail");
                        case "drive":
                            return n.a.t("common.service.drive");
                        case "login":
                            return n.a.t("lnb.audit.login");
                        case "task":
                            return n.a.t("common.service.task");
                        case "contact":
                            return n.a.t("common.service.contact");
                        case "form":
                            return n.a.t("common.service.form");
                        case "approval":
                            return n.a.t("common.service.approval");
                        case "mywork":
                            return n.a.t("common.service.mywork");
                        default:
                            return ""
                    }
                }
        },
        1962: function(e, t, a) {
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

            function c(e, t) {
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, o(n.key), n)
                }
            }

            function o(e) {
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

            function i(e, t) {
                return (i = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function s(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var a, n = u(e);
                    if (t) {
                        var r = u(this).constructor;
                        a = Reflect.construct(n, arguments, r)
                    } else a = n.apply(this, arguments);
                    return p(this, a)
                }
            }

            function p(e, t) {
                if (t && ("object" == n(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function u(e) {
                return (u = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var l = function(e) {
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
                    }), t && i(e, t)
                }(p, e);
                var t, a, n, o = s(p);

                function p() {
                    return r(this, p), o.apply(this, arguments)
                }
                return t = p, (a = [{
                    key: "getAppProducts",
                    value: function(e) {
                        return this.get("/p/pay/v2/eco-app-details/".concat(e)).then((function(e) {
                            return e.data
                        }))
                    }
                }, {
                    key: "getUsingApps",
                    value: function(e) {
                        return this.get("/p/pay/v2/eco-apps/".concat(e)).then((function(e) {
                            return e.data
                        }))
                    }
                }, {
                    key: "getUsingAppList",
                    value: function(e) {
                        return this.get("/p/pay/v2/eco-apps", {
                            params: e ? {
                                withdrawalType: e
                            } : {}
                        })
                    }
                }, {
                    key: "suspendEcoApps",
                    value: function() {
                        return this.post("/p/pay/v2/eco-apps/suspension")
                    }
                }]) && c(t.prototype, a), n && c(t, n), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), p
            }(a(42).a);
            l.servicePath = "/pay";
            var m = new l;
            t.a = m
        },
        2177: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                c = a(21),
                o = a.n(c),
                i = a(139),
                s = a(1692),
                p = a(15),
                u = a(1704);
            t.a = function(e) {
                var t = e.productsData,
                    a = e.selectedId,
                    n = e.onChange,
                    c = Object(i.a)().t,
                    l = Object(p.e)().data.region;
                return r.a.createElement(r.a.Fragment, null, t.ecoAppProducts.map((function(e) {
                    return r.a.createElement("div", {
                        className: o()("apps_plan_box", {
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
                        i18nKey: "jp" === l ? "appdirectory.appview.add.plan.unit.jp" : "appdirectory.appview.add.plan.unit.kr",
                        values: {
                            price: Object(u.a)(e.price)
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
        2561: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                c = a(214),
                o = a(21),
                i = a.n(o),
                s = a(139),
                p = a(1692),
                u = a(31),
                l = a(1946),
                m = a(1724),
                d = a(1962),
                f = a(28),
                v = a(44),
                b = a(25),
                y = a(216),
                _ = a(2177),
                h = a(1769),
                g = a(1773);

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, o, i = [],
                            s = !0,
                            p = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = c.call(a)).done) && (i.push(n.value), i.length !== t); s = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (o = a.return(), Object(o) !== o)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var N = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, c) {
                    function o(e) {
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
                        }))).then(o, i)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(s.a)().t,
                    t = Object(u.h)(),
                    a = Object(h.a)(),
                    o = a.appId,
                    w = a.version,
                    O = Object(l.a)("".concat(o, "/").concat(w), (function() {
                        return m.c.getApp(o, w).then((function(e) {
                            return e.data
                        }))
                    })),
                    k = O.data,
                    j = O.error,
                    T = Object(y.c)((function() {
                        return d.a.getAppProducts(o)
                    }), []),
                    I = E(Object(n.useState)({
                        productId: void 0,
                        licenseCount: 0
                    }), 2),
                    S = I[0],
                    P = I[1];
                Object(n.useEffect)((function() {
                    d.a.getUsingApps(o).then((function(e) {
                        var t = e.productId,
                            a = e.licenseCount;
                        P({
                            productId: t,
                            licenseCount: a
                        })
                    }))
                }), []), Object(n.useEffect)((function() {
                    j && t.push("/appdirectory/main")
                }), [j]);
                var A = function() {
                    f.a ? t.replace("/appdirectory/detail/".concat(o, "/").concat(w)) : Object(g.f)()
                };
                return r.a.createElement("div", {
                    className: i()("popup", "popup_apps_installation", b.a)
                }, r.a.createElement("header", {
                    className: "apps_popup_header"
                }, r.a.createElement("h3", {
                    className: "apps_popup_header_title"
                }, "App 라이선스 수정하기", r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: A
                }, e("common.close")))), r.a.createElement("div", {
                    className: "apps_popup_task_area"
                }, r.a.createElement("div", {
                    className: "apps_popup_task_area_inner"
                }, r.a.createElement("div", {
                    className: "apps_popup_task task_previous"
                }, r.a.createElement(c.d, {
                    size: "large",
                    label: e("common.cancel"),
                    onClick: A
                })), r.a.createElement("div", {
                    className: "apps_popup_task"
                }, r.a.createElement(c.d, {
                    type: "contained",
                    size: "large",
                    label: e("common.save"),
                    onClick: function() {
                        return N(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                            var n, c, i, s, u;
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.prev = 0, a.next = 3, m.c.setLicenseApp(o, w, {
                                            productId: null !== (n = S.productId) && void 0 !== n ? n : 0,
                                            licenseCount: null !== (c = S.licenseCount) && void 0 !== c ? c : 0
                                        });
                                    case 3:
                                        s = "/appdirectory/setting/".concat(o, "/").concat(w, "?saved=").concat((new Date).getTime()), f.a ? t.replace(s) : Object(g.f)(s), a.next = 20;
                                        break;
                                    case 7:
                                        if (a.prev = 7, a.t0 = a.catch(0), !(u = null === (i = null === a.t0 || void 0 === a.t0 ? void 0 : a.t0.response) || void 0 === i ? void 0 : i.data.code)) {
                                            a.next = 20;
                                            break
                                        }
                                        a.t1 = u, a.next = "INSTALLED_USERS_CANNOT_EXCEED_LICENSE_COUNT" === a.t1 ? 14 : "APP_CONFIG_MODIFYING" === a.t1 ? 16 : 18;
                                        break;
                                    case 14:
                                        return Object(v.a)({
                                            title: e("appdirectory.appview.add.alert.count.02")
                                        }), a.abrupt("break", 20);
                                    case 16:
                                        return Object(v.a)({
                                            title: r.a.createElement(p.a, {
                                                i18nKey: "appdirectory.erroralert.processing"
                                            })
                                        }), a.abrupt("break", 20);
                                    case 18:
                                        return Object(v.a)({
                                            title: e("default.error.msg")
                                        }), a.abrupt("break", 20);
                                    case 20:
                                    case "end":
                                        return a.stop()
                                }
                            }), a, null, [
                                [0, 7]
                            ])
                        })))
                    }
                })))), r.a.createElement("section", {
                    className: "intro"
                }, r.a.createElement("div", {
                    className: "intro_inner"
                }, r.a.createElement("h3", {
                    className: "title"
                }, r.a.createElement(p.a, {
                    i18nKey: "appdirectory.setting.change.title",
                    components: [r.a.createElement("em", {
                        key: "0"
                    })]
                })), r.a.createElement("div", {
                    className: "thumb_area"
                }, r.a.createElement("span", {
                    className: "thumb_cover"
                }, r.a.createElement("img", {
                    src: null == k ? void 0 : k.profileImageUrl,
                    alt: null == k ? void 0 : k.solutionPartnerName,
                    className: "thumb"
                })), r.a.createElement("span", {
                    className: "ico_double_arrow"
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("span", {
                    className: "thumb_cover"
                }, r.a.createElement("img", {
                    src: "https://static.worksmobile.net/static/wm/admin/img_logo_works.png",
                    alt: e("common.servicename"),
                    className: "thumb"
                }))))), r.a.createElement("section", {
                    className: "apps_installation"
                }, r.a.createElement("h4", {
                    className: "apps_installation_title"
                }, e("appdirectory.setting.change.plan.tit")), r.a.createElement("p", {
                    className: "apps_installation_description"
                }, r.a.createElement(p.a, {
                    i18nKey: "appdirectory.appview.add.plan.desc",
                    components: [r.a.createElement("strong", {
                        key: "0",
                        className: "highlight"
                    })],
                    values: {
                        name: null == k ? void 0 : k.name
                    }
                })), T && r.a.createElement(_.a, {
                    productsData: T,
                    selectedId: null == S ? void 0 : S.productId,
                    onChange: function(e) {
                        P((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                productId: e
                            })
                        }))
                    }
                }), r.a.createElement("h4", {
                    className: "apps_installation_title"
                }, e("appdirectory.appview.add.licensecount.tit")), r.a.createElement("div", {
                    className: "apps_plan_range"
                }, r.a.createElement(c.j, {
                    type: "number",
                    value: String(S.licenseCount),
                    onChange: function(e) {
                        var t = e.target,
                            a = parseInt(t.value, 10);
                        P((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                licenseCount: a
                            })
                        }))
                    }
                }, r.a.createElement("span", {
                    className: "text"
                }, r.a.createElement(p.a, {
                    i18nKey: "appdirectory.appview.add.licensecount.unit"
                }))))))
            }
        }
    }
]);
//# sourceMappingURL=1230.e74b74e7cff8e7164282.js.map