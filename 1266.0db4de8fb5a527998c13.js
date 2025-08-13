(window.webpackJsonp = window.webpackJsonp || []).push([
    [1266], {
        2174: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return m
            }));
            var n = a(0),
                l = a(7),
                r = a.n(l),
                i = a(140);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = r.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var s = i.DateTime.local();

            function m(e) {
                var t = e.startYear,
                    a = void 0 === t ? s.year : t,
                    l = e.startMonth,
                    i = void 0 === l ? s.month : l,
                    o = e.endYear,
                    m = void 0 === o ? s.year : o,
                    u = e.endMonth,
                    d = void 0 === u ? s.month : u,
                    p = e.initialSelectedYear,
                    y = void 0 === p ? s.year : p,
                    b = e.initialSelectedMonth,
                    v = void 0 === b ? s.month : b,
                    h = e.descendingOrder,
                    f = void 0 !== h && h,
                    E = c(Object(n.useState)(y), 2),
                    g = E[0],
                    _ = E[1],
                    N = c(Object(n.useState)(v), 2),
                    w = N[0],
                    A = N[1],
                    O = Object(n.useMemo)((function() {
                        return f ? r.a.range(m, a - 1, -1) : r.a.range(a, m + 1)
                    }), [f, a, m]),
                    j = Object(n.useMemo)((function() {
                        return g === a ? i : 1
                    }), [g, a, i]),
                    I = Object(n.useMemo)((function() {
                        return g === m ? d : 12
                    }), [g, m, d]),
                    S = Object(n.useMemo)((function() {
                        return f ? r.a.range(I, j - 1, -1) : r.a.range(j, I + 1)
                    }), [f, j, I]);
                return Object(n.useEffect)((function() {
                    var e = S[0],
                        t = S[S.length - 1];
                    f ? (e < w && A(e), t > w && A(t)) : (e > w && A(e), t < w && A(t))
                }), [g]), {
                    selectedYear: g,
                    selectedMonth: w,
                    setSelectedYear: _,
                    setSelectedMonth: A,
                    yearOptions: O,
                    monthOptions: S
                }
            }
        },
        2175: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return i
            }));
            var n = a(0),
                l = a(176),
                r = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(l, r) {
                        function i(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                r(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(n.throw(e))
                            } catch (e) {
                                r(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? l(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                };

            function i() {
                var e = this,
                    t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    a = t.limit,
                    i = void 0 === a ? 18e5 : a,
                    c = t.interval,
                    o = void 0 === c ? 1e3 : c,
                    s = Object(n.useRef)(),
                    m = Object(n.useRef)(),
                    u = Object(n.useRef)();
                Object(n.useEffect)((function() {
                    return function() {
                        clearTimeout(s.current), clearInterval(m.current)
                    }
                }), []);
                var d = function(t) {
                    m.current = window.setInterval((function() {
                        return r(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var a, n, r, i, c, o, d, p, y, b;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, l.c.getInvoice(t);
                                    case 2:
                                        if (n = e.sent, r = n.data, i = null === (a = u.current) || void 0 === a ? void 0 : a.paymentStatus, c = r.paymentStatus, u.current = r, i !== c && c === l.a.PAID) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 9:
                                        if (clearTimeout(s.current), clearTimeout(m.current), c === l.a.PAID) {
                                            e.next = 13;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 13:
                                        return e.next = 15, l.c.getPaymentHistory(t);
                                    case 15:
                                        o = e.sent, d = o.data, p = d.paymentAmount, y = d.paymentYmdt, b = d.paymentMethod, window.postMessage({
                                            from: "WORKS_PAY_PAYMENT",
                                            paymentAmount: p,
                                            paymentYmdt: y,
                                            paymentMethod: b
                                        }, "*");
                                    case 19:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), o), s.current = window.setTimeout((function() {
                        clearInterval(m.current)
                    }), i)
                };
                return d
            }
        },
        2613: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return B
            }));
            var n, l = a(0),
                r = a.n(l),
                i = a(214),
                c = a(7),
                o = a.n(c),
                s = a(140),
                m = a(45),
                u = a(139),
                d = a(1692),
                p = a(28),
                y = a(29),
                b = a(69),
                v = a(6),
                h = a(15),
                f = a(25),
                E = a(1693),
                g = a(84),
                _ = a(2174),
                N = a(1704),
                w = a(2175),
                A = a(21),
                O = a.n(A),
                j = v.a.GUIDE_DOCS_URL,
                I = function(e) {
                    var t = e.className,
                        a = e.paymentStatus,
                        n = Object(u.a)().t;
                    return r.a.createElement("ul", {
                        className: O()("lw_note_list", t)
                    }, !y.a.ENT_LINE_TAIWAN && r.a.createElement("li", null, n("pay.billinghistory.other.credit_jp")), r.a.createElement("li", null, n("pay.billinghistory.other.regularex")), ["UNPAID", "OVERDUE"].includes(a) && r.a.createElement("li", null, n("pay.billinghistory.other.overduepay")), r.a.createElement("li", null, r.a.createElement(d.a, {
                        i18nKey: "pay.billinghistory.other.clickhelp",
                        components: [r.a.createElement(g.a, {
                            key: "0",
                            className: "link",
                            href: "".concat(j, "/bill-manage-qm")
                        })]
                    })))
                },
                S = a(1700),
                T = a(1707),
                M = a(145);

            function P(e) {
                return n[e] || ""
            }

            function D(e) {
                if (!e) return "-";
                return Object(M.b)("main.plan.monthlybill.jp", {
                    n: Object(N.a)(e),
                    context: y.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                })
            }! function(e) {
                e[e.January = 1] = "January", e[e.February = 2] = "February", e[e.March = 3] = "March", e[e.April = 4] = "April", e[e.May = 5] = "May", e[e.June = 6] = "June", e[e.July = 7] = "July", e[e.August = 8] = "August", e[e.September = 9] = "September", e[e.October = 10] = "October", e[e.November = 11] = "November", e[e.December = 12] = "December"
            }(n || (n = {}));
            var x = a(2219),
                Y = function(e) {
                    var t = e.invoice,
                        a = e.invoiceDetail,
                        n = Object(u.a)().t;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("ul", {
                        className: "billing_list"
                    }, r.a.createElement(x.b, {
                        title: r.a.createElement("strong", null, n("billing_serviceCharge")),
                        price: D(t.useAmount),
                        tooltip: r.a.createElement(d.a, {
                            i18nKey: "billing_serviceCharge_tooltip"
                        }),
                        subItems: t.useAmount && 0 !== t.useAmount && a.subTotalItems ? a.subTotalItems.filter((function(e) {
                            return "PRODUCT" === e.subTotalType
                        })).map((function(e) {
                            var t = e.itemGroupId,
                                a = e.subTotalAmount;
                            return {
                                title: T.d[t],
                                price: D(a)
                            }
                        })) : []
                    }), r.a.createElement(x.b, {
                        title: r.a.createElement("strong", null, r.a.createElement(d.a, {
                            i18nKey: "billing_optionPlus",
                            components: [r.a.createElement("span", {
                                className: "point_green"
                            })]
                        })),
                        price: D(t.optionPlusUseAmount),
                        tooltip: n("partnerjoin.optionplus.desc4"),
                        subItems: []
                    }), !!t.penaltyAmount && r.a.createElement(x.b, {
                        title: r.a.createElement("strong", null, n("billing_penalty")),
                        price: D(t.penaltyAmount),
                        subItems: t.penaltyAmount && 0 !== t.penaltyAmount && a.subTotalItems ? a.subTotalItems.filter((function(e) {
                            var t = e.subTotalType,
                                a = e.subTotalAmount;
                            return "OPTION_PLUS" !== t && a > 0
                        })).map((function(e) {
                            var t = e.itemGroupId,
                                a = e.subTotalPenaltyAmount;
                            return {
                                title: n("billing_penalty_detail", {
                                    productName: T.d[t]
                                }),
                                price: D(a)
                            }
                        })) : []
                    })), r.a.createElement("table", {
                        width: "100%",
                        cellPadding: "0",
                        cellSpacing: "0",
                        className: "tb_invoice tb_bill"
                    }, r.a.createElement("tbody", null, r.a.createElement(x.a, {
                        items: [{
                            title: y.a.ENT_LINE_TAIWAN ? n("billing.total.amount.tw") : n("billing_totalusage"),
                            price: D(t.useAmount + t.optionPlusUseAmount)
                        }, {
                            title: n("billing_totalTax"),
                            price: D(t.taxAmount),
                            show: !y.a.ENT_LINE_TAIWAN
                        }, {
                            title: n("billing_total_latePayment"),
                            price: D(t.overdueAmount + t.optionPlusOverdueAmount),
                            show: ["UNPAID", "OVERDUE"].includes(t.paymentStatus) && t.overdueAmount + t.optionPlusOverdueAmount > 0
                        }, {
                            title: n("billing_totalSurcharge"),
                            price: D(t.overdueAddAmount + t.optionPlusOverdueAddAmount),
                            show: ["UNPAID", "OVERDUE"].includes(t.paymentStatus) && t.overdueAddAmount + t.optionPlusOverdueAddAmount > 0
                        }, {
                            title: n("billing_totalPenaltycharge"),
                            price: D(t.penaltyAmount),
                            show: t.penaltyAmount > 0
                        }]
                    }), r.a.createElement("tr", {
                        className: "total_invoice"
                    }, r.a.createElement("td", {
                        colSpan: 3
                    }, n("billing_amountdue")), r.a.createElement("td", {
                        colSpan: 3,
                        className: "price"
                    }, D(t.chargeAmount))))))
                },
                C = v.a.PAY_URL,
                U = function(e) {
                    var t = e.invoice,
                        a = e.invoiceDetail,
                        n = Object(u.a)().t,
                        l = Object(g.b)();
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, n("pay.billinghistory.header")), !o.a.isEmpty(t) && "NONE" !== t.paymentStatus && t.chargeAmount > 0 && r.a.createElement("div", {
                        className: "task"
                    }, r.a.createElement(S.d, {
                        coverClassName: "help_box",
                        direction: "right_top"
                    }, n("pay.billinghistory.invoice_tooltip")), r.a.createElement(i.b, {
                        className: "link",
                        onClick: function() {
                            if (t)
                                if (m.isMobile) l.open("".concat(C, "/invoice/get?invoiceNo=").concat(t.invoiceNo), "INVOICE");
                                else {
                                    var e = l.open("".concat(C, "/invoice/get?invoiceNo=").concat(t.invoiceNo), "INVOICE", "resizable=yes,scrollbars=yes,status=yes,width=835,height=893");
                                    null == e || e.window.focus()
                                }
                        }
                    }, n("pay.billinghistory.invoice")))), r.a.createElement(Y, {
                        invoice: t,
                        invoiceDetail: a
                    }))
                },
                R = a(31),
                k = function() {
                    var e = Object(u.a)().t,
                        t = Object(R.h)();
                    return r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement(i.d, {
                        label: e("lnb.purchasebilling.paymanage"),
                        onClick: function() {
                            return t.push("/billing/payment-management")
                        }
                    }))
                },
                L = a(109),
                W = function(e) {
                    var t = e.paymentCompletion,
                        a = e.onClickClose,
                        n = Object(u.a)().t,
                        l = t.paymentMethod,
                        i = t.cardName,
                        c = void 0 === i ? "" : i,
                        o = t.payNo,
                        d = void 0 === o ? "" : o,
                        p = t.installmentPeriod,
                        y = t.paymentYmdt,
                        b = t.paymentAmount,
                        v = ["CREDIT_CARD", "AUTO_CREDIT_CARD"].includes(l),
                        h = ["LINE_PAY", "AUTO_LINE_PAY"].includes(l),
                        f = "PAY_PAL" === l;
                    return r.a.createElement(L.a, null, r.a.createElement("div", {
                        className: "ly_common ly_page ly_payments"
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, n("pay.billinghistory.header")), r.a.createElement("h4", {
                        className: "tit"
                    }, n("pay.paymentcomplete.header"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "txt"
                    }, n("pay.paymentcomplete.subheader")), r.a.createElement("div", {
                        className: "lw_table tb_rows"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.paymentcomplete.lbl.method")), r.a.createElement("div", {
                        className: "lw_td"
                    }, f ? "Paypal" : h ? n("pay.word.bill.pgcd.linePay") : v ? m.isMobile ? n("pay.word.bill.pgcd.creditCard") : "".concat(c, " ").concat(d) : null)), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.paymentcomplete.lbl.amount")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", null, D(b)))), !m.isMobile && r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.paymentcomplete.lbl.period")), r.a.createElement("div", {
                        className: "lw_td"
                    }, p ? n("pay.paymentcomplete.months", {
                        N: p
                    }) : n("pay.paymentcomplete.singlepayment"))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.paymentcomplete.lbl.time")), r.a.createElement("div", {
                        className: "lw_td"
                    }, n("pay.datetime.format", {
                        datetime: s.DateTime.fromMillis(y)
                    })))), r.a.createElement("p", {
                        className: "desc"
                    }, n("pay.paymentcomplete.bottomtxt_jp")), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: a
                    }, n("common.confirm")))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: a
                    }, n("common.close"))))
                };

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, l, r, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (r = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = r.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, l = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw l
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return J(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? J(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var K = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(l, r) {
                        function i(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                r(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(n.throw(e))
                            } catch (e) {
                                r(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? l(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                },
                V = v.a.PAY_URL,
                G = v.a.ADMIN_URL,
                H = s.DateTime.local(),
                q = H.minus({
                    month: 1
                }),
                z = H.minus({
                    month: 1
                }),
                $ = "".concat(V, "/payment/general/reserve?pmntType=PMNT");

            function B() {
                var e = this,
                    t = Object(g.b)(),
                    a = Object(E.f)(),
                    n = Object(h.e)().data,
                    c = n.domainStatusCode,
                    v = n.partnership,
                    A = p.e.WITHDRAW_STANDBY === c,
                    O = Object(w.a)(),
                    j = Object(u.a)().t,
                    S = F(Object(l.useState)(), 2),
                    T = S[0],
                    M = S[1],
                    x = F(Object(l.useState)(null), 2),
                    Y = x[0],
                    C = x[1],
                    R = F(Object(l.useState)(), 2),
                    L = R[0],
                    J = R[1],
                    V = F(Object(l.useState)(z), 2),
                    B = V[0],
                    Q = V[1],
                    X = F(Object(l.useState)(), 2),
                    Z = X[0],
                    ee = X[1],
                    te = Object(_.a)({
                        startYear: null == L ? void 0 : L.year,
                        startMonth: null == L ? void 0 : L.month,
                        endYear: B.year,
                        endMonth: B.month,
                        initialSelectedYear: B.year,
                        initialSelectedMonth: B.month,
                        descendingOrder: !0
                    }),
                    ae = te.selectedYear,
                    ne = te.selectedMonth,
                    le = te.setSelectedYear,
                    re = te.setSelectedMonth,
                    ie = te.yearOptions,
                    ce = te.monthOptions,
                    oe = F(Object(l.useState)(), 2),
                    se = oe[0],
                    me = oe[1],
                    ue = F(Object(l.useState)(), 2),
                    de = ue[0],
                    pe = ue[1],
                    ye = F(Object(l.useState)(), 2),
                    be = ye[0],
                    ve = ye[1],
                    he = Object(l.useRef)([]),
                    fe = function() {
                        var e = {
                            year: ae,
                            month: ne
                        };
                        b.g.getInvoices(e).then((function(e) {
                            var t = e.data;
                            me(t.invoices.length > 0 ? t.invoices[0] : {}),
                                function(e) {
                                    if (!o.a.isEmpty(Z)) return;
                                    o.a.isEmpty(e) && L && (L.year < B.year || L.year === B.year && L.month < B.month) ? Q((function(e) {
                                        return e.minus({
                                            month: 1
                                        })
                                    })) : ee(e)
                                }(t.invoices.length > 0 ? t.invoices[0] : {})
                        })), b.g.getInvoiceDetail(e).then((function(e) {
                            var t = e.data;
                            pe(t)
                        })).catch((function() {
                            return pe({})
                        })), b.g.getPaymentHistory(e).then((function(e) {
                            var t = e.data;
                            t || (t = {}), ve(t)
                        }))
                    };
                Object(l.useEffect)((function() {
                    b.g.getFirstInvoice().then((function(e) {
                        var t = e.data;
                        if (!t) return C(null), J(q);
                        C(t);
                        var a = t.invoiceYear,
                            n = t.invoiceMonth;
                        J(s.DateTime.local(a, n))
                    })).catch((function() {
                        C(null), J(q)
                    }))
                }), []), Object(l.useEffect)((function() {
                    o.a.isEmpty(Z) && (re(B.month), le(B.year))
                }), [B]), Object(l.useEffect)((function() {
                    L && (ae < (null == L ? void 0 : L.year) || ae === (null == L ? void 0 : L.year) && ne < (null == L ? void 0 : L.month) || ae > B.year || ae === B.year && ne > B.month || fe())
                }), [ae, ne, L]);
                Object(l.useEffect)((function() {
                    function e(e) {
                        "WORKS_PAY_PAYMENT" === e.data.from && M(e.data)
                    }
                    return window.addEventListener("message", e), he.current.push(e),
                        function() {
                            return he.current.forEach((function(e) {
                                return window.removeEventListener("message", e)
                            }))
                        }
                }), []), Object(l.useEffect)((function() {
                    if (T && Z) {
                        var e = {
                            year: Z.invoiceYear,
                            month: Z.invoiceMonth
                        };
                        b.g.getInvoices(e).then((function(e) {
                            var t = e.data;
                            ee(t.invoices.length > 0 ? t.invoices[0] : {})
                        })), b.g.getInvoiceDetail(e).then((function(e) {
                            var t = e.data;
                            pe(t)
                        })).catch((function() {
                            return pe({})
                        }))
                    }
                }), [T]);
                return r.a.createElement(E.c, {
                    breadcrumbs: [{
                        label: j("gnb.purchase_billing")
                    }]
                }, r.a.createElement(E.b, {
                    className: "billing",
                    title: j("pay.billinghistory.pgtit"),
                    guide: "/bill-transaction-qm"
                }, T && r.a.createElement(W, {
                    paymentCompletion: T,
                    onClickClose: function() {
                        return M(void 0)
                    }
                }), se && Z && be && de && r.a.createElement(r.a.Fragment, null, ["UNPAID", "OVERDUE"].includes(Z.paymentStatus) && r.a.createElement("div", {
                    className: "status_box"
                }, r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("strong", {
                    className: "tit"
                }, j("pay.billinghistory.bill.dateform", {
                    yyyy: Z.invoiceYear,
                    mm: f.a === p.h.en_US ? P(Z.invoiceMonth) : Z.invoiceMonth
                })), r.a.createElement("span", {
                    className: "desc"
                }, A ? r.a.createElement("em", null, j("pay.billinghistory.withdrawalpending")) : r.a.createElement("em", null, j("pay.billinghistory.bill.text")))), r.a.createElement("p", {
                    className: "price"
                }, r.a.createElement(d.a, {
                    i18nKey: "pay.billinghistory.bill.yen",
                    values: {
                        n: Object(N.a)(Z.chargeAmount),
                        context: y.a.ENT_LINE_TAIWAN ? "TWD" : void 0
                    },
                    components: [r.a.createElement("em", {
                        key: "0"
                    }), r.a.createElement("span", {
                        key: "1"
                    })]
                })), m.isMobile ? r.a.createElement("p", {
                    className: "txt"
                }, j("pay.billinghistory.desc.pc")) : r.a.createElement("button", {
                    type: "button",
                    className: "btn",
                    onClick: function() {
                        return K(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        m.isMobile && O({
                                            year: B.year,
                                            month: B.month
                                        }), a = "".concat(G, "/assets/self-close.html"), t.open($ + (m.isMobile ? "&returnUrl=".concat(encodeURIComponent(a), "&cancelUrl=").concat(encodeURIComponent(a)) : ""), "PAY", "resizable=yes,scrollbars=yes,status=yes,width=610,height=120");
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, j("pay.billinghistory.btn.pay"))), r.a.createElement("div", {
                    className: "select_area"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_year",
                    className: "lw_selectbox_label"
                }, j("pay.billinghistory.view.yr", {
                    YYYY: ae
                })), r.a.createElement("select", {
                    id: "selectbox_year",
                    className: "lw_selectbox_source",
                    value: ae,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        le(Number(t.value))
                    }
                }, ie.map((function(e) {
                    return r.a.createElement("option", {
                        key: e,
                        value: e
                    }, j("pay.billinghistory.view.yr", {
                        YYYY: e
                    }))
                })))), r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_month",
                    className: "lw_selectbox_label"
                }, j("pay.billinghistory.view.mo", {
                    MM: f.a === p.h.en_US ? P(ne) : ne
                })), r.a.createElement("select", {
                    id: "selectbox_month",
                    className: "lw_selectbox_source",
                    value: ne,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        re(Number(t.value))
                    }
                }, ce.map((function(e) {
                    return r.a.createElement("option", {
                        key: e,
                        value: e
                    }, j("pay.billinghistory.view.mo", {
                        MM: f.a === p.h.en_US ? P(e) : e
                    }))
                }))))), r.a.createElement("div", {
                    className: "history_box"
                }, o.a.isEmpty(Y) && v || se.invoiceType === b.b.OD_TO_PARTNER ? r.a.createElement("div", {
                    className: "lwds_empty"
                }, r.a.createElement("i", {
                    className: "lwds_icon_data"
                }), r.a.createElement("strong", {
                    className: "lwds_empty_title"
                }, j("billing_invoice_partnerCustomer_title")), r.a.createElement("p", {
                    className: "lwds_empty_desc"
                }, r.a.createElement(d.a, {
                    i18nKey: "billing_invoice_partnerCustomer_desc",
                    components: [r.a.createElement(i.b, {
                        onClick: function() {
                            return a.push("/partners")
                        }
                    })]
                }))) : r.a.createElement(r.a.Fragment, null, r.a.createElement(U, {
                    invoice: se,
                    invoiceDetail: de
                }), r.a.createElement("div", {
                    className: "sub_header"
                }, r.a.createElement("h4", {
                    className: "sub_title"
                }, j("pay.billinghistory.paymentdetails.header"), r.a.createElement("em", {
                    className: "date"
                }, j("pay.billinghistory.paymentdetails.header_supp", {
                    datetime: H
                })))), r.a.createElement("div", {
                    className: "lw_table tb_rows tb_bill"
                }, r.a.createElement("div", {
                    className: "lw_tr justify tfoot"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, j("pay.billinghistory.paymentdetails.lbl.due")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("strong", null, D(se.chargeAmount)))), r.a.createElement("div", {
                    className: "lw_tr justify"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, j("pay.billinghistory.paymentdetails.lbl.paid")), r.a.createElement("div", {
                    className: "lw_td"
                }, D(be.paymentAmount))), r.a.createElement("div", {
                    className: "lw_tr justify"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, j("pay.billinghistory.paymentdetails.lbl.day")), r.a.createElement("div", {
                    className: "lw_td"
                }, be.paymentTime ? j("pay.datetime.format", {
                    datetime: s.DateTime.fromISO(be.paymentTime)
                }) : "-")), ["UNPAID", "OVERDUE"].includes(se.paymentStatus) && r.a.createElement("div", {
                    className: "lw_tr justify"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, j("pay.billinghistory.paymentdetails.lbl.remainder")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("em", null, D(se.chargeAmount - be.paymentAmount))))), r.a.createElement(I, {
                    className: "payment_infor",
                    paymentStatus: se.paymentStatus
                }), r.a.createElement(k, null))))))
            }
        }
    }
]);
//# sourceMappingURL=1266.0db4de8fb5a527998c13.js.map