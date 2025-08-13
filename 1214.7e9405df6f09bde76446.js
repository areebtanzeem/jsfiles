(window.webpackJsonp = window.webpackJsonp || []).push([
    [1214], {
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
                return o
            })), a.d(t, "b", (function() {
                return l
            })), a.d(t, "d", (function() {
                return s
            })), a.d(t, "a", (function() {
                return p
            })), a.d(t, "f", (function() {
                return u
            })), a.d(t, "g", (function() {
                return m
            })), a.d(t, "e", (function() {
                return d
            }));
            var n = a(10),
                r = a(1724),
                i = a(28),
                c = a(6),
                o = function(e, t) {
                    var a = "",
                        n = t === i.h.ko_KR ? "kr" : t === i.h.ja_JP ? "jp" : t === i.h.en_US ? "en" : t === i.h.zh_CN ? "cn" : t === i.h.zh_TW ? "tw" : "",
                        o = "kr" === c.a.REGION ? "nw" : "lw";
                    switch (e) {
                        case r.b.BOT:
                            a = "bot";
                            break;
                        case r.b.MSG_ADD_ON:
                            a = "addon";
                            break;
                        case r.b.EXTERNAL_INTEGRATION:
                            return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_login_".concat(o, "_").concat(n, "_240219.png")
                    }
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_".concat(a, "_").concat(n, ".png")
                },
                l = function(e, t) {
                    if (e !== r.b.EXTERNAL_INTEGRATION) return o(e, t);
                    var a = t === i.h.ko_KR ? "kr" : t === i.h.ja_JP ? "jp" : t === i.h.en_US ? "en" : t === i.h.zh_CN ? "cn" : t === i.h.zh_TW ? "tw" : "";
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_external_".concat(a, ".png")
                };

            function s(e) {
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
            var p = ["FR", "LT", "BS", "PRM"],
                u = function(e) {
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
        2093: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(139),
                c = a(1692),
                o = a(1724),
                l = a(215),
                s = a(1694),
                p = a(25),
                u = a(1773);
            t.a = function(e) {
                var t = e.type,
                    a = e.onClose,
                    n = Object(i.a)().t;
                return r.a.createElement(s.a, null, r.a.createElement(l.a, {
                    className: "ly_common ly_app_description"
                }, t === o.b.BOT && r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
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
                }))), t === o.b.MSG_ADD_ON && r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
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
                }))), t === o.b.EXTERNAL_INTEGRATION && r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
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
        2094: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return r
            }));
            var n = a(6).a.PHASE,
                r = function(e, t, a, r) {
                    var i = "".concat({
                            alpha: "https://alpha-apps.worksmobile.com",
                            stage: "https://stage-apps.worksmobile.com",
                            real: "https://apps.worksmobile.com"
                        } [n]).concat("/apps/configuration/redirect"),
                        c = window.location.origin,
                        o = r ? "?".concat(new URLSearchParams(r).toString()) : "",
                        l = {
                            appId: e,
                            version: t,
                            nextUrl: "".concat(c, "/appdirectory/").concat(a, "/").concat(e, "/").concat(t).concat(o),
                            currentUrl: "".concat(c).concat(window.location.pathname)
                        };
                    return "".concat(i, "?").concat(new URLSearchParams(l).toString())
                }
        },
        2176: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(139),
                c = a(1692),
                o = a(1724),
                l = a(84),
                s = a(216);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var m = {
                agree: !1
            };
            t.a = function(e) {
                var t = e.appId,
                    a = e.version,
                    u = e.onChangeValid,
                    d = Object(i.a)().t,
                    f = p(Object(s.d)(m), 2),
                    b = f[0],
                    y = f[1],
                    v = Object(s.c)((function() {
                        return o.c.getApp(t, a).then((function(e) {
                            return e.data
                        }))
                    }), [t, a], {
                        ready: !!a
                    }),
                    h = Object(s.c)((function() {
                        return o.c.getAppPermissions(t, a)
                    }), [a], {
                        ready: !!a
                    });
                Object(n.useEffect)((function() {
                    u(b.agree)
                }), [b]);
                return !!h && !!v ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                    className: "cont"
                }, d("appdirectory.appupdate.layer.desc.authority"), r.a.createElement("br", null), d("appdirectory.appupdate.layer.alert.uncompleted")), r.a.createElement("div", {
                    className: "apps_access_box"
                }, r.a.createElement("ul", {
                    className: "authority_list"
                }, null == h ? void 0 : h.map((function(e) {
                    return r.a.createElement("li", {
                        key: e.scope
                    }, r.a.createElement("strong", null, e.scope), r.a.createElement("p", null, "- ", e.description))
                })))), r.a.createElement("p", {
                    className: "agree_box",
                    style: {
                        paddingLeft: "15px",
                        paddingRight: "14px"
                    }
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_agree2",
                    checked: b.agree,
                    onChange: function(e) {
                        y({
                            agree: e.target.checked
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "chk_agree2"
                }, r.a.createElement(c.a, {
                    i18nKey: "appdirectory.appview.add.policy",
                    components: {
                        0: (null == v ? void 0 : v.termsUrl) ? r.a.createElement(l.a, {
                            href: v.termsUrl
                        }) : r.a.createElement("span", null),
                        1: (null == v ? void 0 : v.privacyPolicyUrl) ? r.a.createElement(l.a, {
                            href: v.privacyPolicyUrl
                        }) : r.a.createElement("span", null)
                    }
                })))) : null
            }
        },
        2192: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(139),
                c = a(1724),
                o = a(15),
                l = a(84),
                s = a(216),
                p = a(2093),
                u = function(e) {
                    var t = e.type,
                        a = e.onClick,
                        n = Object(i.a)().t;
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
                        var n, r, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            t.a = function() {
                var e, t, a = Object(i.a)().t,
                    b = f(Object(n.useState)(), 2),
                    y = b[0],
                    v = b[1],
                    h = Object(d.a)(),
                    E = h.appId,
                    g = h.version,
                    _ = Object(o.e)().data.region,
                    N = Object(s.c)((function() {
                        return c.c.getApp(E, g).then((function(e) {
                            return e.data
                        }))
                    }), [E, g]),
                    A = Object(s.c)((function() {
                        return c.c.getAppPaymentType(E, g).then((function(e) {
                            return "PAID" === e
                        }))
                    }), [E, g]),
                    O = Object(n.useMemo)((function() {
                        return (null == N ? void 0 : N.plans.length) ? N.plans.includes("ALL") ? m.a.map(m.d) : N.plans.map(m.d) : [a("ad_no_plan")]
                    }), [N]),
                    k = Object(n.useMemo)((function() {
                        if (N) return m.g.filter((function(e) {
                            return N.serviceAuths.includes(e)
                        })).map((function(e) {
                            return Object(m.e)(e)
                        }))
                    }), [null == N ? void 0 : N.serviceAuths]);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "apps_information"
                }, r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("app_info_payment")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, "boolean" == typeof A && r.a.createElement("span", {
                    className: "text"
                }, a(A ? "app_info_paid" : "app_info_free")))), !!(null === (e = null == N ? void 0 : N.types) || void 0 === e ? void 0 : e.length) && N.types.length > 0 && r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title app_type"
                }, a("appdirectory.detail.subtitle.apptype")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, r.a.createElement("div", {
                    className: "app_type_cover"
                }, N.types.map((function(e, t) {
                    return r.a.createElement(u, {
                        key: t,
                        type: e,
                        onClick: v
                    })
                }))))), O && "jp" === _ && r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("appdirectory.detail.subtitle.plan")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, O.map((function(e) {
                    return r.a.createElement("span", {
                        className: "plan",
                        key: e
                    }, e)
                })))), k && "jp" !== _ && r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("appdirectory.detail.subtitle.service")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, k.map((function(e) {
                    return r.a.createElement("span", {
                        className: "service"
                    }, e)
                })))), r.a.createElement("div", {
                    className: "apps_information_item"
                }, r.a.createElement("h4", {
                    className: "apps_information_title"
                }, a("appdirectory.detail.subtitle.third_party")), r.a.createElement("div", {
                    className: "apps_information_box"
                }, r.a.createElement(l.a, {
                    href: null !== (t = null == N ? void 0 : N.solutionPartnerSiteUrl) && void 0 !== t ? t : "#",
                    className: "link"
                }, null == N ? void 0 : N.solutionPartnerName)))), y && r.a.createElement(p.a, {
                    type: y,
                    onClose: function() {
                        return v(void 0)
                    }
                }))
            }
        },
        2633: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                i = a(31),
                c = a(1724),
                o = a(108),
                l = function() {
                    return (l = Object.assign || function(e) {
                        for (var t, a = 1, n = arguments.length; a < n; a++)
                            for (var r in t = arguments[a]) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                        return e
                    }).apply(this, arguments)
                },
                s = {
                    duration: 2e3,
                    direction: "NEXT",
                    stopOnHover: !1
                },
                p = function() {
                    function e(e, t) {
                        void 0 === e && (e = s), void 0 === t && (t = s.direction);
                        var a = this;
                        if (this.flicking = null, this.timerId = 0, this.mouseEntered = !1, this.play = function() {
                                var e = a.flicking;
                                e && (a.stop(), a.mouseEntered || e.isPlaying() || (a.timerId = window.setTimeout((function() {
                                    e["NEXT" === a.direction ? "next" : "prev"](), a.play()
                                }), a.duration)))
                            }, this.stop = function() {
                                clearTimeout(a.timerId)
                            }, this.onMouseEnter = function() {
                                a.mouseEntered = !0, a.stop()
                            }, this.onMouseLeave = function() {
                                a.mouseEntered = !1, a.play()
                            }, "number" == typeof e) return this.duration = e, this.direction = t, void(this.stopOnHover = s.stopOnHover);
                        var n = l({}, s, e),
                            r = n.duration,
                            i = n.direction,
                            c = n.stopOnHover;
                        this.duration = r, this.direction = i, this.stopOnHover = c
                    }
                    var t = e.prototype;
                    return t.init = function(e) {
                        if (e.on({
                                moveStart: this.stop,
                                holdStart: this.stop,
                                moveEnd: this.play,
                                select: this.play
                            }), this.flicking = e, this.stopOnHover) {
                            var t = this.flicking.getElement();
                            t.addEventListener("mouseenter", this.onMouseEnter, !1), t.addEventListener("mouseleave", this.onMouseLeave, !1)
                        }
                        this.play()
                    }, t.destroy = function() {
                        var e = this.flicking;
                        if (this.mouseEntered = !1, this.stop(), e) {
                            e.off("moveStart", this.stop), e.off("holdStart", this.stop), e.off("moveEnd", this.play), e.off("select", this.play);
                            var t = e.getElement();
                            t.removeEventListener("mouseenter", this.onMouseEnter, !1), t.removeEventListener("mouseleave", this.onMouseLeave, !1), this.flicking = null
                        }
                    }, e
                }(),
                u = a(2281),
                m = a(21),
                d = a.n(m),
                f = a(139),
                b = a(1699),
                y = a(28),
                v = a(1693),
                h = a(84),
                E = a(216),
                g = a(1697),
                _ = a(2110),
                N = a(2192),
                A = a(215),
                O = a(1694),
                k = a(2176);

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            var S = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, i) {
                    function c(e) {
                        try {
                            l(n.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function o(e) {
                        try {
                            l(n.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(c, o)
                    }
                    l((n = n.apply(e, t || [])).next())
                }))
            };

            function x(e) {
                var t = this,
                    a = e.appId,
                    o = e.version,
                    l = e.onClickClose,
                    s = Object(f.a)().t,
                    p = Object(i.h)(),
                    u = j(Object(n.useState)(!1), 2),
                    m = u[0],
                    d = u[1],
                    b = Object(E.c)((function() {
                        return o ? Promise.resolve(o) : c.c.getAppVersion(a).then((function(e) {
                            return e.latestVersion
                        }))
                    })),
                    y = !!b;
                return r.a.createElement(O.a, null, y && r.a.createElement(A.a, {
                    className: "ly_common ly_app_update ly_page"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, s("appdirectory.appupdate.label.appupdate")), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: l
                }, s("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return S(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (b) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, c.c.updateApp(a, b);
                                    case 4:
                                        p.push("/appdirectory/setting/".concat(a, "/").concat(b));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: !m
                }, s("common.save"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement(k.a, {
                    appId: a,
                    version: b,
                    onChangeValid: function(e) {
                        return d(e)
                    }
                })), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: l
                }, s("common.close"))))
            }
            var I = a(1769),
                P = a(2093),
                T = a(214),
                C = a(7),
                L = a.n(C),
                U = a(45),
                R = a(1692),
                M = a(1946),
                D = a(176),
                V = a(44),
                F = a(142),
                B = a(15),
                H = a(2094),
                G = a(1773);

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var $ = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(n.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(n.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((n = n.apply(e, t || [])).next())
                    }))
                },
                z = function(e) {
                    var t = e.isUsing3rdPartyConfig,
                        a = e.isPaidApp,
                        o = e.isTestApp,
                        l = e.isSuspendedApp,
                        s = e.isPocApp,
                        p = e.isLicenseApp,
                        u = e.appVersion,
                        m = e.requiredServices,
                        d = Object(f.a)().t,
                        b = Object(i.h)(),
                        v = Object(I.a)(),
                        h = v.appId,
                        _ = v.version,
                        N = Object(B.e)().data,
                        A = N.region,
                        O = N.partnership,
                        k = N.product,
                        j = N.services,
                        w = N.isGsaas,
                        S = N.gsaasProducts,
                        P = N.verticalCode,
                        C = N.domainStatusCode,
                        X = N.connectionInfos,
                        z = K(Object(n.useState)(!1), 2),
                        W = z[0],
                        q = z[1],
                        J = Object(E.b)((function() {
                            return u || c.c.getAppVersion(h)
                        })),
                        Y = Object(M.a)("".concat(h, "/").concat(_, "/installStatusCode"), (function() {
                            return c.c.getAppInstallationInfo(h, _)
                        })).data,
                        Q = Object(F.c)().setHandler,
                        Z = function(e) {
                            if (y.a) window.location.replace(e);
                            else {
                                var t = window.open(e);
                                if (!t) return;
                                t.focus(), Q((function(e) {
                                    var a = e.data,
                                        n = a.from,
                                        r = a.nextPath;
                                    "WORKS_APP_SETTING_POPUP" === n && (r && b.push(r), t.close())
                                }), {
                                    once: !0
                                })
                            }
                        },
                        ee = function(e) {
                            var t = e.title,
                                a = e.confirmLabel,
                                n = e.url;
                            return U.isMobile ? Object(g.a)(d("paid_app_mobile")) : Object(V.c)({
                                type: "alert",
                                title: t,
                                confirmLabel: a,
                                cancelLabel: d("appdirectory.paidapp.freeplan.2"),
                                onConfirm: function() {
                                    b.push(n), V.c.close()
                                },
                                onCancel: V.c.close
                            })
                        },
                        te = function() {
                            var e;
                            b.push("/appdirectory/setting/".concat(h, "/").concat(_), {
                                appMainPagePath: null === (e = b.location.state) || void 0 === e ? void 0 : e.appMainPagePath
                            })
                        },
                        ae = function() {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a, n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (Y !== c.a.UNUPDATABLE) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 3, Object(V.b)({
                                                type: "alert",
                                                title: d("appdirectory.appupdate.label.appupdate"),
                                                description: [d("appdirectory.appupdate.layer.desc.unavailable"), d("appdirectory.appupdate.layer.desc.unavailable2")]
                                            });
                                        case 3:
                                            return b.push("/appdirectory/setting/".concat(h, "/").concat(_)), e.abrupt("return");
                                        case 5:
                                            t ? (n = s ? _ : null !== (a = null == J ? void 0 : J.latestVersion) && void 0 !== a ? a : _, r = Object(H.a)(h, n, "update"), Z(r)) : q(!0);
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return (o ? null == J ? void 0 : J.hasTestAppInstalled : null == J ? void 0 : J.hasServiceAppInstalled) ? (null == J ? void 0 : J.isInstalledServiceAppLatest) || o || l ? r.a.createElement("button", {
                        type: "button",
                        className: "apps_btn",
                        onClick: te
                    }, d("appdirectory.detail.mainbtn.setting_to_domain")) : r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "apps_btn_point",
                        onClick: ae
                    }, d("appdirectory.appupdate.label.update")), W && r.a.createElement(x, {
                        appId: h,
                        onClickClose: function() {
                            return q(!1)
                        }
                    })) : [c.a.INSTALLABLE, c.a.NO_SERVICE_AUTHORITY].includes(Y) ? s && (null == J ? void 0 : J.hasServiceAppInstalled) ? r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "apps_btn_point",
                        onClick: ae
                    }, d("appdirectory.appupdate.label.update")), W && r.a.createElement(x, {
                        appId: h,
                        version: _,
                        onClickClose: function() {
                            return q(!1)
                        }
                    })) : r.a.createElement("button", {
                        type: "button",
                        className: "apps_btn_point",
                        onClick: function() {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, r, i, c;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (C !== y.e.WAIT) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return", Object(V.a)({
                                                title: d("promotion.domainowner.not01")
                                            }));
                                        case 2:
                                            if (!w || !S.isEmpty) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.abrupt("return", Object(V.a)({
                                                title: d("appdirectory.paidapp.alert.noplan.01"),
                                                description: d("appdirectory.paidapp.alert.noplan.02")
                                            }));
                                        case 4:
                                            if (n = function(e) {
                                                    switch (e) {
                                                        case "message":
                                                            return j.has("message");
                                                        case "calendar":
                                                            return j.has("calendar");
                                                        case "home":
                                                            return j.has("home");
                                                        case "mail":
                                                            return j.has("mail");
                                                        case "drive":
                                                            return j.has("drive");
                                                        case "task":
                                                            return j.has("task");
                                                        case "contact":
                                                            return j.has("contact");
                                                        case "form":
                                                            return j.has("form");
                                                        case "mywork":
                                                            return j.has("mywork");
                                                        case "approval":
                                                            return j.has("approval");
                                                        default:
                                                            return !0
                                                    }
                                                }, !((r = m.filter((function(e) {
                                                    return !n(e)
                                                }))).length > 0)) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.abrupt("return", Object(V.a)({
                                                title: d("serviceauth.modifytemplate.alert.noclient.tit"),
                                                description: "".concat(G.g.filter((function(e) {
                                                    return r.includes(e)
                                                })).map((function(e) {
                                                    return Object(G.e)(e)
                                                })).join(", "))
                                            }));
                                        case 8:
                                            if (!a) {
                                                e.next = 27;
                                                break
                                            }
                                            if (!(P.isEdu || k.isTrial || S.products.every((function(e) {
                                                    return e.isTrial
                                                })))) {
                                                e.next = 11;
                                                break
                                            }
                                            return e.abrupt("return", Object(V.a)({
                                                title: d("appdirectory.paidapp.alert.trial.01"),
                                                description: d("appdirectory.paidapp.alert.trial.02")
                                            }));
                                        case 11:
                                            if (i = S.products.every((function(e) {
                                                    var t = e.isTrial,
                                                        a = e.isFree;
                                                    return t || a
                                                })), !O || !(k.isFree || k.isTrial || i)) {
                                                e.next = 14;
                                                break
                                            }
                                            return e.abrupt("return", ee({
                                                title: d("appdirectory.paidapp.freeplan.4"),
                                                confirmLabel: d("appdirectory.paidapp.freeplan.5"),
                                                url: "/partners"
                                            }));
                                        case 14:
                                            if (O || !k.isFree && !i) {
                                                e.next = 27;
                                                break
                                            }
                                            if (!X.ncp.connected) {
                                                e.next = 21;
                                                break
                                            }
                                            return e.next = 18, D.c.getNcpStatus().then((function(e) {
                                                return e.paidProductPurchasable
                                            }));
                                        case 18:
                                            e.t0 = e.sent, e.next = 24;
                                            break;
                                        case 21:
                                            return e.next = 23, D.c.getPaymentMethod().then((function(e) {
                                                return !L.a.isEmpty(e)
                                            }));
                                        case 23:
                                            e.t0 = e.sent;
                                        case 24:
                                            if (e.t0) {
                                                e.next = 27;
                                                break
                                            }
                                            return e.abrupt("return", ee({
                                                title: d("appdirectory.paidapp.freeplan.1"),
                                                confirmLabel: d("appdirectory.paidapp.freeplan.3"),
                                                url: "kr" === A ? "/billing/payment-management" : "/pay/payment-method?fromAppDirectory=true"
                                            }));
                                        case 27:
                                            c = !t || p && a ? "/appdirectory/add/".concat(h, "/").concat(_) : Object(H.a)(h, _, "add"), Z(c);
                                        case 29:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: null == J ? void 0 : J.hasPocAppInstalled
                    }, d("appdirectory.detail.mainbtn.add_to_domain")) : Y === c.a.INSTALLED ? r.a.createElement("button", {
                        type: "button",
                        className: "apps_btn",
                        onClick: te
                    }, d("appdirectory.detail.mainbtn.setting_to_domain")) : Y === c.a.NEED_LITE_PLAN || Y === c.a.NEED_BASIC_PLAN || Y === c.a.UNUPDATABLE ? r.a.createElement(T.c, {
                        type: "freeplan",
                        icon: r.a.createElement("button", {
                            type: "button",
                            className: "apps_btn_point pending"
                        }, d("appdirectory.detail.mainbtn.unable_to_domain"))
                    }, r.a.createElement(T.c.Message, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(R.a, {
                        i18nKey: "appdirectory.appupdate.layer.desc.unavailable2"
                    }), " "))) : null
                };

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return q(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var J = function(e) {
                var t = e.app,
                    a = e.appVersion,
                    o = Object(f.a)().t,
                    l = Object(i.h)(),
                    s = Object(h.b)(),
                    m = Object(h.b)({
                        externalBrowser: !0
                    }),
                    A = Object(I.a)(),
                    O = A.appId,
                    k = A.version,
                    j = Object(E.b)((function() {
                        return c.c.getAppPaymentType(O, k).then((function(e) {
                            return "PAID" === e
                        }))
                    })),
                    w = Object(E.c)((function() {
                        return c.c.getLicenseAppBillingType(O).then((function(e) {
                            return "FREE" !== e
                        }))
                    }), []),
                    S = Object(n.useMemo)((function() {
                        return !(!t || !a) && (t.isTestApp ? a.hasTestAppInstalled : a.hasServiceAppInstalled)
                    }), [t, a]),
                    T = Object(n.useRef)(null),
                    C = W(Object(n.useState)(0), 2),
                    L = C[0],
                    U = C[1],
                    R = W(Object(n.useState)(), 2),
                    M = R[0],
                    D = R[1],
                    V = W(Object(n.useState)(!1), 2),
                    F = V[0],
                    B = V[1],
                    H = Object(n.useMemo)((function() {
                        var e = [];
                        return j && e.push(b.b.PAID_APP), (null == t ? void 0 : t.isSuspension) && e.push(b.b.SUSPENDED_APP), e
                    }), [j, null == t ? void 0 : t.isSuspension]),
                    G = function(e) {
                        if (e) return function(t) {
                            t.preventDefault(), m.open(e)
                        }
                    },
                    K = function(e) {
                        return {
                            backgroundColor: 0 === e ? "#747584" : "#e5e5e8"
                        }
                    };
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(v.c, {
                    breadcrumbs: [{
                        label: o("gnb.appdirectory")
                    }, {
                        label: o("appdirectory.detail.title")
                    }],
                    isSubPage: !0,
                    banners: H
                }, M && r.a.createElement(P.a, {
                    type: M,
                    onClose: function() {
                        return D(void 0)
                    }
                }), r.a.createElement(v.b, {
                    className: "sub app_market",
                    title: null,
                    smallSubTitleBar: r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "sub_h_tit"
                    }, r.a.createElement("strong", null, null == t ? void 0 : t.name)), r.a.createElement("button", {
                        type: "button",
                        className: "toggle_subpage",
                        onClick: function() {
                            y.a ? l.replace("/appdirectory/main") : l.goBack()
                        }
                    }, o("common.close")))
                }, t && r.a.createElement("div", {
                    className: "apps_cover"
                }, r.a.createElement("section", {
                    className: "apps_summary"
                }, r.a.createElement("span", {
                    className: d()("thumb_cover", {
                        dimmed: t.isSuspension
                    })
                }, r.a.createElement("img", {
                    src: t.profileImageUrl,
                    alt: t.name,
                    className: "thumb"
                })), r.a.createElement("h3", {
                    className: "title"
                }, r.a.createElement("span", {
                    className: "txt"
                }, t.name)), r.a.createElement("span", {
                    className: "category"
                }, t.categories.join(", ")), r.a.createElement("div", {
                    className: "status_area"
                }, t.isTestApp && r.a.createElement("span", {
                    className: "badge_test"
                }, o("appdirectory.list.tag.test")), S && r.a.createElement("span", {
                    className: "installed"
                }, o("appdirectory.list.tag.isinstalled")), t.isSuspension && r.a.createElement("span", {
                    className: "suspended"
                }, o("AD_status_Suspend_status"))), r.a.createElement("strong", {
                    className: "version"
                }, o("appdirectory.detail.requesttoadd11"), " ", t.version), r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement(z, {
                    isUsing3rdPartyConfig: t.isUsing3rdPartyConfig,
                    isPaidApp: !!j,
                    isTestApp: t.isTestApp,
                    isSuspendedApp: t.isSuspension,
                    isPocApp: t.isPocApp,
                    isLicenseApp: !!w,
                    appVersion: a,
                    requiredServices: t.serviceAuths
                })), r.a.createElement(N.a, null)), r.a.createElement("section", {
                    className: "apps_detail"
                }, r.a.createElement("h3", {
                    className: "title pc_only"
                }, r.a.createElement("span", {
                    className: "txt"
                }, t.name), t.isTestApp && r.a.createElement("span", {
                    className: "badge_test"
                }, o("appdirectory.list.tag.test")), S && r.a.createElement("span", {
                    className: "installed"
                }, o("appdirectory.list.tag.isinstalled")), t.isSuspension && r.a.createElement("span", {
                    className: "suspended"
                }, o("AD_status_Suspend_status"))), r.a.createElement("span", {
                    className: "category pc_only"
                }, t.categories.join(", ")), r.a.createElement("div", {
                    className: "image_slider"
                }, r.a.createElement(u.a, {
                    className: "image_list",
                    circular: !0,
                    gap: 10,
                    duration: 500,
                    plugins: [new p({
                        duration: 3e3,
                        direction: "NEXT",
                        stopOnHover: !0
                    })],
                    autoResize: !0,
                    ref: T,
                    onChange: function(e) {
                        U(e.index)
                    }
                }, t.descriptionImageUrls && t.descriptionImageUrls.map((function(e, t) {
                    return r.a.createElement("div", {
                        className: "item",
                        key: t,
                        style: K(t)
                    }, r.a.createElement("img", {
                        src: e,
                        alt: "banner1"
                    }))
                }))), r.a.createElement("ol", {
                    className: "pagination"
                }, t.descriptionImageUrls && t.descriptionImageUrls.map((function(e, t) {
                    return r.a.createElement("li", {
                        key: t
                    }, r.a.createElement("a", {
                        href: "#",
                        className: d()("dot", {
                            on: L === t
                        }),
                        onClick: function(e) {
                            var a;
                            return e.preventDefault(), null === (a = T.current) || void 0 === a ? void 0 : a.moveTo(t)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, t, " 번째 배너 보기")))
                })))), r.a.createElement("div", {
                    className: "apps_detail_contents",
                    onClick: function(e) {
                        if (e.target instanceof HTMLElement) {
                            var t = e.target.closest("a");
                            if (t) {
                                e.preventDefault();
                                var a = t.href;
                                a && s.open(a)
                            }
                        }
                    },
                    dangerouslySetInnerHTML: {
                        __html: t.longDescription
                    }
                }), r.a.createElement("p", {
                    className: "copyright"
                }, o("appdirectory.detail.subtext.policy_1"), r.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: G(t.privacyPolicyUrl)
                }, o("appdirectory.detail.subtext.policy_2")), o("appdirectory.detail.subtext.policy_3"), r.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: G(t.termsUrl)
                }, o("appdirectory.detail.subtext.policy_4")), o("appdirectory.detail.subtext.policy_5")), r.a.createElement("p", {
                    className: "contact"
                }, o("appdirectory.detail.subtext.email_desc1"), t.solutionPartnerContactPage ? r.a.createElement(r.a.Fragment, null, r.a.createElement(h.a, {
                    className: "link"
                }, t.solutionPartnerContactPage), r.a.createElement("button", {
                    type: "button",
                    className: "btn_copy",
                    onClick: function() {
                        Object(_.a)(t.solutionPartnerContactPage), Object(g.a)(o("mail.signature.confirm.copy"))
                    }
                }, r.a.createElement("span", {
                    className: "blind"
                }, o("common.copy")))) : r.a.createElement(h.a, {
                    className: "link",
                    href: t.solutionPartnerContactEmail
                }, t.solutionPartnerContactEmail), o("appdirectory.detail.subtext.email_desc2"))), r.a.createElement("section", {
                    className: "apps_detail_footer"
                }, r.a.createElement("strong", {
                    className: "version"
                }, o("appdirectory.detail.requesttoadd11"), " ", t.version))))), F && r.a.createElement(x, {
                    appId: O,
                    onClickClose: function() {
                        return B(!1)
                    }
                }))
            };

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                l = !1
                            } else
                                for (; !(l = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Q(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Z = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, i) {
                    function c(e) {
                        try {
                            l(n.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function o(e) {
                        try {
                            l(n.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(c, o)
                    }
                    l((n = n.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(i.h)(),
                    t = Object(i.k)().params,
                    a = t.appId,
                    l = t.version,
                    s = Y(Object(n.useState)(!1), 2),
                    p = s[0],
                    u = s[1],
                    m = Y(Object(n.useState)(), 2),
                    d = m[0],
                    f = m[1],
                    b = Y(Object(n.useState)(), 2),
                    y = b[0],
                    v = b[1],
                    h = Object(n.useCallback)((function(e, t) {
                        return c.c.getApp(e, t).then((function(e) {
                            return e.data
                        }))
                    }), []);
                return Object(n.useEffect)((function() {
                    Z(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n, r, i, o;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    if (r = null === (n = e.location.state) || void 0 === n ? void 0 : n.appVersion) {
                                        t.next = 5;
                                        break
                                    }
                                    return t.next = 4, c.c.getAppVersion(a).catch((function() {
                                        throw u(!0), new Error("Invalid App ID")
                                    }));
                                case 4:
                                    r = t.sent;
                                case 5:
                                    if (t.prev = 5, i = r.latestVersion, void 0 !== l) {
                                        t.next = 9;
                                        break
                                    }
                                    throw new Error("Invalid App version");
                                case 9:
                                    if (Number(i) === Number(l)) {
                                        t.next = 17;
                                        break
                                    }
                                    return t.next = 12, h(a, l);
                                case 12:
                                    if ((o = t.sent).isTestApp) {
                                        t.next = 15;
                                        break
                                    }
                                    throw new Error("Invalid App version");
                                case 15:
                                    t.next = 20;
                                    break;
                                case 17:
                                    return t.next = 19, h(a, i);
                                case 19:
                                    o = t.sent;
                                case 20:
                                    f(o), v(r), t.next = 27;
                                    break;
                                case 24:
                                    t.prev = 24, t.t0 = t.catch(5), e.replace("/appdirectory/detail/".concat(a, "/").concat(Number(r.latestVersion)), {
                                        appVersion: r
                                    });
                                case 27:
                                case "end":
                                    return t.stop()
                            }
                        }), t, null, [
                            [5, 24]
                        ])
                    })))
                }), [a, l]), p ? r.a.createElement(o.b, null) : r.a.createElement(J, {
                    app: d,
                    appVersion: y
                })
            }
        }
    }
]);
//# sourceMappingURL=1214.7e9405df6f09bde76446.js.map