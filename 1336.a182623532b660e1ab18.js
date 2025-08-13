(window.webpackJsonp = window.webpackJsonp || []).push([
    [1336], {
        2593: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return Me
            }));
            var n = a(0),
                r = a.n(n),
                i = a(45),
                c = a(139),
                l = a(31),
                o = a(69),
                s = a(28),
                u = a(1696),
                d = a(6),
                w = a(15),
                m = a(1693),
                h = a(84),
                b = a(1735),
                p = a(2218),
                f = a(2290),
                _ = a(7),
                E = a.n(_),
                y = a(12),
                g = a.n(y),
                v = a(107),
                N = a(44),
                A = a(1708),
                k = a(37),
                O = "",
                j = "survey",
                S = "settlement",
                C = "stand-by",
                L = {
                    AVAILABLE: "0",
                    TENANT: "1",
                    MEMBERS_REMAIN: "2",
                    UNPAID: "3",
                    PRODUCTS_REMAIN: "4"
                },
                I = "REMAIN_PRODUCT",
                q = "REMAIN_MEMBERS",
                M = "UNPAID",
                T = "EXIST_TENANT_MANAGER",
                R = "TENANT_REPRESENT_DOMAIN",
                x = d.a.DATA_BACKUP_GUIDE_URL,
                P = d.a.REGION;

            function D(e) {
                var t = e.onClickSurvey,
                    a = e.withdrawalAvailable,
                    n = Object(c.a)().t,
                    o = Object(h.b)(),
                    s = Object(w.e)().data,
                    u = s.product,
                    d = s.services,
                    b = s.isMultiDomain,
                    p = s.domain,
                    f = Object(A.e)({
                        service: {
                            type: A.d.ALL_FREE
                        }
                    }).isFreePlan,
                    _ = Object(l.h)();
                return E.a.isEmpty(a) ? null : r.a.createElement(m.b, {
                    className: "general",
                    title: n("jp" === P ? "withdraw.pgtit" : "ncp.integration-info.withdrawal.title"),
                    guide: "/adm-setunsubscribe-qm"
                }, a !== L.AVAILABLE && r.a.createElement("div", {
                    className: "cancel_account"
                }, r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: n("withdraw.cannotwithdraw.warning.tit")
                    }
                }), r.a.createElement("div", {
                    className: "note_box"
                }, r.a.createElement("strong", {
                    className: "note_title"
                }, n("withdraw.cannotwithdraw.warning.desc")), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.remainingmmbr")), !u.isFree && r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.billunpaid")), b && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.tenantdomain")), r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.tenantsupremeadmindelegate"))), r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.product")))), r.a.createElement("ul", {
                    className: "lw_note_list asterisk"
                }, i.isMobile ? r.a.createElement("li", null, n("saas_withdraw.cannotwithdraw.notice.small")) : r.a.createElement(r.a.Fragment, null, !u.isFree && r.a.createElement("li", null, n("withdraw.cannotwithdraw.notice.trial")))), r.a.createElement("div", {
                    className: "btn_wrap"
                }, a === L.MEMBERS_REMAIN && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        _.push("/member/users")
                    }
                }, n("withdraw.cannotwithdraw.btn.gotommbr")), a === L.UNPAID && (i.isIOS || i.isAndroid ? r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !0
                }, n("withdraw.cannotwithdraw.btn.payinpcadmin")) : r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        i.isMobile ? Object(N.c)({
                            type: "alert",
                            title: n("withdraw.cannotwithdraw.alert.small"),
                            onConfirm: N.c.close
                        }) : _.push("/pay/billing-history")
                    }
                }, n("withdraw.cannotwithdraw.btn.pay"))), a === L.TENANT && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        _.push("/general/tenant/groups")
                    }
                }, n("withdraw.cannotwithdraw.btn.gotogroupcompany")), a === L.PRODUCTS_REMAIN && !i.isMobile && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return _.push("/billing/usage-status")
                    }
                }, n("withdraw.cannotwithdraw.btn.removeplan")))), a === L.AVAILABLE && r.a.createElement("div", {
                    className: "cancel_account"
                }, r.a.createElement("p", {
                    className: "desc secession",
                    dangerouslySetInnerHTML: {
                        __html: n("withdraw.ready.confirmmsg", {
                            domainName: p,
                            interpolation: {
                                escapeValue: !1
                            }
                        })
                    }
                }), r.a.createElement("div", {
                    className: "note_box"
                }, r.a.createElement("ul", {
                    className: "lw_note_list"
                }, "jp" === P && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, r.a.createElement("span", null, n("withdraw.ready.desc.backup_newjp1"))), r.a.createElement("li", null, r.a.createElement("span", null, n("withdraw.ready.desc.backup_newjp2")))), "jp" !== P && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, d.has("mail") ? r.a.createElement("span", {
                    dangerouslySetInnerHTML: {
                        __html: n("withdraw.ready.desc.backup_basicpremium") + " "
                    }
                }) : d.has("drive") ? r.a.createElement("span", {
                    dangerouslySetInnerHTML: {
                        __html: n("withdraw.ready.desc.backup_standrive") + " "
                    }
                }) : r.a.createElement("span", {
                    dangerouslySetInnerHTML: {
                        __html: n("withdraw.ready.desc.backup_freelite") + " "
                    }
                }), r.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: Object(k.a)((function() {
                        o.open(x)
                    }))
                }, n("withdraw.ready.link.backup"))), r.a.createElement("li", null, r.a.createElement("span", {
                    dangerouslySetInnerHTML: {
                        __html: n("withdraw.ready.desc.extgroup") + " "
                    }
                }), r.a.createElement(v.b, {
                    target: "_blank",
                    className: "link",
                    to: "/member/groups"
                }, n("withdraw.ready.link.extgroup")))))), u.isFree || f("service") || !i.isMobile ? r.a.createElement("div", {
                    className: "btn_wrap"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: t
                }, n("withdraw.ready.btn.proceed"))) : r.a.createElement("ul", {
                    className: "lw_note_list asterisk"
                }, r.a.createElement("li", null, n("withdraw.cannotwithdraw.notice.small")))))
            }
            D.propTypes = {
                onClickSurvey: g.a.func.isRequired,
                withdrawalAvailable: g.a.oneOf(Object.values(L)).isRequired
            };
            var B = d.a.DATA_BACKUP_GUIDE_URL,
                U = function() {
                    var e = Object(c.a)().t;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, r.a.createElement("span", null, e("ncp.integration-info.mobile.withdrawal.description1"))), r.a.createElement("li", null, r.a.createElement("span", null, e("ncp.integration-info.mobile.withdrawal.description2"), r.a.createElement("br", null), e("ncp.integration-info.mobile.withdrawal.description3"))))
                },
                F = function() {
                    var e = Object(c.a)().t,
                        t = Object(h.b)();
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, r.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: "".concat(e("ncp.integration-info.withdrawal.description"), " ")
                        }
                    }), r.a.createElement("a", {
                        href: "#",
                        className: "link",
                        onClick: Object(k.a)((function() {
                            t.open(B)
                        }))
                    }, e("withdraw.ready.link.backup"))), r.a.createElement("li", null, r.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: "".concat(e("withdraw.ready.desc.extgroup"), " ")
                        }
                    }), r.a.createElement(v.b, {
                        target: "_blank",
                        className: "link",
                        to: "/member/groups"
                    }, e("withdraw.ready.link.extgroup"))))
                },
                H = function(e) {
                    var t = e.onClickWithdraw,
                        a = e.withdrawalAvailable,
                        n = Object(c.a)().t,
                        o = Object(w.e)().data,
                        s = o.product,
                        u = o.isMultiDomain,
                        d = o.domain,
                        h = o.isGsaas,
                        b = Object(l.h)();
                    return E.a.isEmpty(a) ? null : r.a.createElement(m.b, {
                        className: "general",
                        title: n(h ? "lnb.settings.unsubscribeworks" : "ncp.integration-info.withdrawal.title")
                    }, a !== L.AVAILABLE && r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: n(h ? "withdraw.cannotwithdraw.warning.tit" : "new_withdraw.cannotwithdraw.warning.tit")
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("strong", {
                        className: "note_title"
                    }, n(h ? "withdraw.cannotwithdraw.warning.desc" : "new_withdraw.cannotwithdraw.warning.desc")), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, n("new_withdraw.cannotwithdraw.case.remainingmmbr")), h ? r.a.createElement(r.a.Fragment, null, a === L.PRODUCTS_REMAIN && r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.product"))) : r.a.createElement(r.a.Fragment, null, !s.isFree && r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.billunpaid"))), u && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.tenantdomain")), r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.tenantsupremeadmindelegate"))))), r.a.createElement("ul", {
                        className: "lw_note_list asterisk"
                    }, h ? r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("saas_withdraw.cannotwithdraw.notice.small"))) : r.a.createElement(r.a.Fragment, null, !s.isFree && r.a.createElement("li", null, n("new_withdraw.cannotwithdraw.notice.trial")))), r.a.createElement("div", {
                        className: "btn_wrap"
                    }, a === L.PRODUCTS_REMAIN && h && !i.isMobile && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            b.push("/billing/usage-status")
                        }
                    }, n("withdraw.cannotwithdraw.btn.removeplan")), a === L.MEMBERS_REMAIN && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            b.push("/member/users")
                        }
                    }, n("withdraw.cannotwithdraw.btn.gotommbr")), a === L.UNPAID && !h && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            b.push("/pay/billing-history")
                        }
                    }, n("withdraw.cannotwithdraw.btn.pay")), a === L.TENANT && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            b.push("/general/tenant/groups")
                        }
                    }, n("withdraw.cannotwithdraw.btn.gotogroupcompany")))), a === L.AVAILABLE && r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc secession",
                        dangerouslySetInnerHTML: {
                            __html: n("ncp.integration.ready.confirmmsg", {
                                domainName: d,
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement(F, null))), r.a.createElement("div", {
                        className: "btn_wrap"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: t
                    }, n(h ? "withdraw.ready.btn.proceed" : "ncp.integration-info.withdrawal.title")))))
                },
                W = d.a.DATA_BACKUP_GUIDE_URL,
                V = function(e) {
                    var t = e.onClickWithdraw,
                        a = e.withdrawalAvailable,
                        n = Object(c.a)().t,
                        i = Object(w.e)().data,
                        l = i.domain,
                        o = i.isGsaas,
                        s = i.isMultiDomain,
                        u = Object(m.f)(),
                        d = Object(h.b)();
                    return E.a.isEmpty(a) ? null : r.a.createElement(m.b, {
                        className: "general",
                        title: n(o ? "lnb.settings.unsubscribeworks" : "ncp.integration-info.withdrawal.title")
                    }, o && a !== L.AVAILABLE ? r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: n("withdraw.cannotwithdraw.warning.tit")
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("strong", {
                        className: "note_title"
                    }, n("withdraw.cannotwithdraw.warning.desc")), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, n("new_withdraw.cannotwithdraw.case.remainingmmbr")), a === L.PRODUCTS_REMAIN && r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.product")), s && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.tenantdomain")), r.a.createElement("li", null, n("withdraw.cannotwithdraw.case.tenantsupremeadmindelegate"))))), r.a.createElement("ul", {
                        className: "lw_note_list asterisk"
                    }, r.a.createElement("li", null, n("saas_withdraw.cannotwithdraw.notice.small"))), r.a.createElement("div", {
                        className: "btn_wrap"
                    }, a === L.MEMBERS_REMAIN && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            u.push("/member/users")
                        }
                    }, n("withdraw.cannotwithdraw.btn.gotommbr")))) : o && a === L.AVAILABLE ? r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc secession",
                        dangerouslySetInnerHTML: {
                            __html: n("withdraw.ready.confirmmsg", {
                                domainName: l,
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: "".concat(n("ncp.integration-info.withdrawal.description"), " ")
                        }
                    }), r.a.createElement("a", {
                        href: "#",
                        className: "link",
                        onClick: Object(k.a)((function() {
                            d.open(W)
                        }))
                    }, n("withdraw.ready.link.backup"))), r.a.createElement("li", null, r.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: "".concat(n("withdraw.ready.desc.extgroup"), " ")
                        }
                    }), r.a.createElement(v.b, {
                        target: "_blank",
                        className: "link",
                        to: "/member/groups"
                    }, n("withdraw.ready.link.extgroup"))))), r.a.createElement("div", {
                        className: "btn_wrap"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: t
                    }, n("withdraw.ready.btn.proceed")))) : r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc secession",
                        dangerouslySetInnerHTML: {
                            __html: n("ncp.integration.ready.confirmmsg", {
                                domainName: l,
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement(U, null)))))
                },
                G = a(1692),
                K = a(176),
                Y = a(25),
                $ = a(1709);

            function J(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, l = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = i.call(a)).done) && (l.push(n.value), l.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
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
            var z = d.a.BRAND_SITE_URL,
                Q = d.a.NCP_CLOUD_URL;

            function Z(e) {
                switch (e) {
                    case "jp1":
                    case "jp2":
                        return "".concat(z, "/jp/contactus/etc/");
                    case "kr9":
                    case "kr1":
                        return "".concat(Q, "/support/question/service");
                    default:
                        return ""
                }
            }
            var ee = function(e) {
                    var t = e.onError,
                        a = Object(w.e)().data,
                        i = a.domain,
                        c = a.instance,
                        l = J(Object(n.useState)(""), 2),
                        o = l[0],
                        u = l[1];
                    return Object(n.useLayoutEffect)((function() {
                        K.c.getWithdrawalStandBy().then((function(e) {
                            var t = e.data;
                            u(Object($.d)(t.withdrawalApplyYmd, Y.a === s.h.en_US ? "MM/dd/yyyy" : "yyyy/MM/dd"))
                        })).catch(t)
                    }), []), r.a.createElement(m.b, {
                        className: "general",
                        title: r.a.createElement(G.a, {
                            i18nKey: "withdraw.pgtit"
                        }),
                        guide: "/adm-setunsubscribe-qm"
                    }, r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc secession"
                    }, r.a.createElement(G.a, {
                        i18nKey: "withdraw.pending.notify",
                        components: [r.a.createElement("strong", {
                            className: "domain"
                        })],
                        values: {
                            domain: "'".concat(i, "'")
                        }
                    })), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("p", {
                        className: "note_title"
                    }, r.a.createElement(G.a, {
                        i18nKey: "withdraw.pending.desc",
                        values: {
                            date: o
                        },
                        components: [r.a.createElement(h.a, {
                            href: Z(c)
                        })]
                    })))))
                },
                te = a(21),
                ae = a.n(te),
                ne = a(46),
                re = a(110),
                ie = a(2109),
                ce = a(175),
                le = a(1704),
                oe = a(10);

            function se(e) {
                var t = e.response.data,
                    a = t.code,
                    n = t.message;
                return "INVALID_PASSWORD" === a ? function(e, t) {
                    return {
                        title: oe.a.t("withdraw.alert.invalidpw.tit"),
                        description: oe.a.t("withdraw.alert.invalidpw.desc"),
                        onConfirm: t
                    }
                } : function(e, t) {
                    return {
                        title: oe.a.t("default.error.msg"),
                        description: "code: ".concat(a, ", message: ").concat(n),
                        onConfirm: t
                    }
                }
            }

            function ue(e) {
                switch (e) {
                    case "ans23":
                        return oe.a.t("withdraw.question.paid_4");
                    case "ans24":
                        return oe.a.t("withdraw.question.paid_8");
                    case "ans25":
                        return oe.a.t("withdraw.question.paid_7");
                    case "ans27":
                        return oe.a.t("withdraw.question.paid_2");
                    case "ans22":
                        return oe.a.t("withdraw.question.paid_6");
                    case "ans28":
                        return oe.a.t("withdraw.question.paid_3");
                    case "ans29":
                        return oe.a.t("withdraw.question.paid_1");
                    case "ans30":
                        return oe.a.t("withdraw.question.paid_5");
                    case "ans0":
                        return oe.a.t("withdraw.question_other");
                    case "ans34":
                        return oe.a.t("withdraw.question.free_4");
                    case "ans37":
                        return oe.a.t("withdraw.question.free_7");
                    case "ans38":
                        return oe.a.t("withdraw.question.free_8");
                    case "ans39":
                        return oe.a.t("withdraw.question.free_6");
                    case "ans40":
                        return oe.a.t("withdraw.question.free_5");
                    case "ans41":
                        return oe.a.t("withdraw.question.free_2");
                    case "ans42":
                        return oe.a.t("withdraw.question.free_3");
                    case "ans43":
                        return oe.a.t("withdraw.question.free_9");
                    case "ans44":
                        return oe.a.t("withdraw.question.free_10");
                    case "ans45":
                        return oe.a.t("withdraw.question.free_11");
                    case "ans46":
                        return oe.a.t("withdraw.question.free_12");
                    case "ans47":
                        return oe.a.t("withdraw.question.free_1");
                    case "ans48":
                        return oe.a.t("withdraw.question.free_13");
                    case "ans49":
                        return oe.a.t("withdraw.question.free_14");
                    case "ans50":
                        return oe.a.t("withdraw.question.free_15");
                    case "ans51":
                        return oe.a.t("withdraw.question.free_16")
                }
            }

            function de(e) {
                return (de = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function we(e, t, a, n, r, i, c) {
                try {
                    var l = e[i](c),
                        o = l.value
                } catch (e) {
                    return void a(e)
                }
                l.done ? t(o) : Promise.resolve(o).then(n, r)
            }

            function me(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var i = e.apply(t, a);

                        function c(e) {
                            we(i, n, r, c, l, "next", e)
                        }

                        function l(e) {
                            we(i, n, r, c, l, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function he(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function be(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? he(Object(a), !0).forEach((function(t) {
                        pe(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : he(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function pe(e, t, a) {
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

            function fe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, l = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = i.call(a)).done) && (l.push(n.value), l.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _e(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Ee = d.a.REGION,
                ye = d.a.PASSWORD_HELP_URL,
                ge = "kr" === Ee,
                ve = function(e) {
                    var t = [];
                    return e.answerList.filter((function(e) {
                        return e.checked
                    })).forEach((function(e) {
                        var a = e.code,
                            n = e.opinion,
                            r = e.subAnswerList;
                        n ? t.push({
                            code: a,
                            opinion: n
                        }) : (t.push({
                            code: a
                        }), r.length > 0 && r.filter((function(e) {
                            return e.checked
                        })).forEach((function(e) {
                            var a = e.code;
                            t.push({
                                code: a
                            })
                        })))
                    })), t
                };

            function Ne(e) {
                var t = e.shouldStandBy,
                    a = e.onNeedSettlement,
                    s = e.onWithdrawStandBy,
                    u = Object(c.a)().t,
                    d = Object(h.b)(),
                    b = Object(l.h)(),
                    p = Object(w.e)().data,
                    f = p.connectionInfos.ncp.connected,
                    E = p.product,
                    y = p.domainId,
                    g = p.region,
                    v = Object(w.e)().data["X-NHN-domain_cd"],
                    O = Object(A.e)({
                        service: {
                            type: A.d.ALL_FREE
                        }
                    }).isFreePlan,
                    j = fe(Object(n.useState)(null), 2),
                    S = j[0],
                    C = j[1];
                Object(n.useLayoutEffect)((function() {
                    ne.h.getWithdrawSurveyList().then((function(e) {
                        var t = function(e) {
                            var t = [],
                                a = {};
                            e.forEach((function(e) {
                                var t = e.code;
                                Object.prototype.hasOwnProperty.call(a, t) || (a[t] = e, a[t].subAnswerList = [], a[t].checked = !1, a[t].opinion = null)
                            }));
                            var n = a.ans0;
                            for (var r in delete a.ans0, a)
                                if (Object.prototype.hasOwnProperty.call(a, r)) {
                                    var i = a[r];
                                    if (i.upperCode) {
                                        var c = i.upperCode;
                                        a[c].subAnswerList.push(i)
                                    } else t.push(i)
                                } return Object(_.shuffle)(t).concat(n)
                        }(e.data);
                        C({
                            answerList: t,
                            freeOpinion: "",
                            mailAddress: "",
                            password: ""
                        })
                    }))
                }), []);
                var L = function(e, t) {
                        return function(a) {
                            var n = a.currentTarget,
                                i = n.checked;
                            if (i && t && "ans46" === t) {
                                var c = function(e) {
                                        switch (e) {
                                            case "ans47":
                                                return {
                                                    title: "withdraw.question.free_1alert.tit", description: "withdraw.question.free_1alert.desc", link: "/general/company#modal"
                                                };
                                            case "ans48":
                                                return {
                                                    title: "withdraw.question.free_13alert.tit", description: "withdraw.question.free_13alert.desc", link: "/general/company"
                                                };
                                            case "ans49":
                                                return {
                                                    title: "withdraw.question.free_14alert.tit", description: "withdraw.question.free_14alert.desc", link: "/member/users"
                                                };
                                            case "ans50":
                                                return {
                                                    title: "withdraw.question.free_15alert.tit", description: "withdraw.question.free_15alert.desc", link: "/member/users"
                                                };
                                            case "ans51":
                                                return {
                                                    title: "withdraw.question.free_16alert.tit", description: "withdraw.question.free_16alert.desc", link: "/security/admin"
                                                }
                                        }
                                    }(e),
                                    l = c.title,
                                    o = c.description,
                                    s = c.link;
                                Object(N.c)({
                                    title: u(l),
                                    description: r.a.createElement(G.a, {
                                        i18nKey: o,
                                        components: [r.a.createElement("a", {
                                            key: "0",
                                            href: "#",
                                            className: "link",
                                            onClick: Object(k.a)((function() {
                                                b.push(s), N.c.close()
                                            }))
                                        })]
                                    }),
                                    onConfirm: N.c.close
                                })
                            }
                            var d = S.answerList.map((function(a) {
                                return a.code === t && (a.subAnswerList = a.subAnswerList.map((function(t) {
                                    return t.code !== e ? t : be(be({}, t), {}, {
                                        checked: n.checked
                                    })
                                }))), i || "ans46" !== e || (a.subAnswerList = a.subAnswerList.map((function(e) {
                                    return be(be({}, e), {}, {
                                        checked: !1
                                    })
                                }))), a.code !== e ? a : be(be({}, a), {}, {
                                    checked: n.checked
                                })
                            }));
                            C(be(be({}, S), {}, {
                                answerList: d
                            }))
                        }
                    },
                    I = function(e) {
                        return function(t) {
                            var a = t.currentTarget,
                                n = S.answerList.map((function(t) {
                                    return t.code !== e ? t : be(be({}, t), {}, {
                                        opinion: a.value
                                    })
                                }));
                            C(be(be({}, S), {}, {
                                answerList: n
                            }))
                        }
                    },
                    q = function() {
                        var e = me(regeneratorRuntime.mark((function e() {
                            var n, c, l, d, w, m, h, b;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (b = function() {
                                                return ce.a.show(), K.c.setWithdrawalStandBy().finally((function() {
                                                    ce.a.hide()
                                                }))
                                            }, h = function() {
                                                return ce.a.show(), o.g.deleteCustomer().finally((function() {
                                                    ce.a.hide()
                                                }))
                                            }, m = function() {
                                                return ce.a.show(), o.g.issueInvoice(o.b.OD_DELETE).then((function(e) {
                                                    return e.data
                                                })).catch((function() {
                                                    return Object(N.c)((function(e, t) {
                                                        return {
                                                            title: u("default.error.msg2"),
                                                            onConfirm: t
                                                        }
                                                    }))
                                                })).finally((function() {
                                                    return ce.a.hide()
                                                }))
                                            }, w = function() {
                                                return ce.a.show(), ne.h.saveWithdrawSurvey({
                                                    answerList: ve(S),
                                                    encodedPassword: Object(ie.a)(S.password),
                                                    freeOpinion: S.freeOpinion,
                                                    mailAddress: S.mailAddress
                                                }).catch((function(e) {
                                                    return Object(N.c)(se(e))
                                                })).finally((function() {
                                                    return ce.a.hide()
                                                }))
                                            }, d = function() {
                                                return S.password ? S.answerList.every((function(e) {
                                                    return !e.checked
                                                })) ? Object(N.c)((function(e, t) {
                                                    return {
                                                        title: u(ge ? "new_withdraw.alert.noanswer.tit" : "withdraw.alert.noanswer.tit"),
                                                        onConfirm: t
                                                    }
                                                })) : S.answerList.some((function(e) {
                                                    return "ans0" === e.code && e.checked && !e.opinion || "ans41" === e.code && e.checked && !e.opinion
                                                })) ? Object(N.c)((function(e, t) {
                                                    return {
                                                        title: u(ge ? "new_withdraw.alert.noansweretc.tit" : "withdraw.alert.noansweretc.tit"),
                                                        onConfirm: t
                                                    }
                                                })) : void 0 : Object(N.c)((function(e, t) {
                                                    return {
                                                        title: u("withdraw.alert.nopw.tit"),
                                                        onConfirm: t
                                                    }
                                                }))
                                            }, !i.isMobile || ("NONE" === E.code ? O : !E.isPaid) || "jp" === g && i.isAndroid) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 8, Object(N.c)((function(e, t) {
                                            return {
                                                title: u("default.error.msg2"),
                                                onConfirm: t
                                            }
                                        }));
                                    case 8:
                                        return e.next = 10, d();
                                    case 10:
                                        return e.next = 12, w();
                                    case 12:
                                        return e.next = 14, Object(N.c)((function(e, t) {
                                            return {
                                                title: u(ge ? "new_withdraw.alert.confirmwithdraw.tit" : "withdraw.alert.confirmwithdraw.tit"),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 14:
                                        if (!f) {
                                            e.next = 20;
                                            break
                                        }
                                        return e.next = 17, h();
                                    case 17:
                                        return e.next = 19, Object(N.c)({
                                            title: u(ge ? "new_withdraw.alert.complete.tit" : "withdraw.alert.complete.tit"),
                                            onConfirm: M
                                        });
                                    case 19:
                                        return e.abrupt("return");
                                    case 20:
                                        if (!ge) {
                                            e.next = 23;
                                            break
                                        }
                                        return e.next = 23, Object(N.c)((function(e) {
                                            return {
                                                title: u("withdraw.alert.noarrear.tit"),
                                                description: u("new_withdraw.alert.noarrear.desc"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 23:
                                        return e.next = 25, m();
                                    case 25:
                                        if (n = e.sent, c = n.chargeAmount, ((l = n.invoiceNo) || c) && 0 !== c) {
                                            e.next = 46;
                                            break
                                        }
                                        if (!t) {
                                            e.next = 38;
                                            break
                                        }
                                        return e.next = 32, Object(N.c)((function(e, t) {
                                            return {
                                                title: u("withdraw.alert.noremainder.thismonth"),
                                                onCancel: t,
                                                confirmLabel: "kr" === g ? void 0 : u("withdraw.btn.withdraw"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 32:
                                        return e.next = 34, b();
                                    case 34:
                                        return e.next = 36, Object(N.c)((function(e) {
                                            return {
                                                title: u("withdraw.alert.request.complete.title"),
                                                description: r.a.createElement(r.a.Fragment, null, r.a.createElement(G.a, {
                                                    i18nKey: "withdraw.alert.request.complete.desc1"
                                                }), r.a.createElement("br", null), r.a.createElement(G.a, {
                                                    i18nKey: "withdraw.alert.request.complete.desc2"
                                                })),
                                                onConfirm: function() {
                                                    s(), e()
                                                }
                                            }
                                        }));
                                    case 36:
                                        e.next = 44;
                                        break;
                                    case 38:
                                        return e.next = 40, Object(N.c)((function(e, t) {
                                            return {
                                                title: u(ge ? "new_withdraw.alert.noremainder.tit" : "withdraw.alert.noremainder.tit"),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 40:
                                        return e.next = 42, h();
                                    case 42:
                                        return e.next = 44, Object(N.c)({
                                            title: u(ge ? "new_withdraw.alert.complete.tit" : "withdraw.alert.complete.tit"),
                                            onConfirm: M
                                        });
                                    case 44:
                                        e.next = 50;
                                        break;
                                    case 46:
                                        if (ge) {
                                            e.next = 49;
                                            break
                                        }
                                        return e.next = 49, Object(N.c)((function(e) {
                                            return {
                                                title: u("withdraw.alert.noarrear.tit"),
                                                description: u("withdraw.alert.noarrear.desc"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 49:
                                        a(l);
                                    case 50:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    M = function() {
                        var e = me(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (v === y) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 3, ne.h.switchDomain(v);
                                    case 3:
                                        window.location.href = "/", e.next = 7;
                                        break;
                                    case 6:
                                        Object(re.f)();
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return S && r.a.createElement(m.b, {
                    className: "general",
                    title: u("withdraw.lbl.survey"),
                    guide: "/adm-setunsubscribe-qm"
                }, r.a.createElement("div", {
                    className: "survey"
                }, r.a.createElement("p", {
                    className: "greetings",
                    dangerouslySetInnerHTML: {
                        __html: u("withdraw.question.thankyou")
                    }
                }), r.a.createElement("div", {
                    className: "question"
                }, r.a.createElement("h4", {
                    className: "question_title",
                    dangerouslySetInnerHTML: {
                        __html: u(ge ? "new_withdraw.question.start" : "withdraw.question.start")
                    }
                }), r.a.createElement("ul", {
                    className: "answer_list"
                }, S.answerList.map((function(e) {
                    var t = e.code,
                        a = e.checked,
                        n = e.subAnswerList,
                        i = e.opinion;
                    return r.a.createElement("li", {
                        key: t,
                        className: ae()({
                            other_answer: "ans0" === t
                        }, {
                            selected: ("ans41" === t || "ans0" === t || n.length > 0) && a
                        })
                    }, r.a.createElement("span", {
                        className: "lwds_checkbox_cover"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lwds_checkbox",
                        id: "q_item_".concat(t),
                        checked: a,
                        onChange: L(t)
                    }), r.a.createElement("label", {
                        htmlFor: "q_item_".concat(t)
                    }, ue(t))), ("ans41" === t || "ans0" === t) && r.a.createElement("div", {
                        className: "lwds_tf_cover"
                    }, r.a.createElement("label", {
                        htmlFor: "q_item_detail_".concat(t),
                        className: "blind"
                    }, u("withdraw.blind.misc")), r.a.createElement("input", {
                        type: "text",
                        className: "lwds_input",
                        name: "q_item_detail_".concat(t),
                        id: "q_item_detail_".concat(t),
                        value: i || "",
                        onChange: I(t),
                        placeholder: u("withdraw.question_placeholder")
                    })), n.length > 0 && r.a.createElement("ul", {
                        className: "sub_answer_list"
                    }, n.map((function(e) {
                        var t = e.code,
                            a = e.checked,
                            n = e.upperCode;
                        return r.a.createElement("li", {
                            key: t
                        }, r.a.createElement("span", {
                            className: "lwds_checkbox_cover"
                        }, r.a.createElement("input", {
                            type: "checkbox",
                            className: "lwds_checkbox",
                            name: "q_item_".concat(t),
                            id: "q_item_".concat(t),
                            checked: a,
                            onChange: L(t, n)
                        }), r.a.createElement("label", {
                            htmlFor: "q_item_".concat(t)
                        }, ue(t))))
                    }))))
                })))), r.a.createElement("div", {
                    className: "question"
                }, r.a.createElement("h4", {
                    className: "question_title"
                }, u("withdraw.question.writtenanswer"), " ", r.a.createElement("span", {
                    className: "count"
                }, "(", r.a.createElement("em", null, S.freeOpinion.length), " /", " ", Object(le.a)(2e3), ")")), r.a.createElement("div", {
                    className: "textarea_wrap"
                }, r.a.createElement("textarea", {
                    name: "q_02",
                    id: "q_02",
                    cols: "30",
                    rows: "10",
                    value: S.freeOpinion,
                    onChange: function(e) {
                        var t = e.currentTarget.value.slice(0, 2e3);
                        C(be(be({}, S), {}, {
                            freeOpinion: t
                        }))
                    }
                }))), r.a.createElement("div", {
                    className: "question"
                }, r.a.createElement("h4", {
                    className: "question_title"
                }, u("jp" === Ee ? "withdraw.question.email_jp" : "withdraw.question.email")), r.a.createElement("div", {
                    className: "lwds_tf_cover"
                }, r.a.createElement("label", {
                    htmlFor: "q_03",
                    className: "blind"
                }, u("withdraw.blind.email")), r.a.createElement("input", {
                    type: "email",
                    className: "lwds_input",
                    name: "q_03",
                    id: "q_03",
                    maxLength: 100,
                    value: S.mailAddress,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        C(be(be({}, S), {}, {
                            mailAddress: t.value
                        }))
                    }
                }))), r.a.createElement("div", {
                    className: "question"
                }, r.a.createElement("h4", {
                    className: "question_title"
                }, u("withdraw.question.password"), " ", r.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: Object(k.a)((function() {
                        d.open(ye, "_system")
                    }))
                }, u("withdraw.lbl.password_link"))), r.a.createElement("div", {
                    className: "lwds_tf_cover"
                }, r.a.createElement("label", {
                    htmlFor: "q_04",
                    className: "blind"
                }, u("withdraw.blind.password")), r.a.createElement("input", {
                    type: "password",
                    className: "lwds_input",
                    name: "q_04",
                    id: "q_04",
                    maxLength: 20,
                    value: S.password,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        C(be(be({}, S), {}, {
                            password: t.value
                        }))
                    }
                })), E.isPaid && r.a.createElement("ul", {
                    className: "lw_note_list asterisk"
                }, r.a.createElement("li", {
                    dangerouslySetInnerHTML: {
                        __html: u("kr" === g ? "new_withdraw.lastcondition.desc" : "withdraw.lastcondition.desc")
                    }
                }))), r.a.createElement("div", {
                    className: "btn_wrap"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lwds_button_contain lwds_size_large",
                    onClick: q
                }, u(ge ? "new_withdraw.btn.withdraw" : "withdraw.btn.withdraw")))))
            }
            Ne.propTypes = {
                shouldStandBy: g.a.bool,
                onNeedSettlement: g.a.func.isRequired,
                onWithdrawStandBy: g.a.func.isRequired
            };
            var Ae = a(214),
                ke = d.a.DATA_BACKUP_GUIDE_URL,
                Oe = function(e) {
                    var t = e.onClickWithdraw,
                        a = Object(c.a)().t,
                        n = Object(w.e)().data.domain,
                        i = Object(h.b)();
                    return r.a.createElement(m.b, {
                        className: "general",
                        title: a("lnb.settings.unsubscribeworks")
                    }, r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc secession",
                        dangerouslySetInnerHTML: {
                            __html: a("withdraw.ready.confirmmsg", {
                                domainName: n
                            })
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement("span", null, a("ncp.integration-info.withdrawal.description")), r.a.createElement(Ae.b, {
                        className: "link",
                        onClick: function() {
                            return i.open(ke)
                        }
                    }, a("withdraw.ready.link.backup"))))), r.a.createElement("div", {
                        className: "btn_wrap"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: t
                    }, a("withdraw.ready.btn.proceed")))))
                },
                je = function(e) {
                    var t = e.withdrawalAvailable,
                        a = Object(c.a)().t,
                        n = Object(m.f)();
                    return t !== L.PRODUCTS_REMAIN || i.isMobile ? t === L.MEMBERS_REMAIN ? r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return n.push("/member/users")
                        }
                    }, a("withdraw.cannotwithdraw.btn.gotommbr")) : t !== L.TENANT || i.isMobile ? null : r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return n.push("/general/tenant/groups")
                        }
                    }, a("withdraw.cannotwithdraw.btn.gotogroupcompany")) : r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return n.push("/billing/usage-status")
                        }
                    }, a("withdraw.cannotwithdraw.btn.removeplan"))
                },
                Se = function(e) {
                    var t = e.withdrawalAvailable,
                        a = Object(c.a)().t,
                        n = Object(w.e)().data.isMultiDomain;
                    return r.a.createElement(m.b, {
                        className: "general",
                        title: a("lnb.settings.unsubscribeworks")
                    }, r.a.createElement("div", {
                        className: "cancel_account"
                    }, r.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: a("withdraw.cannotwithdraw.warning.tit")
                        }
                    }), r.a.createElement("div", {
                        className: "note_box"
                    }, r.a.createElement("strong", {
                        className: "note_title"
                    }, a("withdraw.cannotwithdraw.warning.desc")), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, a("new_withdraw.cannotwithdraw.case.remainingmmbr")), t === L.PRODUCTS_REMAIN && r.a.createElement("li", null, a("withdraw.cannotwithdraw.case.product")), n && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, a("withdraw.cannotwithdraw.case.tenantdomain")), r.a.createElement("li", null, a("withdraw.cannotwithdraw.case.tenantsupremeadmindelegate"))))), r.a.createElement("ul", {
                        className: "lw_note_list asterisk"
                    }, r.a.createElement("li", null, a("saas_withdraw.cannotwithdraw.notice.small"))), r.a.createElement("div", {
                        className: "btn_wrap"
                    }, r.a.createElement(je, {
                        withdrawalAvailable: t
                    }))))
                };

            function Ce(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, c, l = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = i.call(a)).done) && (l.push(n.value), l.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Le(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Ie = d.a.REGION,
                qe = d.a.NCP_CONSOLE_URL;

            function Me() {
                var e = Object(n.useMemo)((function() {
                        return d.f && "kr" === Ie
                    }), []),
                    t = Object(w.e)().data,
                    a = t.connectionInfos.ncp.connected,
                    _ = t.product,
                    E = t.domainStatusCode,
                    y = t.isGsaas,
                    g = Object(h.b)({
                        externalBrowser: !0
                    }),
                    v = Object(c.a)().t,
                    N = Object(u.c)(),
                    A = Ce(Object(b.a)(), 2),
                    k = A[0],
                    x = A[1],
                    P = Ce(Object(n.useState)(null), 2),
                    B = P[0],
                    U = P[1],
                    F = Ce(Object(n.useState)(null), 2),
                    W = F[0],
                    G = F[1],
                    K = Ce(Object(n.useState)(!1), 2),
                    Y = K[0],
                    $ = K[1];
                Object(n.useLayoutEffect)((function() {
                    !y && a ? G(L.AVAILABLE) : (Promise.all([N.get("/admin/domain/withdraw/check-possible"), y || "jp" === Ie ? o.g.getSubscriptions() : Promise.resolve({
                        data: {
                            subscriptions: []
                        }
                    })]).then((function(e) {
                        var t = Ce(e, 2)[1];
                        G(t.data.subscriptions.length > 1 ? L.PRODUCTS_REMAIN : L.AVAILABLE)
                    })).catch((function(e) {
                        var t = e.response,
                            a = t.status,
                            n = t.data.code;
                        if (409 === a) switch (n) {
                            case q:
                                G(L.MEMBERS_REMAIN);
                                break;
                            case M:
                                G(L.UNPAID);
                                break;
                            case T:
                            case R:
                                G(L.TENANT)
                        } else 400 === a && n === I && G(L.PRODUCTS_REMAIN)
                    })), o.g.getEcoAppsByWithdrawalType("STANDBY").then((function(e) {
                        var t, a, n = e.data;
                        null != n && null !== (t = n.ecoApps) && void 0 !== t && t.length && (null == n || null === (a = n.ecoApps) || void 0 === a ? void 0 : a.length) > 0 && $(!0)
                    })))
                }), [a]), Object(n.useLayoutEffect)((function() {
                    "kr" === Ie && E === s.e.WITHDRAW_STANDBY && x(C)
                }), [E]);
                var J = Object(n.useMemo)((function() {
                    return k.value === O ? [{
                        label: v("gnb.settings")
                    }] : [{
                        label: v("gnb.settings")
                    }, {
                        label: v("jp" === Ie ? "withdraw.pgtit" : y ? "lnb.settings.unsubscribeworks" : "ncp.integration-info.withdrawal.title"),
                        onClick: function() {
                            return x(O)
                        }
                    }]
                }), [k.value]);
                if (!W) return r.a.createElement(m.c, {
                    breadcrumbs: J
                }, r.a.createElement(r.a.Fragment, null));
                if (k.value !== O && W !== L.AVAILABLE) return r.a.createElement(l.b, {
                    to: "/general/withdraw"
                });
                if (k.value === S && !B) return r.a.createElement(l.b, {
                    to: "/general/withdraw#".concat(j)
                });
                var X = function() {
                        !y && a ? g.open("".concat(qe, "/naverWorks/myProduct"), "_blank") : z()
                    },
                    z = function() {
                        x(j)
                    };
                return r.a.createElement(m.c, {
                    breadcrumbs: J
                }, k.value === O && r.a.createElement(r.a.Fragment, null, y && (W === L.AVAILABLE ? r.a.createElement(Oe, {
                    onClickWithdraw: X
                }) : r.a.createElement(Se, {
                    withdrawalAvailable: W
                })), !y && e && (i.isMobile && !_.isFree ? r.a.createElement(V, {
                    withdrawalAvailable: W,
                    onClickWithdraw: X
                }) : r.a.createElement(H, {
                    withdrawalAvailable: W,
                    onClickWithdraw: X
                })), !y && !e && r.a.createElement(D, {
                    withdrawalAvailable: W,
                    onClickSurvey: z
                })), (y || !a) && k.value === j && r.a.createElement(Ne, {
                    shouldStandBy: Y,
                    onNeedSettlement: function(e) {
                        U(e), x(S)
                    },
                    onWithdrawStandBy: function() {
                        x(C)
                    }
                }), "kr" === Ie && (y || !a) && k.value === S && B && r.a.createElement(f.a, {
                    type: Y ? "WITHDRAW_STAND_BY" : "WITHDRAW",
                    invoiceNo: B,
                    onCancel: function() {
                        return x(O)
                    },
                    onCompletePayment: function() {
                        Y && x(C)
                    }
                }), "jp" === Ie && k.value === S && B && r.a.createElement(p.a, {
                    type: Y ? "WITHDRAW_STAND_BY" : "WITHDRAW",
                    invoiceNo: B,
                    onCancel: function() {
                        return x(O)
                    },
                    onCompletePayment: function() {
                        Y && x(C)
                    }
                }), (y || !a) && Y && k.value === C && r.a.createElement(ee, {
                    onError: function() {
                        return x(O)
                    }
                }))
            }
        }
    }
]);
//# sourceMappingURL=1336.a182623532b660e1ab18.js.map