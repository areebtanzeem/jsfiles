(window.webpackJsonp = window.webpackJsonp || []).push([
    [1335], {
        2668: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return _
            }));
            var n = t(0),
                r = t.n(n),
                c = t(21),
                l = t.n(c),
                m = t(45),
                i = t(139),
                s = t(1692),
                o = t(107),
                u = t(1696),
                p = t(44),
                g = t(6),
                d = t(1708),
                E = t(15),
                f = t(1693),
                b = t(84),
                y = t(216),
                h = t(108),
                v = t(37);

            function w(e) {
                var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                if (!e) return 0;
                var t = e / 1073741824;
                return t.toFixed ? Number(t.toFixed(a)) : Number(e / 1073741824)
            }

            function N(e, a, t, n, r, c, l) {
                try {
                    var m = e[c](l),
                        i = m.value
                } catch (e) {
                    return void t(e)
                }
                m.done ? a(i) : Promise.resolve(i).then(n, r)
            }

            function k(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, c, l, m = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(t)).done) && (m.push(n.value), m.length !== a); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != t.return && (l = t.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return m
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return j(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? j(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var O = g.a.PAY_URL;

            function _() {
                var e, a = Object(i.a)().t,
                    t = Object(u.c)(),
                    c = Object(b.b)(),
                    g = Object(E.e)().data,
                    j = g.gsaasProducts,
                    _ = g.product,
                    x = g.partnership,
                    K = g.region,
                    A = "Y" === Object(E.e)().data["WORKS-partnerAccess"],
                    C = k(Object(y.d)({}), 2),
                    R = C[0],
                    M = C[1],
                    S = R.totalRewardInfo,
                    F = R.memberAuth,
                    P = R.reward,
                    I = _.isFree || j.isEmpty;
                Object(n.useLayoutEffect)((function() {
                    t.get("/pay/p/pay/v1/campaign-code").then((function(e) {
                        var a = e.data;
                        M(a)
                    }))
                }), []);
                var T = Object(n.useMemo)((function() {
                        return w(null == P ? void 0 : P.issueRewardValue, 1)
                    }), [null == P ? void 0 : P.issueRewardValue]),
                    V = Object(n.useMemo)((function() {
                        if (!P) return 0;
                        if (-1 === P.issueRewardMaxCount) return 100;
                        var e = P.issueRewardValue * P.issueRewardMaxCount;
                        return Math.min(w(e, 1), 100)
                    }), [P]),
                    J = Object(n.useMemo)((function() {
                        if (!S) return 0;
                        var e = S.sharedStorage;
                        return Math.min(100 * w(e) / V, 100)
                    }), [S, V]),
                    L = function() {
                        var e, n = (e = regeneratorRuntime.mark((function e(n) {
                            var r, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return r = n.currentTarget, c = r.checked, e.next = 4, t.post("/pay/p/pay/v1/campaign-code/member-auth", {
                                            memberAuth: c
                                        }).catch((function(e) {
                                            var t = e.response.data,
                                                n = t.code,
                                                r = t.message;
                                            return Object(p.c)((function(t, c) {
                                                return {
                                                    type: "alert",
                                                    title: a("default.error.msg"),
                                                    description: "code: ".concat(n, ", message: ").concat(r),
                                                    onConfirm: function() {
                                                        return c(e)
                                                    }
                                                }
                                            }))
                                        }));
                                    case 4:
                                        M({
                                            memberAuth: c
                                        }), Object(p.c)({
                                            type: "confirm",
                                            title: a("campaign.manage.dialog.title"),
                                            description: a("campaign.manage.dialog.desc"),
                                            onConfirm: p.c.close
                                        });
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var a = this,
                                t = arguments;
                            return new Promise((function(n, r) {
                                var c = e.apply(a, t);

                                function l(e) {
                                    N(c, n, r, l, m, "next", e)
                                }

                                function m(e) {
                                    N(c, n, r, l, m, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return n.apply(this, arguments)
                        }
                    }();
                return "jp" !== K || _.isTrial ? r.a.createElement(h.b, null) : r.a.createElement(f.c, null, r.a.createElement("div", {
                    className: "contents campaign"
                }, r.a.createElement("div", {
                    className: "contents_head"
                }, r.a.createElement("ul", {
                    className: "breadcrumbs"
                }, r.a.createElement("li", {
                    className: "item"
                }, r.a.createElement(o.b, {
                    to: "/"
                }, a("common.breadcrumb.start"))), r.a.createElement("li", {
                    className: "item"
                }, r.a.createElement("a", {
                    href: "#",
                    onClick: Object(v.a)()
                }, a("campaign.manage.breadcrumb"))))), r.a.createElement("div", {
                    className: "contents_body campaign_code"
                }, r.a.createElement("div", {
                    className: "hd_area"
                }, r.a.createElement("h2", {
                    className: "hd"
                }, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.header",
                    components: [r.a.createElement("span", {
                        key: "0"
                    }), r.a.createElement("span", {
                        key: "1"
                    })]
                })), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("p", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.subheader",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    }), r.a.createElement("strong", {
                        key: "1"
                    }), r.a.createElement("strong", {
                        key: "2"
                    })]
                })), r.a.createElement("br", null), r.a.createElement("a", {
                    href: "".concat(O, "/campaign/join?utm_source=lw&utm_medium=web-admin&utm_campaign=user-campaign"),
                    className: "link",
                    onClick: Object(v.a)((function(e) {
                        A ? Object(p.c)({
                            type: "alert",
                            title: a("campaign.manage.alert.partner.lyrtit"),
                            onConfirm: p.c.close
                        }) : c.open(e.target.href, "_blank", "width=768,height=830,scrollbars=yes")
                    }))
                }, a("campaign.manage.link.recommend"))), r.a.createElement("div", {
                    className: "spot_box"
                }, r.a.createElement("span", {
                    className: "img"
                }, r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("em", null, "+"), r.a.createElement("strong", null, V), r.a.createElement("span", null, "GB"))), r.a.createElement("p", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.spotbox.desc1",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })],
                    values: {
                        n: T
                    }
                })), r.a.createElement("p", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.spotbox.desc2",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })],
                    values: {
                        n: V
                    }
                }))), r.a.createElement("div", {
                    className: "rewards"
                }, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("strong", {
                    className: "tit"
                }, a("campaign.manage.rewards.label1")), r.a.createElement("span", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.rewards.label2",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })],
                    values: {
                        n: null !== (e = null == S ? void 0 : S.joinDomainCount) && void 0 !== e ? e : 0
                    }
                }))), r.a.createElement("div", {
                    className: "graph_box"
                }, r.a.createElement("div", {
                    className: "graph",
                    style: {
                        width: "".concat(J, "%")
                    }
                })), r.a.createElement("div", {
                    className: "txt"
                }, r.a.createElement("em", null, a("campaign.manage.rewards.ngb", {
                    n: w(null == S ? void 0 : S.sharedStorage)
                })), r.a.createElement("span", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.rewards.maxgb",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })],
                    values: {
                        n: V
                    }
                }))))), r.a.createElement("div", {
                    className: l()("set_auth", {
                        ui_freeplus: I
                    })
                }, r.a.createElement("strong", {
                    className: "tit"
                }, a("campaign.manage.setauth.label")), I && r.a.createElement(d.b, {
                    desc: a("campaign.manage.setauth.tooltip.desc")
                }), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "set_auth",
                    checked: !!F,
                    onChange: L
                }), r.a.createElement("label", {
                    htmlFor: "set_auth"
                }), r.a.createElement("div", {
                    className: "desc"
                }, r.a.createElement("p", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.setauth.desc.on1",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })]
                }), " ", r.a.createElement("span", null, a("campaign.manage.setauth.desc.on2"))), r.a.createElement("p", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.setauth.desc.off1",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })]
                }), " ", r.a.createElement("span", null, a("campaign.manage.setauth.desc.off2"))))), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.note1"
                })), r.a.createElement("li", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.note2",
                    components: [r.a.createElement(o.b, {
                        key: "0",
                        className: "link",
                        to: "/statistics/shared-storage"
                    })]
                })), !_.isPremium && r.a.createElement("li", null, x ? r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.note4"
                }) : m.isMobile ? r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.note3",
                    components: [r.a.createElement(r.a.Fragment, null)]
                }) : r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.note3",
                    components: [r.a.createElement(o.b, {
                        key: "0",
                        className: "link",
                        to: "/billing/apply-product"
                    })]
                })), r.a.createElement("li", null, r.a.createElement(s.a, {
                    i18nKey: "campaign.manage.note5"
                }))))))
            }
        }
    }
]);
//# sourceMappingURL=1335.30938c5d76fc863fb99e.js.map