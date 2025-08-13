(window.webpackJsonp = window.webpackJsonp || []).push([
    [1251], {
        1769: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return a
            }));
            var n = r(31);

            function a() {
                var e = Object(n.k)().params;
                return {
                    appId: e.appId,
                    version: e.version
                }
            }
        },
        1773: function(e, t, r) {
            "use strict";
            r.d(t, "c", (function() {
                return o
            })), r.d(t, "b", (function() {
                return u
            })), r.d(t, "d", (function() {
                return l
            })), r.d(t, "a", (function() {
                return s
            })), r.d(t, "f", (function() {
                return p
            })), r.d(t, "g", (function() {
                return d
            })), r.d(t, "e", (function() {
                return m
            }));
            var n = r(10),
                a = r(1724),
                c = r(28),
                i = r(6),
                o = function(e, t) {
                    var r = "",
                        n = t === c.h.ko_KR ? "kr" : t === c.h.ja_JP ? "jp" : t === c.h.en_US ? "en" : t === c.h.zh_CN ? "cn" : t === c.h.zh_TW ? "tw" : "",
                        o = "kr" === i.a.REGION ? "nw" : "lw";
                    switch (e) {
                        case a.b.BOT:
                            r = "bot";
                            break;
                        case a.b.MSG_ADD_ON:
                            r = "addon";
                            break;
                        case a.b.EXTERNAL_INTEGRATION:
                            return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_login_".concat(o, "_").concat(n, "_240219.png")
                    }
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_".concat(r, "_").concat(n, ".png")
                },
                u = function(e, t) {
                    if (e !== a.b.EXTERNAL_INTEGRATION) return o(e, t);
                    var r = t === c.h.ko_KR ? "kr" : t === c.h.ja_JP ? "jp" : t === c.h.en_US ? "en" : t === c.h.zh_CN ? "cn" : t === c.h.zh_TW ? "tw" : "";
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_external_".concat(r, ".png")
                };

            function l(e) {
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
            var s = ["FR", "LT", "BS", "PRM"],
                p = function(e) {
                    var t, r = {
                        from: "WORKS_APP_SETTING_POPUP",
                        nextPath: e
                    };
                    null === (t = window.opener) || void 0 === t || t.postMessage(r, "*")
                },
                d = ["contact", "login", "message", "calendar", "form", "task", "home", "mail", "drive", "mywork", "approval"],
                m = function(e) {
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
        2176: function(e, t, r) {
            "use strict";
            var n = r(0),
                a = r.n(n),
                c = r(139),
                i = r(1692),
                o = r(1724),
                u = r(84),
                l = r(216);

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, c, i, o = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = c.call(r)).done) && (o.push(n.value), o.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return o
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
            var d = {
                agree: !1
            };
            t.a = function(e) {
                var t = e.appId,
                    r = e.version,
                    p = e.onChangeValid,
                    m = Object(c.a)().t,
                    f = s(Object(l.d)(d), 2),
                    b = f[0],
                    v = f[1],
                    y = Object(l.c)((function() {
                        return o.c.getApp(t, r).then((function(e) {
                            return e.data
                        }))
                    }), [t, r], {
                        ready: !!r
                    }),
                    h = Object(l.c)((function() {
                        return o.c.getAppPermissions(t, r)
                    }), [r], {
                        ready: !!r
                    });
                Object(n.useEffect)((function() {
                    p(b.agree)
                }), [b]);
                return !!h && !!y ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                    className: "cont"
                }, m("appdirectory.appupdate.layer.desc.authority"), a.a.createElement("br", null), m("appdirectory.appupdate.layer.alert.uncompleted")), a.a.createElement("div", {
                    className: "apps_access_box"
                }, a.a.createElement("ul", {
                    className: "authority_list"
                }, null == h ? void 0 : h.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.scope
                    }, a.a.createElement("strong", null, e.scope), a.a.createElement("p", null, "- ", e.description))
                })))), a.a.createElement("p", {
                    className: "agree_box",
                    style: {
                        paddingLeft: "15px",
                        paddingRight: "14px"
                    }
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_agree2",
                    checked: b.agree,
                    onChange: function(e) {
                        v({
                            agree: e.target.checked
                        })
                    }
                }), a.a.createElement("label", {
                    htmlFor: "chk_agree2"
                }, a.a.createElement(i.a, {
                    i18nKey: "appdirectory.appview.add.policy",
                    components: {
                        0: (null == y ? void 0 : y.termsUrl) ? a.a.createElement(u.a, {
                            href: y.termsUrl
                        }) : a.a.createElement("span", null),
                        1: (null == y ? void 0 : y.privacyPolicyUrl) ? a.a.createElement(u.a, {
                            href: y.privacyPolicyUrl
                        }) : a.a.createElement("span", null)
                    }
                })))) : null
            }
        },
        2562: function(e, t, r) {
            "use strict";
            r.r(t);
            var n = r(0),
                a = r.n(n),
                c = r(21),
                i = r.n(c),
                o = r(139),
                u = r(31),
                l = r(1724),
                s = r(28),
                p = r(25),
                d = r(2176),
                m = r(1769),
                f = r(1773);

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, c, i, o = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = c.call(r)).done) && (o.push(n.value), o.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? v(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var y = function(e, t, r, n) {
                return new(r || (r = Promise))((function(a, c) {
                    function i(e) {
                        try {
                            u(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        try {
                            u(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function u(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(i, o)
                    }
                    u((n = n.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(o.a)().t,
                    t = Object(u.h)(),
                    r = Object(m.a)(),
                    c = r.appId,
                    v = r.version,
                    h = b(Object(n.useState)(!1), 2),
                    g = h[0],
                    _ = h[1];
                return a.a.createElement("div", {
                    className: i()("popup popup_apps_update", p.a)
                }, a.a.createElement("section", {
                    className: "apps_update"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, e("appdirectory.appupdate.label.appupdate")), a.a.createElement(d.a, {
                    appId: c,
                    version: v,
                    onChangeValid: function(e) {
                        return _(e)
                    }
                }), a.a.createElement("div", {
                    className: "btn_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, l.c.updateApp(c, v);
                                    case 2:
                                        r = "/appdirectory/setting/".concat(c, "/").concat(v), s.a ? t.replace(r) : Object(f.f)(r);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: !g
                }, e("common.save")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var r, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!s.a) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 3, l.c.getAppVersion(c);
                                    case 3:
                                        r = e.sent, n = r.installedServiceAppVersion, t.replace("/appdirectory/detail/".concat(c, "/").concat(n)), e.next = 9;
                                        break;
                                    case 8:
                                        Object(f.f)();
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, e("common.cancel")))))
            }
        }
    }
]);
//# sourceMappingURL=1251.d38ac3aad43b05974358.js.map