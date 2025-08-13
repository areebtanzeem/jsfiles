(window.webpackJsonp = window.webpackJsonp || []).push([
    [1321], {
        2612: function(t, e, n) {
            "use strict";
            n.r(e);
            var a = n(0),
                r = n.n(a),
                o = n(139),
                u = n(141),
                c = n(28),
                s = n(69),
                i = n(15),
                l = n(175),
                m = n(1693),
                d = n(4),
                p = n(1995),
                f = n(2275),
                g = n(140),
                b = n(46),
                v = n(176),
                y = n(52),
                E = n(78),
                h = n(2173),
                I = n(1944),
                x = n(214),
                N = n(21),
                O = n.n(N),
                C = n(1692),
                w = n(31),
                S = n(44),
                _ = n(6),
                A = n(84),
                k = n(1704),
                j = n(2101),
                P = n(215),
                T = n(1694),
                M = n(29),
                R = n(1707),
                D = function(t) {
                    var e = t.data,
                        n = e.products,
                        a = e.invoice,
                        u = t.onClose,
                        c = Object(o.a)().t,
                        s = g.DateTime.now();
                    return r.a.createElement(T.a, null, r.a.createElement(P.a, {
                        className: "ly_common ly_product_plan"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, c("usagestatus.common.expectedBill")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(C.a, {
                        i18nKey: "usagestatus.common.expectedBill.desc5",
                        values: {
                            viewdate: s.toFormat("yyyy.MM.dd")
                        },
                        components: [r.a.createElement("strong", null)]
                    }), r.a.createElement("br", null), c("usagestatus.common.expectedBill.desc6")), r.a.createElement("div", {
                        className: "summary_box"
                    }, r.a.createElement("dl", null, r.a.createElement("dt", {
                        className: "title"
                    }, c("pay.usage-status.table-name.lbl_2")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, n.map((function(t, e) {
                        return e > 0 ? r.a.createElement(r.a.Fragment, null, ",", r.a.createElement("br", null), r.a.createElement("strong", {
                            key: t
                        }, R.d[t])) : r.a.createElement("strong", {
                            key: t
                        }, R.d[t])
                    })), !!(null == a ? void 0 : a.optionPlusUseAmount) && r.a.createElement(r.a.Fragment, null, ",", r.a.createElement("br", null), r.a.createElement("strong", null, c("pay.usagestatus.option.lbl.optionplus1"))))), r.a.createElement("dt", {
                        className: "title"
                    }, c("usagestatus.common.expectedBill.UsageBill")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, a && a.useAmount + a.optionPlusUseAmount !== 0 ? c("purchase.products.panel.unitPriceJP", {
                        price: Object(k.a)(a.useAmount + a.optionPlusUseAmount),
                        context: M.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    }) : "-")), r.a.createElement("dt", {
                        className: "title"
                    }, c("usagestatus.common.expectedBill.penalty")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, a && 0 !== a.penaltyAmount ? c("purchase.products.panel.unitPriceJP", {
                        price: Object(k.a)(a.penaltyAmount),
                        context: M.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    }) : "-")), !M.a.ENT_LINE_TAIWAN && r.a.createElement(r.a.Fragment, null, r.a.createElement("dt", {
                        className: "title"
                    }, c("usagestatus.common.expectedBill.tax")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, a && 0 !== a.taxAmount ? c("purchase.products.panel.unitPriceJP", {
                        price: Object(k.a)(a.taxAmount),
                        context: M.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    }) : "-"))), r.a.createElement("dt", {
                        className: "title"
                    }, c("usagestatus.common.expectedBill.total")), r.a.createElement("dd", {
                        className: "value"
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, r.a.createElement("strong", {
                        className: "point_blue"
                    }, a && 0 !== a.chargeAmount ? c("purchase.products.panel.unitPriceJP", {
                        price: Object(k.a)(a.chargeAmount),
                        context: M.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    }) : "-"))))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, c("usagestatus.common.expectedBill.desc1")), r.a.createElement("li", null, c("usagestatus.common.expectedBill.desc2")), !M.a.ENT_LINE_TAIWAN && r.a.createElement("li", null, c("usagestatus.common.expectedBill.desc3")), r.a.createElement("li", null, c("usagestatus.common.expectedBill.desc4")))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: u
                    }, c("common.close"))))
                },
                L = n(1945);

            function G(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var a, r, o, u, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = o.call(n)).done) && (c.push(a.value), c.length !== e); s = !0);
                        } catch (t) {
                            i = !0, r = t
                        } finally {
                            try {
                                if (!s && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return U(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
                return a
            }
            var F, Q = function(t, e, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function u(t) {
                            try {
                                s(a.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function c(t) {
                            try {
                                s(a.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function s(t) {
                            var e;
                            t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
                                t(e)
                            }))).then(u, c)
                        }
                        s((a = a.apply(t, e || [])).next())
                    }))
                },
                B = g.Interval.fromDateTimes,
                W = function(t) {
                    var e = t.data,
                        n = Object(o.a)().t,
                        u = Object(i.e)().data.partnership,
                        c = Object(w.h)(),
                        l = Object(A.b)(),
                        m = G(Object(a.useState)({
                            title: {
                                key: ""
                            },
                            tag: {
                                text: "",
                                color: "green"
                            },
                            totalCount: 0,
                            maxMemberCount: null
                        }), 2),
                        p = m[0],
                        f = m[1],
                        b = null == e ? void 0 : e.subscriptions.some((function(t) {
                            var e = t.status,
                                n = t.plan;
                            return s.f.ACTIVE === e && ![s.e.FREE, s.e.FREE_LICENSE, s.e.TRIAL, s.e.TRIAL_LICENSE].includes(n)
                        })),
                        v = !(null == e ? void 0 : e.subscriptions.every((function(t) {
                            return Object(E.a)(t.productId) === d.e.NOTE_AI && [s.f.ACTIVE, s.f.SUSPENDED_TRIALEND].includes(t.status)
                        }))) && 0 !== (null == e ? void 0 : e.subscriptions.length),
                        y = g.DateTime.now(),
                        h = y.plus({
                            month: 1
                        }).startOf("month"),
                        I = G(Object(a.useState)(), 2),
                        N = I[0],
                        P = I[1];
                    return Object(a.useLayoutEffect)((function() {
                        if (e) {
                            var t = e.withdrawlStandBy,
                                a = e.invoices,
                                o = e.overdueCount,
                                c = e.registerYmdt,
                                i = e.subscriptions,
                                l = e.renewals,
                                m = e.quotaInfo,
                                d = e.totalCount,
                                p = e.maxMemberCount,
                                b = a && a.length > 0 ? a[0] : {};
                            if (2 !== o || u)
                                if (1 !== o || u)
                                    if ((null == b ? void 0 : b.paymentStatus) !== s.d.UNPAID || u)
                                        if (i.some((function(t) {
                                                var e = t.plan,
                                                    n = t.status;
                                                return ![s.e.FREE, s.e.FREE_LICENSE, s.e.TRIAL, s.e.TRIAL_LICENSE].includes(e) && n === s.f.ACTIVE
                                            })) && y.month !== h.month && h.diff(y).shiftTo("days").days <= 1 && !u) f({
                                            title: {
                                                key: "main.plan.info.payday.tomorrow"
                                            },
                                            description: "usagestatus.common.body.paytmrw",
                                            tag: {
                                                text: n("usagestatus.common.tag.paytmrw"),
                                                color: "gray"
                                            },
                                            link: {
                                                text: n("usagestatus.common.btn.paytmrw"),
                                                menu: "/billing/payment-management"
                                            },
                                            totalCount: d,
                                            maxMemberCount: p
                                        });
                                        else if (l.length > 0 && l.some((function(t) {
                                    var e = i.find((function(e) {
                                        return e.subscriptionId === t.subscriptionId
                                    }));
                                    if (e) {
                                        var n = g.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd");
                                        if (B(n.minus({
                                                day: 7
                                            }), n).contains(y)) return !0
                                    }
                                    return !1
                                }))) l.forEach((function(t) {
                                var e = i.find((function(e) {
                                    return e.subscriptionId === t.subscriptionId
                                }));
                                if (e) {
                                    var a = g.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd");
                                    if (B(a.minus({
                                            day: 7
                                        }), a).contains(y)) {
                                        if ("CHANGE" === t.option) return f({
                                            title: {
                                                key: "usagestatus.common.title.renewdiff",
                                                values: {
                                                    datetime: g.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").plus({
                                                        days: 1
                                                    }).toFormat("yyyy.MM.dd")
                                                }
                                            },
                                            tag: {
                                                text: n("usagestatus.common.tag.moresstg"),
                                                color: "gray"
                                            },
                                            totalCount: d,
                                            maxMemberCount: p
                                        }), !1;
                                        "STAY" === t.option && f({
                                            title: {
                                                key: "usagestatus.common.title.renewsame",
                                                values: {
                                                    datetime: g.DateTime.fromFormat(e.planEndDate, "yyyy-MM-dd").plus({
                                                        days: 1
                                                    }).toFormat("yyyy.MM.dd")
                                                }
                                            },
                                            tag: {
                                                text: n("usagestatus.common.tag.moresstg"),
                                                color: "gray"
                                            },
                                            totalCount: d,
                                            maxMemberCount: p
                                        })
                                    }
                                }
                            }));
                            else if (t) {
                                var v = g.DateTime.fromMillis(t.withdrawalApplyYmd).toFormat("yyyy.MM.dd");
                                f({
                                    title: {
                                        key: "usagestatus.common.title.withdrawalpending",
                                        values: {
                                            datetime: v
                                        }
                                    },
                                    description: ["pay.usagestatus.dashboard.withdrawalpending.desc1", "pay.usagestatus.dashboard.withdrawalpending.desc2"],
                                    tag: {
                                        text: n("usagestatus.common.tag.withdrawalpending"),
                                        color: "gray"
                                    },
                                    link: {
                                        text: n("usagestatus.common.btn.overdue"),
                                        menu: "/billing/billing-history"
                                    },
                                    totalCount: d,
                                    maxMemberCount: p
                                })
                            } else i.some((function(t) {
                                return t.status === s.f.SUSPENDED_TRIALEND
                            })) ? f({
                                title: {
                                    key: "usagestatus.common.title.trialExpired"
                                },
                                description: "usagestatus.common.body.trialExpired",
                                tag: {
                                    text: n("usagestatus.common.tag.trialExpired"),
                                    color: "red"
                                },
                                link: {
                                    text: n("usagestatus.product.zero.btn"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            }) : m.usedQuota / m.totalQuota >= .8 ? f({
                                title: {
                                    key: "usagestatus.common.title.moresstg"
                                },
                                description: "usagestatus.common.body.moresstg",
                                tag: {
                                    text: n("usagestatus.common.tag.moresstg"),
                                    color: "gray"
                                },
                                link: {
                                    text: n("usagestatus.common.button.moresstg"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            }) : Math.ceil(y.diff(g.DateTime.fromFormat(c, "yyyy-MM-dd hh:mm:ss")).as("days")) <= 30 ? f({
                                title: {
                                    key: "usagestatus.common.title.welcome",
                                    component: [r.a.createElement("strong", null)]
                                },
                                description: "usagestatus.common.body.welcome.jp",
                                tag: {
                                    text: n("usagestatus.common.tag.welcome"),
                                    color: "green"
                                },
                                link: {
                                    text: n("usagestatus.common.button.welcome"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            }) : i.every((function(t) {
                                return ![s.e.FREE, s.e.FREE_LICENSE, s.e.TRIAL, s.e.TRIAL_LICENSE].includes(t.plan)
                            })) ? f({
                                title: {
                                    key: "usagestatus.common.title.recommend"
                                },
                                tag: {
                                    text: n("usagestatus.common.tag.recommend"),
                                    color: "green"
                                },
                                link: {
                                    text: n("usagestatus.common.button.recommend"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            }) : f({
                                title: {
                                    key: "usagestatus.common.title.customerstory"
                                },
                                description: "usagestatus.common.body.customerstory",
                                tag: {
                                    text: n("usagestatus.common.tag.customerstory"),
                                    color: "green"
                                },
                                link: {
                                    text: n("usagestatus.common.btn.customerstory"),
                                    href: "".concat(_.a.GUIDE_DOCS_URL, "/bill-usage-usecase")
                                },
                                totalCount: d,
                                maxMemberCount: p
                            });
                            else f({
                                title: {
                                    key: "usagestatus.common.title.unpaid",
                                    values: {
                                        datetime: "".concat(b.invoiceYear, ".").concat(b.invoiceMonth >= 10 ? b.invoiceMonth : "0".concat(b.invoiceMonth))
                                    }
                                },
                                description: "usagestatus.common.body.unpaid",
                                tag: {
                                    text: n("usagestatus.common.tag.moresstg"),
                                    color: "gray"
                                },
                                link: {
                                    text: n("usagestatus.common.btn.overdue"),
                                    menu: "/billing/billing-history"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            });
                            else f({
                                title: {
                                    key: "usagestatus.common.title.overdue"
                                },
                                description: "usagestatus.common.body.overdue2",
                                tag: {
                                    text: n("usagestatus.common.tag.overdue"),
                                    color: "red"
                                },
                                link: {
                                    text: n("usagestatus.common.btn.overdue"),
                                    menu: "/billing/billing-history"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            });
                            else f({
                                title: {
                                    key: "usagestatus.common.title.overdue"
                                },
                                description: "usagestatus.common.body.overdue3",
                                tag: {
                                    text: n("usagestatus.common.tag.overdue"),
                                    color: "red"
                                },
                                link: {
                                    text: n("usagestatus.common.btn.overdue"),
                                    menu: "/billing/billing-history"
                                },
                                totalCount: d,
                                maxMemberCount: p
                            })
                        }
                    }), [e]), r.a.createElement("div", {
                        className: "status_dashboard"
                    }, r.a.createElement("div", {
                        className: "hero"
                    }, r.a.createElement("span", {
                        className: O()("badge", p.tag.color)
                    }, p.tag.text), r.a.createElement("span", {
                        className: "title"
                    }, r.a.createElement(C.a, {
                        i18nKey: p.title.key,
                        values: p.title.values,
                        components: p.title.component
                    })), p.description && r.a.createElement("p", {
                        className: "description"
                    }, "string" == typeof p.description ? r.a.createElement(C.a, {
                        i18nKey: p.description
                    }) : p.description.map((function(t) {
                        return r.a.createElement(C.a, {
                            key: t,
                            i18nKey: t
                        })
                    }))), !u && p.link && r.a.createElement(x.b, {
                        className: "link",
                        onClick: function() {
                            var t, e, n, a;
                            (null === (t = p.link) || void 0 === t ? void 0 : t.menu) && c.push(null === (e = p.link) || void 0 === e ? void 0 : e.menu), (null === (n = p.link) || void 0 === n ? void 0 : n.href) && l.open(null === (a = p.link) || void 0 === a ? void 0 : a.href)
                        }
                    }, p.link.text)), r.a.createElement("div", {
                        className: "summary"
                    }, r.a.createElement("dl", null, r.a.createElement("div", {
                        className: "billing_date"
                    }, r.a.createElement("dt", null, n("usagestatus.common.nextBillingDate")), r.a.createElement("dd", null, b && !u ? r.a.createElement(C.a, {
                        i18nKey: "usagestatus.common.date",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "main_txt"
                        })],
                        values: {
                            datetime: h.toFormat("yyyy.MM.dd"),
                            day: L.d[h.weekday]
                        }
                    }) : "-")), r.a.createElement("div", {
                        className: "est_price"
                    }, r.a.createElement("dt", null, n("usagestatus.common.expectedBill")), r.a.createElement("dd", null, r.a.createElement(x.b, {
                        className: O()("link", {
                            disabled: !b || u
                        }),
                        onClick: function() {
                            return Q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a, r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (b && !u) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            if (1 !== y.day) {
                                                t.next = 5;
                                                break
                                            }
                                            return P({
                                                products: (null == e ? void 0 : e.subscriptions.filter((function(t) {
                                                    return t.status === s.f.ACTIVE
                                                })).map((function(t) {
                                                    var e = t.productId;
                                                    return Object(E.a)(e)
                                                }))) || [],
                                                invoice: void 0
                                            }), t.abrupt("return");
                                        case 5:
                                            if (!(null === (a = null == e ? void 0 : e.invoices) || void 0 === a ? void 0 : a.some((function(t) {
                                                    var e = t.paymentStatus;
                                                    return [s.d.UNPAID, s.d.OVERDUE].includes(e)
                                                })))) {
                                                t.next = 9;
                                                break
                                            }
                                            return t.next = 9, Object(S.c)((function(t, e) {
                                                return {
                                                    type: "alert",
                                                    title: n("usagestatus.common.expectedBill.alert.fin"),
                                                    description: n("usagestatus.common.expectedBill.alert.desc.fin"),
                                                    confirmLabel: n("pay.usagestatus.dashboard.btn.pay"),
                                                    onConfirm: function() {
                                                        c.push("/billing/billing-history")
                                                    },
                                                    onCancel: e
                                                }
                                            }));
                                        case 9:
                                            return t.next = 11, s.g.issueInvoice(s.b.OD_PREVIEW).catch((function() {
                                                return {
                                                    data: {}
                                                }
                                            }));
                                        case 11:
                                            r = t.sent.data, P({
                                                products: (null == e ? void 0 : e.subscriptions.filter((function(t) {
                                                    return t.status === s.f.ACTIVE
                                                })).map((function(t) {
                                                    var e = t.productId;
                                                    return Object(E.a)(e)
                                                }))) || [],
                                                invoice: r
                                            });
                                        case 13:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, n("usagestatus.common.thismonth.viewbtn")))), r.a.createElement("div", {
                        className: "member_number"
                    }, r.a.createElement("dt", null, n("usagestatus.common.member")), r.a.createElement("dd", null, r.a.createElement("strong", {
                        className: "main_txt"
                    }, n("monthly.table.usedAmount.user", {
                        n: Object(k.a)(p.totalCount)
                    }), u && p.maxMemberCount && " / ".concat(n("monthly.table.usedAmount.user", {
                        n: Object(k.a)(p.maxMemberCount)
                    }))), u && p.maxMemberCount && r.a.createElement("span", {
                        className: "sub_txt"
                    }, n("usagestatus.common.memberMaxmember")))), r.a.createElement("div", {
                        className: "cmn_capacity"
                    }, r.a.createElement("dt", null, n("usagestatus.common.sstg")), r.a.createElement("dd", null, r.a.createElement("strong", {
                        className: O()("main_txt", {
                            point_red: !!v && e && (null == e ? void 0 : e.quotaInfo.usedQuota) / (null == e ? void 0 : e.quotaInfo.totalQuota) >= .8
                        })
                    }, v ? r.a.createElement(r.a.Fragment, null, Object(j.b)(null == e ? void 0 : e.quotaInfo.usedQuota), r.a.createElement("span", {
                        className: "total"
                    }, " / ", Object(j.b)(null == e ? void 0 : e.quotaInfo.totalQuota))) : r.a.createElement("span", {
                        className: "total"
                    }, r.a.createElement("em", null, "-"))), " ", !!v && e && (null == e ? void 0 : e.quotaInfo.usedQuota) / (null == e ? void 0 : e.quotaInfo.totalQuota) >= .8 && r.a.createElement(x.c, {
                        showCloseButton: !0,
                        direction: "right_bottom",
                        icon: r.a.createElement(x.b, {
                            className: "ico_warn_tip"
                        })
                    }, r.a.createElement(x.c.Message, null, "".concat(n("usagestatus.common.sstg.tooltip"), " "), r.a.createElement(x.b, {
                        className: "link",
                        onClick: function() {
                            c.push("/billing/apply-product")
                        }
                    }, n("usagestatus.common.sstg.tooltip.shortcut")))), !!v && e && r.a.createElement("span", {
                        className: "sub_txt"
                    }, n("usagestatus.common.sstg.status")))))), N && r.a.createElement(D, {
                        data: N,
                        onClose: function() {
                            P(void 0)
                        }
                    }))
                },
                Y = n(2282),
                q = n(10),
                V = n(217),
                H = n(1781),
                K = n(37);

            function J(t) {
                return (J = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function $(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var a, r, o, u, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = o.call(n)).done) && (c.push(a.value), c.length !== e); s = !0);
                        } catch (t) {
                            i = !0, r = t
                        } finally {
                            try {
                                if (!s && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return X(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? X(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
                return a
            }

            function z(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != J(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(t, e || "default");
                            if ("object" != J(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == J(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var Z = function(t, e, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function u(t) {
                            try {
                                s(a.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function c(t) {
                            try {
                                s(a.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function s(t) {
                            var e;
                            t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
                                t(e)
                            }))).then(u, c)
                        }
                        s((a = a.apply(t, e || [])).next())
                    }))
                },
                tt = (z(F = {}, V.a.lineWorks.productGroupId, "green"), z(F, V.a.aiNote.productGroupId, "green"), F),
                et = function(t) {
                    var e = t.data,
                        n = 33.3 * (e.length <= 3 ? 0 : e.length - 3),
                        o = $(Object(a.useState)(0), 2),
                        u = o[0],
                        c = o[1],
                        s = Object(w.h)(),
                        i = Object(a.useContext)(I.a).checkSuspendedOverDue;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, q.a.t("usagestatus.recommendedOption.title")), r.a.createElement("p", {
                        className: "desc"
                    }, q.a.t("usagestatus.recommendedOption.desc"))), r.a.createElement("div", {
                        className: "option_product_recommend"
                    }, r.a.createElement("div", {
                        className: "card_cover",
                        style: {
                            transform: "translateX(".concat(-u, "%)")
                        }
                    }, e.sort((function(t, e) {
                        var n, a;
                        return (null !== (n = y.a[t.optionProductId]) && void 0 !== n ? n : -1) - (null !== (a = y.a[e.optionProductId]) && void 0 !== a ? a : 0)
                    })).map((function(t) {
                        return r.a.createElement("div", {
                            className: "product_card",
                            key: t.optionProductId
                        }, r.a.createElement("div", {
                            className: "inner_cover"
                        }, r.a.createElement("div", {
                            className: "title_cover"
                        }, r.a.createElement(x.b, {
                            className: O()("title", H.b[t.optionProductId]),
                            onClick: Object(K.a)((function() {
                                return Z(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                i() && s.push({
                                                    pathname: "/billing/apply-product/".concat(t.productGroupId),
                                                    state: {
                                                        productGroupId: t.productGroupId
                                                    }
                                                });
                                            case 1:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }))
                        }, R.a[t.subOptionId])), r.a.createElement("p", {
                            className: "description"
                        }, Object(L.a)(t.subOptionId).map((function(e) {
                            return r.a.createElement(C.a, {
                                key: "".concat(t.subOptionId, "_").concat(e),
                                i18nKey: e
                            })
                        }))), r.a.createElement("span", {
                            className: O()("tag", tt[t.productGroupId])
                        }, R.d[t.productGroupId])))
                    }))), e.length > 3 && r.a.createElement("div", {
                        className: "card_navigation"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: O()("btn_prev_nav", {
                            disabled: u <= 0
                        }),
                        onClick: function() {
                            u > 0 && c((function(t) {
                                return t - 33.3
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, q.a.t("common.prev"))), r.a.createElement("button", {
                        type: "button",
                        className: O()("btn_next_nav", {
                            disabled: u >= n
                        }),
                        onClick: function() {
                            u < n && c((function(t) {
                                return t + 33.3
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, q.a.t("common.next"))))))
                };

            function nt(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var a, r, o, u, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = o.call(n)).done) && (c.push(a.value), c.length !== e); s = !0);
                        } catch (t) {
                            i = !0, r = t
                        } finally {
                            try {
                                if (!s && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return at(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? at(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function at(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
                return a
            }
            var rt = function(t, e, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function u(t) {
                            try {
                                s(a.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function c(t) {
                            try {
                                s(a.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function s(t) {
                            var e;
                            t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
                                t(e)
                            }))).then(u, c)
                        }
                        s((a = a.apply(t, e || [])).next())
                    }))
                },
                ot = function() {
                    var t = Object(o.a)().t,
                        e = Object(i.e)().data,
                        n = e.domainStatusCode,
                        p = e.registerYmdt,
                        f = e.partnership,
                        x = nt(Object(a.useState)(null), 2),
                        N = x[0],
                        O = x[1],
                        C = nt(Object(a.useState)([]), 2),
                        w = C[0],
                        S = C[1],
                        _ = nt(Object(a.useState)([]), 2),
                        A = _[0],
                        k = _[1],
                        j = nt(Object(a.useState)([]), 2),
                        P = j[0],
                        T = j[1],
                        M = nt(Object(a.useState)([]), 2),
                        R = M[0],
                        D = M[1],
                        L = nt(Object(a.useState)([]), 2),
                        G = L[0],
                        U = L[1],
                        F = nt(Object(a.useState)([]), 2),
                        Q = F[0],
                        B = F[1],
                        q = nt(Object(a.useState)([]), 2),
                        V = q[0],
                        H = q[1],
                        K = nt(Object(a.useState)(!1), 2),
                        J = K[0],
                        $ = K[1],
                        X = n === c.e.WAIT,
                        z = c.e.WITHDRAW_STANDBY === n,
                        Z = function() {
                            return rt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var e, n, a, r, o, c, i, m, h, I, x, N, C, w;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, U([]), T([]), B([]), D([]), l.a.show(), t.t0 = Promise, t.t1 = s.g.getCustomer(), t.t2 = s.g.getShareStorage(), t.t3 = u.f.getUserCount(), t.t4 = s.g.getProductGroups(), t.next = 13, s.g.getSubscriptions();
                                        case 13:
                                            return t.t5 = t.sent.data.subscriptions, t.next = 16, s.g.getCustomerOrders();
                                        case 16:
                                            return t.t6 = t.sent.data.customerOrders, t.next = 19, v.c.getWithdrawalStandBy().then((function(t) {
                                                return t.data
                                            })).catch((function() {}));
                                        case 19:
                                            return t.t7 = t.sent, t.t8 = [t.t1, t.t2, t.t3, t.t4, t.t5, t.t6, t.t7], t.next = 23, t.t0.all.call(t.t0, t.t8);
                                        case 23:
                                            return e = t.sent, n = nt(e, 7), a = n[0].data, r = n[1].data, o = n[2].data, c = o.totalCount, i = o.deletedCount, m = n[3], h = n[4], I = n[5], x = n[6], t.next = 36, Promise.all(h.map((function(t) {
                                                return rt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    var n, a, r, o, u, c, i;
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return e.next = 2, s.g.getRenewal(t.subscriptionId).catch((function() {
                                                                    return {
                                                                        data: void 0
                                                                    }
                                                                }));
                                                            case 2:
                                                                return n = e.sent.data, e.next = 5, s.g.getOptionProducts(t.subscriptionId);
                                                            case 5:
                                                                return a = e.sent, r = [], a.forEach((function(e) {
                                                                    return rt(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                                        return regeneratorRuntime.wrap((function(n) {
                                                                            for (;;) switch (n.prev = n.next) {
                                                                                case 0:
                                                                                    return n.t0 = r, n.next = 3, s.g.getOptionProductRenewal(t.subscriptionId, e.optionProductId);
                                                                                case 3:
                                                                                    n.t1 = n.sent.data, n.t0.push.call(n.t0, n.t1);
                                                                                case 5:
                                                                                case "end":
                                                                                    return n.stop()
                                                                            }
                                                                        }), n)
                                                                    })))
                                                                })), e.next = 10, Promise.all(a.map((function(t) {
                                                                    return rt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                                        var n;
                                                                        return regeneratorRuntime.wrap((function(e) {
                                                                            for (;;) switch (e.prev = e.next) {
                                                                                case 0:
                                                                                    if (t.optionProductId !== d.d.TRANSITION_TIME_ADD_TYPE1_MONTHLY) {
                                                                                        e.next = 5;
                                                                                        break
                                                                                    }
                                                                                    return e.next = 3, s.g.getLastOptionProductUsages(t.optionProductId);
                                                                                case 3:
                                                                                    return n = e.sent, e.abrupt("return", Object.assign(Object.assign({}, t), {
                                                                                        lastUsage: n
                                                                                    }));
                                                                                case 5:
                                                                                    return e.abrupt("return", t);
                                                                                case 6:
                                                                                case "end":
                                                                                    return e.stop()
                                                                            }
                                                                        }), e)
                                                                    })))
                                                                })));
                                                            case 10:
                                                                return o = e.sent, e.next = 13, s.g.getSubscriptionOrder(t.subscriptionId).catch((function() {}));
                                                            case 13:
                                                                return u = e.sent, e.next = 16, b.h.getLicenseUserCount(t.productId);
                                                            case 16:
                                                                return c = e.sent.totalCount, e.next = 19, b.h.getLicenseUserCount(t.productId);
                                                            case 19:
                                                                return i = e.sent.totalCount, e.abrupt("return", {
                                                                    productId: t.productId,
                                                                    renewal: n,
                                                                    optionProducts: o,
                                                                    optionProductRenewals: r,
                                                                    subscriptionOrders: null == u ? void 0 : u.data,
                                                                    licenseCount: c,
                                                                    assignedLicenseCount: i
                                                                });
                                                            case 21:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            })));
                                        case 36:
                                            if (N = t.sent, t.t9 = O, t.t10 = null == a ? void 0 : a.status, t.t11 = x, f) {
                                                t.next = 46;
                                                break
                                            }
                                            return t.next = 43, s.g.getInvoices((_ = 1, A = void 0, {
                                                year: (A = g.DateTime.local().minus({
                                                    month: _
                                                })).year,
                                                month: A.month
                                            }));
                                        case 43:
                                            t.t12 = t.sent.data.invoices, t.next = 47;
                                            break;
                                        case 46:
                                            t.t12 = void 0;
                                        case 47:
                                            if (t.t13 = t.t12, f) {
                                                t.next = 54;
                                                break
                                            }
                                            return t.next = 51, s.g.getOverdueCount();
                                        case 51:
                                            t.t14 = t.sent, t.next = 55;
                                            break;
                                        case 54:
                                            t.t14 = void 0;
                                        case 55:
                                            t.t15 = t.t14, t.t16 = p, t.t17 = h, t.t18 = N.reduce((function(t, e) {
                                                return t.concat(e.optionProducts)
                                            }), []), t.t19 = N.reduce((function(t, e) {
                                                return e.renewal ? t.concat(e.renewal) : t
                                            }), []), t.t20 = {
                                                totalQuota: r.totalQuota,
                                                usedQuota: r.usedQuota
                                            }, t.t21 = c - i, t.t22 = a.maxMemberCount, t.t23 = {
                                                status: t.t10,
                                                withdrawlStandBy: t.t11,
                                                invoices: t.t13,
                                                overdueCount: t.t15,
                                                registerYmdt: t.t16,
                                                subscriptions: t.t17,
                                                optionProducts: t.t18,
                                                renewals: t.t19,
                                                quotaInfo: t.t20,
                                                totalCount: t.t21,
                                                maxMemberCount: t.t22
                                            }, (0, t.t9)(t.t23), S(N), k(h), 0 === N.length ? (C = I.filter((function(t) {
                                                return t.type === s.a.APPLY
                                            })).map((function(t) {
                                                return Object(E.a)(t.productId)
                                            })), w = m.filter((function(t) {
                                                return "DELETED" === t.productStatus && !C.includes(t.productGroupId) && t.productGroupId !== d.e.NOTE_AI
                                            })).map((function(t) {
                                                return t.productGroupId
                                            })), H(w)) : m.forEach((function(t) {
                                                return rt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    var n, a;
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return s.g.getProductList(t.productGroupId).then((function(t) {
                                                                    T((function(e) {
                                                                        return e.concat(t.data.products.filter((function(t) {
                                                                            var e = t.productId;
                                                                            return !Object(y.g)(e)
                                                                        })))
                                                                    }))
                                                                })), e.next = 3, s.g.getOptionProductOrders(t.productGroupId);
                                                            case 3:
                                                                n = e.sent.optionProductOrders, U((function(t) {
                                                                    return t.concat(n)
                                                                })), a = n.filter((function(t) {
                                                                    return t.type === s.c.APPLY
                                                                })).map((function(t) {
                                                                    return t.optionProductId
                                                                })), "USING" === t.productStatus && s.g.getOptionProductDetails(t.productGroupId).then((function(t) {
                                                                    D((function(e) {
                                                                        return e.concat(t.filter((function(t) {
                                                                            var e = t.subOptionId;
                                                                            return Object.values(d.g).includes(e)
                                                                        })))
                                                                    }));
                                                                    var e = t.filter((function(e) {
                                                                        return t.filter((function(t) {
                                                                            return t.optionProductId === e.optionProductId
                                                                        })).every((function(t) {
                                                                            return "USING" !== t.productStatus
                                                                        })) && e.availableProductIds.some((function(t) {
                                                                            return h.some((function(e) {
                                                                                return e.productId === t && e.status === s.f.ACTIVE
                                                                            }))
                                                                        }))
                                                                    })).reduce((function(t, e) {
                                                                        return t.some((function(t) {
                                                                            return t.optionProductId === e.optionProductId
                                                                        })) || t.push(e), t
                                                                    }), []);
                                                                    B((function(t) {
                                                                        return t.concat(e.filter((function(t) {
                                                                            var e = t.optionProductId;
                                                                            return !a.includes(e)
                                                                        })))
                                                                    }))
                                                                }));
                                                            case 7:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            }));
                                        case 68:
                                            return t.prev = 68, $(!0), l.a.hide(), t.finish(68);
                                        case 72:
                                        case "end":
                                            return t.stop()
                                    }
                                    var _, A
                                }), t, null, [
                                    [0, , 68, 72]
                                ])
                            })))
                        };
                    return Object(a.useLayoutEffect)((function() {
                        Z()
                    }), []), r.a.createElement(I.b, null, r.a.createElement(m.c, {
                        breadcrumbs: [{
                            label: t("gnb.purchase_billing")
                        }]
                    }, r.a.createElement(m.b, {
                        className: "upgrade",
                        title: t("lnb.purchase.usagestatus"),
                        guide: "/bill-usage-qm"
                    }, J && r.a.createElement("div", {
                        className: "contents_body"
                    }, r.a.createElement(W, {
                        data: N
                    }), r.a.createElement(Y.a, {
                        data: w,
                        products: P,
                        optionProductDetails: R,
                        subscriptions: A,
                        optionProductOrders: G,
                        onRefresh: function(t) {
                            return t ? window.location.reload() : Z()
                        },
                        isPartnerClient: f,
                        disableBtn: X || z
                    }), !f && Q.length > 0 && r.a.createElement(et, {
                        data: Q
                    }), !f && V.length > 0 && r.a.createElement(h.a, {
                        title: t("main.product.free.tit"),
                        data: V
                    })))))
                };

            function ut(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var a, r, o, u, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = o.call(n)).done) && (c.push(a.value), c.length !== e); s = !0);
                        } catch (t) {
                            i = !0, r = t
                        } finally {
                            try {
                                if (!s && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return ct(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ct(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ct(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
                return a
            }
            var st, it, lt = function(t) {
                    var e = t.data,
                        n = Object(o.a)().t,
                        u = Object(w.h)(),
                        c = Object(A.b)(),
                        i = ut(Object(a.useState)({
                            title: {
                                key: ""
                            },
                            tag: {
                                text: "",
                                color: "green"
                            },
                            totalCount: 0
                        }), 2),
                        l = i[0],
                        m = i[1],
                        d = null == e ? void 0 : e.subscriptions.some((function(t) {
                            return [V.a.core.productGroupId, V.a.drive.productGroupId, V.a.approval.productGroupId].includes(Object(E.a)(t.productId)) && t.status === s.f.ACTIVE
                        }));
                    return Object(a.useLayoutEffect)((function() {
                        if (e) {
                            var t = e.status,
                                a = e.registerYmdt,
                                o = e.subscriptions,
                                u = e.quotaInfo,
                                c = e.totalCount;
                            "SUSPENDED_OVERDUE" === t ? m({
                                title: {
                                    key: "usagestatus.common.title.overdue"
                                },
                                description: "usagestatus.common.body.overdue",
                                tag: {
                                    text: n("usagestatus.common.tag.overdue"),
                                    color: "red"
                                },
                                link: {
                                    text: n("usagestatus.common.btn.overdue"),
                                    href: "".concat(_.a.NCP_CLOUD_URL, "/mypage/status/usage")
                                },
                                totalCount: c
                            }) : Math.ceil(g.DateTime.now().diff(g.DateTime.fromFormat(a, "yyyy-MM-dd hh:mm:ss")).as("days")) <= 30 ? m({
                                title: {
                                    key: "usagestatus.common.title.welcome",
                                    component: [r.a.createElement("strong", null)]
                                },
                                description: "usagestatus.common.body.welcome",
                                tag: {
                                    text: n("usagestatus.common.tag.welcome"),
                                    color: "green"
                                },
                                link: {
                                    text: n("usagestatus.common.button.welcome"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: c
                            }) : o.some((function(t) {
                                return t.status === s.f.SUSPENDED_TRIALEND
                            })) ? m({
                                title: {
                                    key: "usagestatus.common.title.trialExpired"
                                },
                                description: "usagestatus.common.body.trialExpired",
                                tag: {
                                    text: n("usagestatus.common.tag.trialExpired"),
                                    color: "red"
                                },
                                totalCount: c
                            }) : u.usedQuota / u.totalQuota >= .8 ? m({
                                title: {
                                    key: "usagestatus.common.title.moresstg"
                                },
                                description: "usagestatus.common.body.moresstg",
                                tag: {
                                    text: n("usagestatus.common.tag.moresstg"),
                                    color: "gray"
                                },
                                link: {
                                    text: n("usagestatus.common.button.moresstg"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: c
                            }) : o.every((function(t) {
                                return "MONTHLY" !== t.plan && "ANNUAL" !== t.plan
                            })) ? m({
                                title: {
                                    key: "usagestatus.common.title.recommend"
                                },
                                tag: {
                                    text: n("usagestatus.common.tag.recommend"),
                                    color: "green"
                                },
                                link: {
                                    text: n("usagestatus.common.button.recommend"),
                                    menu: "/billing/apply-product"
                                },
                                totalCount: c
                            }) : m({
                                title: {
                                    key: "usagestatus.common.title.customerstory"
                                },
                                description: "usagestatus.common.body.customerstory",
                                tag: {
                                    text: n("usagestatus.common.tag.customerstory"),
                                    color: "green"
                                },
                                link: {
                                    text: n("usagestatus.common.btn.customerstory"),
                                    href: M.a.ENT_LINE_TAIWAN ? "https://line-works.com/tw/cases/" : "".concat(_.a.COPYRIGHT_URL, "/cases")
                                },
                                totalCount: c
                            })
                        }
                    }), [e]), r.a.createElement("div", {
                        className: "status_dashboard"
                    }, r.a.createElement("div", {
                        className: "hero"
                    }, r.a.createElement("span", {
                        className: O()("badge", l.tag.color)
                    }, l.tag.text), r.a.createElement("span", {
                        className: "title"
                    }, r.a.createElement(C.a, {
                        i18nKey: l.title.key,
                        components: l.title.component
                    })), l.description && r.a.createElement("p", {
                        className: "description"
                    }, r.a.createElement(C.a, {
                        i18nKey: l.description
                    })), l.link && r.a.createElement(x.b, {
                        className: "link",
                        onClick: function() {
                            var t, e, n, a;
                            (null === (t = l.link) || void 0 === t ? void 0 : t.menu) && u.push(null === (e = l.link) || void 0 === e ? void 0 : e.menu), (null === (n = l.link) || void 0 === n ? void 0 : n.href) && c.open(null === (a = l.link) || void 0 === a ? void 0 : a.href)
                        }
                    }, l.link.text)), r.a.createElement("div", {
                        className: "summary"
                    }, r.a.createElement("dl", null, r.a.createElement("div", {
                        className: "est_price"
                    }, r.a.createElement("dt", null, n("usagestatus.common.thismonth")), r.a.createElement("dd", null, r.a.createElement(x.b, {
                        className: "link",
                        onClick: function() {
                            return c.open("".concat(_.a.NCP_CLOUD_URL, "/mypage/status/usage"))
                        }
                    }, n("usagestatus.common.thismonth.viewbtn")))), r.a.createElement("div", {
                        className: "member_number"
                    }, r.a.createElement("dt", null, n("usagestatus.common.member")), r.a.createElement("dd", null, r.a.createElement("strong", {
                        className: "main_txt"
                    }, "".concat(Object(k.a)(l.totalCount), " ").concat(n("purchase.products.panel.numInput"))))), r.a.createElement("div", {
                        className: "cmn_capacity"
                    }, r.a.createElement("dt", null, n("usagestatus.common.sstg")), r.a.createElement("dd", null, r.a.createElement("strong", {
                        className: O()("main_txt", {
                            point_red: e && (null == e ? void 0 : e.quotaInfo.usedQuota) / (null == e ? void 0 : e.quotaInfo.totalQuota) >= .8
                        })
                    }, d ? r.a.createElement(r.a.Fragment, null, Object(j.b)(null == e ? void 0 : e.quotaInfo.usedQuota), r.a.createElement("span", {
                        className: "total"
                    }, " / ", Object(j.b)(null == e ? void 0 : e.quotaInfo.totalQuota))) : r.a.createElement("span", {
                        className: "total"
                    }, r.a.createElement("em", null, "-"))), " ", e && (null == e ? void 0 : e.quotaInfo.usedQuota) / (null == e ? void 0 : e.quotaInfo.totalQuota) >= .8 && r.a.createElement(x.c, {
                        showCloseButton: !0,
                        direction: "right_bottom",
                        icon: r.a.createElement(x.b, {
                            className: "ico_warn_tip"
                        })
                    }, r.a.createElement(x.c.Message, null, "".concat(n("usagestatus.common.sstg.tooltip"), " "), r.a.createElement(x.b, {
                        className: "link",
                        onClick: function() {
                            u.push("/billing/apply-product")
                        }
                    }, n("usagestatus.common.sstg.tooltip.shortcut")))), d && r.a.createElement("span", {
                        className: "sub_txt"
                    }, n("usagestatus.common.sstg.status")))))))
                },
                mt = n(2280),
                dt = n(1747);

            function pt(t) {
                return (pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function ft(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var a, r, o, u, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = o.call(n)).done) && (c.push(a.value), c.length !== e); s = !0);
                        } catch (t) {
                            i = !0, r = t
                        } finally {
                            try {
                                if (!s && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return gt(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? gt(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function gt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
                return a
            }

            function bt(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != pt(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(t, e || "default");
                            if ("object" != pt(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == pt(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }
            var vt = function(t, e, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function u(t) {
                            try {
                                s(a.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function c(t) {
                            try {
                                s(a.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function s(t) {
                            var e;
                            t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
                                t(e)
                            }))).then(u, c)
                        }
                        s((a = a.apply(t, e || [])).next())
                    }))
                },
                yt = (bt(st = {}, d.d.ACV5, ["purchase.products.collabo.mailArchiving.desc"]), bt(st, d.d.ACV4, ["purchase.products.collabo.msgArchiving.desc"]), bt(st, d.d.OCE1, ["purchase.products.drive.coEdit.desc"]), bt(st, d.d.OCE2, ["purchase.products.drive.coEdit.desc"]), bt(st, d.d.RECORDING_TRANS_SUMMARY_ONCE_CHARGE, ["clovanote.option.recommend.desc1", "clovanote.option.recommend.desc2"]), bt(st, d.d.RECORDING_TRANS_SUMMARY_MONTHLY_CHARGE, ["clovanote.option.recommend.desc1", "clovanote.option.recommend.desc2"]), bt(st, d.d.TXI, ["purchase.products.support.eTaxInvoice.desc"]), bt(st, d.d.PLG, ["purchase.products.support.pledge.desc"]), bt(st, d.d.RSV, ["purchase.products.support.reserv.desc"]), bt(st, d.d.COC, ["purchase.products.support.corpCardLinkage.desc"]), st),
                Et = (bt(it = {}, V.a.core.productGroupId, "green"), bt(it, V.a.drive.productGroupId, "blue"), bt(it, V.a.clovaNote.productGroupId, "green"), bt(it, V.a.approval.productGroupId, "cyan"), bt(it, V.a.finance.productGroupId, "yellow"), it),
                ht = function(t) {
                    var e = t.data,
                        n = 33.3 * (e.length <= 3 ? 0 : e.length - 3),
                        u = ft(Object(a.useState)(0), 2),
                        c = u[0],
                        s = u[1],
                        i = Object(w.h)(),
                        l = Object(o.a)().t,
                        m = Object(a.useContext)(p.a),
                        f = m.checkSuspendedOverDue,
                        g = m.checkDomainStatus,
                        b = Object(dt.j)();
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, l("usagestatus.recommendedOption.title")), r.a.createElement("p", {
                        className: "desc"
                    }, l("usagestatus.recommendedOption.desc"))), r.a.createElement("div", {
                        className: "option_product_recommend"
                    }, r.a.createElement("div", {
                        className: "card_cover",
                        style: {
                            transform: "translateX(".concat(-c, "%)")
                        }
                    }, e.sort((function(t, e) {
                        var n, a;
                        return (null !== (n = y.a[t.optionProductId]) && void 0 !== n ? n : -1) - (null !== (a = y.a[e.optionProductId]) && void 0 !== a ? a : 0)
                    })).map((function(t) {
                        var e;
                        return r.a.createElement("div", {
                            className: "product_card",
                            key: t.optionProductId
                        }, r.a.createElement("div", {
                            className: "inner_cover"
                        }, r.a.createElement("div", {
                            className: "title_cover"
                        }, r.a.createElement(x.b, {
                            className: O()("title", H.b[t.optionProductId]),
                            onClick: Object(K.a)((function() {
                                return vt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, f();
                                            case 2:
                                                if (e.t0 = e.sent, !e.t0) {
                                                    e.next = 5;
                                                    break
                                                }
                                                e.t0 = g();
                                            case 5:
                                                if (!e.t0) {
                                                    e.next = 10;
                                                    break
                                                }
                                                return e.next = 8, b();
                                            case 8:
                                                e.sent && i.push({
                                                    pathname: "/billing/apply-product/".concat(t.productGroupId),
                                                    state: {
                                                        productGroupId: t.productGroupId
                                                    }
                                                });
                                            case 10:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }))
                        }, R.a[t.subOptionId]), [d.d.OCE1, d.d.OCE2, d.d.COC].includes(t.optionProductId) && r.a.createElement(x.c, null, r.a.createElement(x.c.Message, null, t.optionProductId === d.d.OCE1 && l("purchase.products.drive.coEdit.tooltip"), t.optionProductId === d.d.OCE2 && l("purchase.products.drive.coEdit.tooltip"), t.optionProductId === d.d.COC && l("purchase.products.support.corpCardLinkage.tooltip")))), r.a.createElement("p", {
                            className: "description"
                        }, null === (e = yt[t.optionProductId]) || void 0 === e ? void 0 : e.map((function(t, e) {
                            return r.a.createElement(a.Fragment, {
                                key: "desc".concat(e)
                            }, l(t), r.a.createElement("br", null))
                        }))), r.a.createElement("span", {
                            className: O()("tag", Et[t.productGroupId])
                        }, R.d[t.productGroupId])))
                    }))), e.length > 3 && r.a.createElement("div", {
                        className: "card_navigation"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: O()("btn_prev_nav", {
                            disabled: c <= 0
                        }),
                        onClick: function() {
                            c > 0 && s((function(t) {
                                return t - 33.3
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, l("common.prev"))), r.a.createElement("button", {
                        type: "button",
                        className: O()("btn_next_nav", {
                            disabled: c >= n
                        }),
                        onClick: function() {
                            c < n && s((function(t) {
                                return t + 33.3
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, l("common.next"))))))
                };

            function It(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var a, r, o, u, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (a = o.call(n)).done) && (c.push(a.value), c.length !== e); s = !0);
                        } catch (t) {
                            i = !0, r = t
                        } finally {
                            try {
                                if (!s && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return xt(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xt(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xt(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
                return a
            }
            var Nt = function(t, e, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function u(t) {
                            try {
                                s(a.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function c(t) {
                            try {
                                s(a.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function s(t) {
                            var e;
                            t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
                                t(e)
                            }))).then(u, c)
                        }
                        s((a = a.apply(t, e || [])).next())
                    }))
                },
                Ot = [d.g.ACV500, d.g.ACV400, d.g.PLG00, d.g.RSV00, d.g.COC00],
                Ct = function() {
                    var t = Object(o.a)().t,
                        e = Object(i.e)().data,
                        n = e.domainStatusCode,
                        g = e.registerYmdt,
                        b = e.partnership,
                        v = It(Object(a.useState)(null), 2),
                        y = v[0],
                        E = v[1],
                        h = It(Object(a.useState)([]), 2),
                        I = h[0],
                        x = h[1],
                        N = It(Object(a.useState)([]), 2),
                        O = N[0],
                        C = N[1],
                        w = It(Object(a.useState)([]), 2),
                        S = w[0],
                        _ = w[1],
                        A = It(Object(a.useState)([]), 2),
                        k = A[0],
                        j = A[1],
                        P = It(Object(a.useState)([]), 2),
                        T = P[0],
                        M = P[1],
                        R = It(Object(a.useState)([]), 2),
                        D = R[0],
                        L = R[1],
                        G = It(Object(a.useState)(!1), 2),
                        U = G[0],
                        F = G[1],
                        Q = n === c.e.WAIT,
                        B = function() {
                            return Nt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var e, n, a, r, o, c, i, m, p, f, b;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, j([]), _([]), M([]), l.a.show(), t.t0 = Promise, t.t1 = s.g.getCustomer(), t.next = 9, s.g.getSubscriptions();
                                        case 9:
                                            return t.t2 = t.sent.data.subscriptions.filter((function(t) {
                                                return ![d.f.WLS_STD, d.f.WLS_T].includes(t.productId)
                                            })), t.t3 = s.g.getShareStorage(), t.t4 = u.f.getUserCount(), t.t5 = [t.t1, t.t2, t.t3, t.t4], t.next = 15, t.t0.all.call(t.t0, t.t5);
                                        case 15:
                                            return e = t.sent, n = It(e, 4), a = n[0].data, r = n[1], o = n[2].data, c = n[3].data, i = c.totalCount, m = c.deletedCount, E({
                                                status: null == a ? void 0 : a.status,
                                                registerYmdt: g,
                                                subscriptions: r,
                                                quotaInfo: {
                                                    totalQuota: o.totalQuota,
                                                    usedQuota: o.usedQuota
                                                },
                                                totalCount: i - m
                                            }), t.next = 26, s.g.getProductGroups();
                                        case 26:
                                            return p = t.sent.filter((function(t) {
                                                return t.productGroupId !== d.e.WHALESPACE
                                            })), t.next = 29, Promise.all(r.map((function(t) {
                                                return Nt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    var n, a, r;
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return e.next = 2, s.g.getRenewal(t.subscriptionId).catch((function() {
                                                                    return {
                                                                        data: void 0
                                                                    }
                                                                }));
                                                            case 2:
                                                                return n = e.sent.data, e.next = 5, s.g.getOptionProducts(t.subscriptionId);
                                                            case 5:
                                                                return a = e.sent, e.next = 8, s.g.getSubscriptionOrder(t.subscriptionId).catch((function() {}));
                                                            case 8:
                                                                return r = e.sent, e.abrupt("return", {
                                                                    productId: t.productId,
                                                                    renewal: n,
                                                                    optionProducts: a,
                                                                    subscriptionOrders: null == r ? void 0 : r.data
                                                                });
                                                            case 10:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))
                                            })));
                                        case 29:
                                            f = t.sent, x(f), C(r), 0 === f.length ? (b = p.filter((function(t) {
                                                return "DELETED" === t.productStatus
                                            })).map((function(t) {
                                                return t.productGroupId
                                            })), L(b)) : p.forEach((function(t) {
                                                s.g.getProductList(t.productGroupId).then((function(t) {
                                                    _((function(e) {
                                                        return e.concat(t.data.products)
                                                    }))
                                                })), s.g.getOptionProductOrders(t.productGroupId).then((function(t) {
                                                    j((function(e) {
                                                        return e.concat(t.optionProductOrders)
                                                    }))
                                                })), "USING" === t.productStatus && s.g.getOptionProductDetails(t.productGroupId).then((function(t) {
                                                    var e = t.filter((function(t) {
                                                            return "USING" === t.productStatus && Ot.includes(t.subOptionId)
                                                        })).map((function(t) {
                                                            return t.optionProductId
                                                        })),
                                                        n = t.filter((function(t) {
                                                            return "USING" !== t.productStatus && t.availableProductIds.some((function(t) {
                                                                return r.some((function(e) {
                                                                    var n = e.productId,
                                                                        a = e.status;
                                                                    return n !== d.f.CNT_ENT && n === t && a === s.f.ACTIVE
                                                                }))
                                                            })) && !e.includes(t.optionProductId) && !Ot.includes(t.subOptionId)
                                                        }));
                                                    M((function(t) {
                                                        return t.concat(n)
                                                    }))
                                                }))
                                            }));
                                        case 33:
                                            return t.prev = 33, F(!0), l.a.hide(), t.finish(33);
                                        case 37:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, , 33, 37]
                                ])
                            })))
                        };
                    return Object(a.useLayoutEffect)((function() {
                        B()
                    }), []), r.a.createElement(p.b, null, r.a.createElement(m.c, {
                        breadcrumbs: [{
                            label: t("gnb.purchase_billing")
                        }]
                    }, r.a.createElement(m.b, {
                        className: "upgrade",
                        title: t("lnb.purchase.usagestatus"),
                        guide: "/purchase-management/usage-status/"
                    }, U && r.a.createElement("div", {
                        className: "contents_body"
                    }, r.a.createElement(lt, {
                        data: y
                    }), r.a.createElement(mt.a, {
                        data: I,
                        products: S,
                        subscriptions: O,
                        optionProductOrders: k,
                        onRefresh: function(t) {
                            return t ? window.location.reload() : B()
                        },
                        isPartnerClient: b,
                        notFinishedDomainOwnershipCheck: Q
                    }), !b && T.length > 0 && r.a.createElement(ht, {
                        data: T
                    }), !b && D.length > 0 && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, t("main.product.free.tit"))), r.a.createElement(f.a, {
                        data: D
                    }))))))
                };
            e.default = function() {
                return "jp" === Object(i.e)().data.region ? r.a.createElement(ot, null) : r.a.createElement(Ct, null)
            }
        }
    }
]);
//# sourceMappingURL=1321.403e2ae271fa56490a4f.js.map