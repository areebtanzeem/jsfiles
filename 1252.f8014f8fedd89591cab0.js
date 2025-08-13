(window.webpackJsonp = window.webpackJsonp || []).push([
    [1252], {
        1925: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return n
            })), a.d(t, "f", (function() {
                return r
            })), a.d(t, "g", (function() {
                return l
            })), a.d(t, "d", (function() {
                return c
            })), a.d(t, "e", (function() {
                return i
            })), a.d(t, "c", (function() {
                return o
            })), a.d(t, "a", (function() {
                return s
            }));
            var n = "/pay/p/pay/v1/company",
                r = "/pay/p/pay/v1/subscription",
                l = "".concat(r, "/renewal"),
                c = "/pay/p/pay/v1/products",
                i = "/pay/p/pay/v1/subscription/renewal",
                o = {
                    en_US: "LL.dd.yyyy",
                    ja_JP: "yyyy/LL/dd",
                    ko_KR: "yyyy.LL.dd",
                    zh_CN: "yyyy.LL.dd",
                    zh_TW: "yyyy.LL.dd"
                },
                s = {
                    CORPORATE_BUSINESS: "CORPORATE_BUSINESS",
                    INDIVIDUAL_BUSINESS: "INDIVIDUAL_BUSINESS",
                    PUBLIC_INSTITUTION: "PUBLIC_INSTITUTION",
                    ETC: "ETC"
                }
        },
        1957: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return m
            })), a.d(t, "b", (function() {
                return u
            })), a.d(t, "f", (function() {
                return d
            })), a.d(t, "g", (function() {
                return p
            })), a.d(t, "d", (function() {
                return y
            })), a.d(t, "h", (function() {
                return f
            })), a.d(t, "e", (function() {
                return b
            })), a.d(t, "c", (function() {
                return g
            }));
            var n = a(7),
                r = a.n(n),
                l = a(140),
                c = a(28),
                i = a(1925);

            function o(e, t) {
                var a = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!a) {
                    if (Array.isArray(e) || (a = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return s(e, t);
                                var a = {}.toString.call(e).slice(8, -1);
                                return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? s(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        a && (e = a);
                        var n = 0,
                            r = function() {};
                        return {
                            s: r,
                            n: function() {
                                return n >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[n++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: r
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var l, c = !0,
                    i = !1;
                return {
                    s: function() {
                        a = a.call(e)
                    },
                    n: function() {
                        var e = a.next();
                        return c = e.done, e
                    },
                    e: function(e) {
                        i = !0, l = e
                    },
                    f: function() {
                        try {
                            c || null == a.return || a.return()
                        } finally {
                            if (i) throw l
                        }
                    }
                }
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function m(e, t) {
                var a, n = new FormData,
                    l = o(t);
                try {
                    for (l.s(); !(a = l.n()).done;) {
                        var c = a.value,
                            i = r.a.get(e, c);
                        r.a.isNil(i) || n.append(c, r.a.isString(i) ? encodeURI(i) : i)
                    }
                } catch (e) {
                    l.e(e)
                } finally {
                    l.f()
                }
                return n
            }

            function u(e, t) {
                if (!e) return "";
                var a = i.c[t];
                return e instanceof l.DateTime ? e.toFormat(a) : l.DateTime.fromMillis(e).toFormat(a)
            }

            function d(e) {
                return /^[\w~\-.]+@[\w~-]+(\.[\w~-]+)+$/.test(e)
            }

            function p(e) {
                return !!e && "" !== e.trim()
            }

            function y(e) {
                var t = e.replace(/\s/g, "").toLowerCase();
                return !c.b.includes(t) && "" !== t
            }

            function f(e) {
                return /^[0-9\-*#+PT]+$/.test(e)
            }

            function b(e) {
                return /^[0-9]{10}$/.test(e)
            }

            function g(e) {
                return !!e && !(e.size > 5242880)
            }
        },
        2055: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return n
            }));
            var n = function(e) {
                if (!e) return "-";
                switch (e.paymentMethod) {
                    case "CREDIT_CARD":
                        return "".concat(e.cardName, " ").concat(e.payNo);
                    case "LINE_PAY":
                        return "LINE Pay";
                    case "PAY_PAL":
                        return "Paypal";
                    default:
                        return "-"
                }
            }
        },
        2639: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                l = a(214),
                c = a(139),
                i = a(1692),
                o = a(31),
                s = a(6),
                m = a(15),
                u = a(1693),
                d = a(84),
                p = a(21),
                y = a.n(p),
                f = a(7),
                b = a.n(f),
                g = a(176),
                E = a(29),
                h = a(44),
                v = a(25),
                N = a(2067),
                _ = a(1996),
                w = a(37),
                O = a(1964),
                j = a(1957),
                C = a(2055);

            function I(e, t) {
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
                        if ("string" == typeof e) return x(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? x(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var P = function(e, t, a, n) {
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
                M = s.a.PAY_URL,
                k = "".concat(M, "/payment/regular/change"),
                D = "".concat(M, "/payment/regular/register"),
                R = function() {
                    var e = Object(c.a)().t,
                        t = Object(u.f)(),
                        a = Object(d.b)(),
                        o = I(Object(n.useState)(!1), 2),
                        s = o[0],
                        p = o[1],
                        f = I(Object(n.useState)("VIEW"), 2),
                        x = f[0],
                        M = f[1],
                        R = I(Object(n.useState)(!1), 2),
                        S = R[0],
                        L = R[1],
                        T = Object(m.e)().data.domain,
                        U = I(Object(n.useState)(!0), 2),
                        A = U[0],
                        W = U[1],
                        B = Object(_.e)({
                            validateOn: ["change", "blur"],
                            default: {
                                hasRegisteredPaymentMethod: !1,
                                companyName: "",
                                businessDetail: {
                                    postCode: "",
                                    address: ""
                                },
                                companyPhone: "",
                                managerEmail: ["", ""],
                                paymentMethod: "CREDIT_CARD",
                                payNo: "",
                                cardName: "",
                                lastUpdateYmdt: ""
                            },
                            errorMessage: {
                                required: e("pay.upgrade.freetopaid.companyinfo.commonalert_info")
                            }
                        }),
                        V = B.as,
                        F = B.value,
                        Y = B.setValue,
                        q = B.error,
                        G = B.touchedFields,
                        $ = B.valid,
                        K = function(e) {
                            return !(!Object(_.b)(G, Object(_.d)(e)[0]) || !Object(_.b)(q, e))
                        },
                        z = function(e, t) {
                            var n;
                            null === (n = a.open(e, "PAYMENT", "width=480,height=653")) || void 0 === n || n.onClose((function() {
                                g.c.getPaymentMethod().then((function(e) {
                                    return P(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                        return regeneratorRuntime.wrap((function(a) {
                                            for (;;) switch (a.prev = a.next) {
                                                case 0:
                                                    if (!e || (null == e ? void 0 : e.lastUpdateYmdt) === F.lastUpdateYmdt) {
                                                        a.next = 6;
                                                        break
                                                    }
                                                    return a.next = 3, Y(Object.assign(Object.assign(Object.assign({}, F), e), {
                                                        hasRegisteredPaymentMethod: !b.a.isEmpty(e)
                                                    }), {
                                                        shouldValidate: !0
                                                    });
                                                case 3:
                                                    if (b.a.isEmpty(e) || !t) {
                                                        a.next = 6;
                                                        break
                                                    }
                                                    return a.next = 6, t();
                                                case 6:
                                                case "end":
                                                    return a.stop()
                                            }
                                        }), a)
                                    })))
                                }))
                            }))
                        },
                        J = function(e) {
                            z(k, e)
                        };
                    Object(n.useEffect)((function() {
                        P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return L(!0), e.next = 3, Promise.all([g.c.getPaymentMethod(), g.c.getCompanyInfo()]).then((function(e) {
                                            var t, a, n, r = I(e, 2),
                                                l = r[0],
                                                c = r[1];
                                            Y(Object.assign(Object.assign(Object.assign({}, F), l), {
                                                hasRegisteredPaymentMethod: !b.a.isEmpty(l),
                                                companyName: c.data.companyName,
                                                businessDetail: {
                                                    postCode: null !== (t = c.data.businessDetail.postCode) && void 0 !== t ? t : "",
                                                    address: null !== (a = c.data.businessDetail.address) && void 0 !== a ? a : ""
                                                },
                                                companyPhone: null !== (n = c.data.companyPhone) && void 0 !== n ? n : "",
                                                managerEmail: (c.data.managerEmail || "@").split("@")
                                            }), {
                                                shouldValidate: !0
                                            })
                                        })).finally((function() {
                                            L(!1)
                                        }));
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [x]), Object(n.useEffect)((function() {
                        var e = F.companyName,
                            t = F.businessDetail,
                            a = t.postCode,
                            n = t.address,
                            r = F.companyPhone,
                            l = F.managerEmail;
                        $ && e && a && n && e && r && 2 === l.length && l[0] && l[1] ? W(!1) : W(!0)
                    }), [F, $]);
                    var H = function() {
                        return P(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var a, n, r, l, c, i, o, s;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return a = function() {
                                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            return t.next = 2, Object(h.c)({
                                                                type: "confirm",
                                                                title: e("pay.paymentregister.alert.done"),
                                                                onConfirm: function() {
                                                                    h.c.close()
                                                                }
                                                            });
                                                        case 2:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        }, t.next = 3, g.c.getCompanyInfo();
                                    case 3:
                                        if (n = t.sent.data, r = n.companyName, l = n.businessDetail, c = l.postCode, i = l.address, o = n.companyPhone, s = n.managerEmail, r && c && i && o && s) {
                                            t.next = 7;
                                            break
                                        }
                                        return t.abrupt("return", Object(h.c)({
                                            type: "alert",
                                            title: e("pay.paymentregister.alert.title"),
                                            description: e("pay.paymentregister.alert.desc"),
                                            onConfirm: h.c.close
                                        }));
                                    case 7:
                                        F.hasRegisteredPaymentMethod ? J((function() {
                                            return a()
                                        })) : (m = function() {
                                            return a()
                                        }, z("".concat(D, "?excludeToPay=true"), m));
                                    case 8:
                                    case "end":
                                        return t.stop()
                                }
                                var m
                            }), t)
                        })))
                    };
                    return r.a.createElement(u.b, {
                        className: "billing",
                        title: e("lnb.purchasebilling.paymanage"),
                        guide: "/bill-manage-qm",
                        task: "EDIT" === x ? r.a.createElement(r.a.Fragment, null, r.a.createElement(l.d, {
                            label: e("common.cancel"),
                            onClick: function() {
                                return M("VIEW")
                            }
                        }), r.a.createElement(l.d, {
                            label: e("common.save"),
                            type: "contained",
                            onClick: function() {
                                return P(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var a, n, l, c;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.prev = 0, a = F.companyName, n = F.companyPhone, l = F.managerEmail, c = F.businessDetail, t.next = 4, g.c.setCompanyInfo({
                                                    companyName: a,
                                                    companyPhone: n,
                                                    managerEmail: l.join("@"),
                                                    businessDetail: c
                                                });
                                            case 4:
                                                return t.next = 6, Object(h.c)({
                                                    type: "confirm",
                                                    title: e("purchasebilling.payInfo.change.alert"),
                                                    onConfirm: function() {
                                                        h.c.close(), M("VIEW")
                                                    }
                                                });
                                            case 6:
                                                t.next = 11;
                                                break;
                                            case 8:
                                                t.prev = 8, t.t0 = t.catch(0), Object(h.c)({
                                                    title: r.a.createElement(i.a, {
                                                        i18nKey: "mmbr.dash.device.error"
                                                    }),
                                                    onConfirm: h.c.close
                                                });
                                            case 11:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t, null, [
                                        [0, 8]
                                    ])
                                })))
                            },
                            disabled: A
                        })) : r.a.createElement(l.d, {
                            label: e("pay.settingmanagement.tblaction.modify"),
                            onClick: function() {
                                return M("EDIT")
                            }
                        })
                    }, !S && r.a.createElement("div", {
                        className: "mng_payment"
                    }, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, e("purchasebilling.payInfo"))), "VIEW" === x && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.upgrade.trialtopaid.companyinfo.groupname")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, r.a.createElement("p", null, T || "-"))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.invoice.company.lbl.name_jp")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, r.a.createElement("p", null, F.companyName || "-"))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.upgrade.freetopaid.companyinfo.address")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, r.a.createElement("p", null, F.businessDetail.postCode, " ", F.businessDetail.address || "-"))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.upgrade.freetopaid.companyinfo.telno")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, r.a.createElement("p", null, F.companyPhone || "-"))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.upgrade.freetopaid.companyinfo.manageremail")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, r.a.createElement("p", null, F.managerEmail ? "".concat(F.managerEmail[0], "@").concat(F.managerEmail[1]) : "-")))), r.a.createElement("div", {
                        className: "btn_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "link",
                        onClick: Object(w.a)((function() {
                            return t.push("/billing/apply-product")
                        }))
                    }, e("purchasebilling.productapply.btn")))), "EDIT" === x && r.a.createElement("table", {
                        className: "row_type"
                    }, r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.upgrade.trialtopaid.companyinfo.groupname")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "text_cover"
                    }, r.a.createElement("strong", null, T), " ", r.a.createElement("span", {
                        className: "desc"
                    }, e("pay.upgrade.freetopaid.companyinfo.desc2"))))), r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.invoice.company.lbl.name_jp")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("input", Object.assign({
                        type: "text",
                        className: y()("lw_input", {
                            invalid: K("companyName")
                        }),
                        style: {
                            width: "280px"
                        }
                    }, V("companyName", {
                        set: function(e) {
                            return e.slice(0, 40)
                        },
                        validate: {
                            required: Boolean,
                            noForbiddenWords: N.f
                        },
                        errorMessage: {
                            noForbiddenWords: e("pay.upgrade.freetopaid.companyinfo.commonalert_companyname")
                        }
                    }))), r.a.createElement("span", {
                        className: "msg"
                    }, q.companyName)))), r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.upgrade.freetopaid.companyinfo.address")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("input", Object.assign({
                        type: "text",
                        style: {
                            width: "100px"
                        },
                        className: y()("lw_input", {
                            invalid: K("businessDetail.postCode")
                        })
                    }, V("businessDetail.postCode", {
                        set: function(e) {
                            return Object(O.b)(e.replace(/[^0-9]/g, ""), 7)
                        },
                        validate: {
                            required: function(e, t) {
                                return e && t.businessDetail.address
                            }
                        },
                        validateWith: "businessDetail.address"
                    }))), r.a.createElement("span", {
                        className: "desc"
                    }, e("pay.upgrade.freetopaid.companyinfo.address_notify"))), r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("input", Object.assign({
                        type: "text",
                        style: {
                            width: "323px"
                        },
                        className: y()("lw_input", {
                            invalid: K("businessDetail.address")
                        })
                    }, V("businessDetail.address", {
                        set: function(e) {
                            return Object(O.b)(e, 400)
                        },
                        validate: {
                            required: function(e, t) {
                                return e && t.businessDetail.postCode
                            }
                        },
                        validateWith: "businessDetail.postCode"
                    }))), r.a.createElement("p", {
                        className: "msg"
                    }, q.businessDetail.address)))), r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.upgrade.freetopaid.companyinfo.telno")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("input", Object.assign({
                        type: "text",
                        style: {
                            width: "140px"
                        },
                        className: y()("lw_input", {
                            invalid: K("companyPhone")
                        })
                    }, V("companyPhone", {
                        set: function(e) {
                            return e.slice(0, 30)
                        },
                        validate: {
                            required: Boolean,
                            format: N.i
                        },
                        errorMessage: {
                            format: e("pay.upgrade.freetopaid.companyinfo.commonalert_telno")
                        }
                    }))), r.a.createElement("p", {
                        className: "msg"
                    }, q.companyPhone)))), r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.upgrade.freetopaid.companyinfo.manageremail")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "input_cover"
                    }, r.a.createElement("input", Object.assign({
                        type: "text",
                        style: {
                            width: "150px"
                        },
                        className: y()("lw_input", {
                            invalid: K("managerEmail[0]")
                        })
                    }, V("managerEmail[0]", {
                        validate: {
                            required: function(e, t) {
                                return e || t.managerEmail[1]
                            },
                            format: function(e, t) {
                                return Object(N.g)("".concat(e, "@").concat(t.managerEmail[1]))
                            }
                        },
                        errorMessage: {
                            format: e("pay.upgrade.freetopaid.companyinfo.commonalert_mailaddress")
                        },
                        validateWith: ".managerEmail[1]"
                    }))), r.a.createElement("span", {
                        className: "divider"
                    }, "@"), r.a.createElement("input", Object.assign({
                        type: "text",
                        style: {
                            width: "150px"
                        },
                        className: y()("lw_input", {
                            invalid: K("managerEmail[1]")
                        })
                    }, V("managerEmail[1]", {
                        validate: {
                            required: function(e, t) {
                                return e || t.managerEmail[0]
                            },
                            format: function(e, t) {
                                return Object(N.g)("".concat(t.managerEmail[0], "@").concat(e))
                            }
                        },
                        errorMessage: {
                            format: e("pay.upgrade.freetopaid.companyinfo.commonalert_mailaddress")
                        },
                        validateWith: "managerEmail[0]"
                    }))), r.a.createElement("p", {
                        className: "msg"
                    }, q.managerEmail[0] || q.managerEmail[1])), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, e("pay.upgrade.freetopaid.companyinfo.manageremail_notify1")), r.a.createElement("li", null, e("pay.settingmanagement.mailreception.page.desc2"))))))), r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, e("pay.paymentcomplete.lbl.method"))), "VIEW" === x && r.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.settingmanagement.regularpayment.currnet")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, F.hasRegisteredPaymentMethod ? r.a.createElement("p", null, r.a.createElement("strong", null, Object(C.a)(F))) : r.a.createElement("p", null, r.a.createElement("span", {
                        className: "desc empty"
                    }, e("pay.settingmanagement.regularpayment.currnet.none"))), r.a.createElement("button", {
                        type: "button",
                        className: "link",
                        onClick: H
                    }, F.hasRegisteredPaymentMethod ? e("pay.paymentregister.change.btn") : e("pay.paymentregister.btn")))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("pay.paymentmethod.recentupdate")), r.a.createElement("div", {
                        className: "lw_td ui_rspsv"
                    }, r.a.createElement("p", null, F.hasRegisteredPaymentMethod ? Object(j.b)(F.lastUpdateYmdt, v.a) : "-")))), "EDIT" === x && r.a.createElement("table", {
                        className: "row_type"
                    }, r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.settingmanagement.regularpayment.currnet")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "text_cover"
                    }, F.hasRegisteredPaymentMethod ? r.a.createElement("p", null, r.a.createElement("strong", null, Object(C.a)(F))) : r.a.createElement("span", {
                        className: "desc empty"
                    }, e("pay.settingmanagement.regularpayment.currnet.none")), r.a.createElement("button", {
                        type: "button",
                        className: "link",
                        onClick: H
                    }, F.hasRegisteredPaymentMethod ? e("pay.paymentregister.change.btn") : e("pay.paymentregister.btn"))))), r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "row"
                    }, e("pay.paymentmethod.recentupdate")), r.a.createElement("td", null, r.a.createElement("div", {
                        className: "text_cover"
                    }, F.hasRegisteredPaymentMethod ? Object(j.b)(F.lastUpdateYmdt, v.a) : "-"))))), r.a.createElement("div", {
                        className: "notice_box"
                    }, r.a.createElement("span", {
                        className: "title"
                    }, e("purchasebilling.payInfo.desc")), s && r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, e("pay.billinghistory.other.regular")), !E.a.ENT_LINE_TAIWAN && r.a.createElement("li", null, e("pay.billinghistory.other.credit_jp")), r.a.createElement("li", null, e("pay.billinghistory.other.regularex")), r.a.createElement("li", null, e("pay.billinghistory.other.overduepay")), r.a.createElement("li", null, e("pay.billinghistory.other.paybtn")), r.a.createElement("li", null, e("pay.billinginforegister.desc")), r.a.createElement("li", null, e("pay.upgrade.freetopaid.companyinfo.desc1"))), r.a.createElement("button", {
                        type: "button",
                        className: y()("btn_toggle", {
                            on: s
                        }),
                        onClick: function() {
                            return p((function(e) {
                                return !e
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    })))))
                },
                S = a(215),
                L = a(1694),
                T = s.a.NCP_CLOUD_URL,
                U = "".concat(T, "/mypage/billing/payment"),
                A = function() {
                    var e = Object(c.a)().t,
                        t = Object(d.b)(),
                        a = Object(o.h)();
                    return r.a.createElement(L.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_manage_payment_guide"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, e("paymentMethod.btn.NCP.paymentMethod")), r.a.createElement("p", {
                        className: "desc"
                    }, e("paymentMethod.tooltip.paymentMethod.desc")), r.a.createElement("div", {
                        className: "guide_box"
                    }, r.a.createElement("img", {
                        src: "https://static.worksmobile.net/static/wm/admin/img_manage_payment_240109.png",
                        alt: ""
                    })), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement(l.d, {
                        label: e("paymentMethod.tooltip.paymentMethod.btn"),
                        onClick: function() {
                            return t.open(U)
                        }
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            a.goBack()
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, e("shortcut.blind.close")))))
                },
                W = s.a.NCP_CLOUD_URL,
                B = "".concat(W, "/mypage/manage/info"),
                V = function() {
                    var e = Object(c.a)().t,
                        t = Object(d.b)(),
                        a = Object(o.h)();
                    return r.a.createElement(L.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_manage_payment_guide"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, e("paymentMethod.tooltip.taxInvoice.title")), r.a.createElement("p", {
                        className: "desc"
                    }, e("paymentMethod.tooltip.taxInvoice.desc")), r.a.createElement("div", {
                        className: "guide_box"
                    }, r.a.createElement("img", {
                        src: "https://static.worksmobile.net/static/wm/admin/img_manage_account_240109.png",
                        alt: ""
                    })), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement(l.d, {
                        label: e("paymentMethod.tooltip.taxInvoice.btn"),
                        onClick: function() {
                            t.open(B)
                        }
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            a.goBack()
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, e("shortcut.blind.close")))))
                },
                F = s.a.NCP_CLOUD_URL,
                Y = "".concat(F, "/mypage/status/usage"),
                q = "".concat(F, "/mypage/billing/payment"),
                G = "".concat(F, "/mypage/manage/info");
            t.default = function() {
                var e = Object(c.a)().t,
                    t = Object(d.b)(),
                    a = Object(o.h)(),
                    n = Object(m.e)().data.region;
                return r.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: e("gnb.purchase_billing")
                    }]
                }, "jp" === n ? r.a.createElement(R, null) : r.a.createElement(r.a.Fragment, null, r.a.createElement(u.b, {
                    className: "pay",
                    title: e("lnb.purchasebilling.paymanage"),
                    guide: "/purchase-management/payment-management/"
                }, r.a.createElement("div", {
                    className: "manage_payment_cover"
                }, r.a.createElement("p", {
                    className: "title"
                }, r.a.createElement(i.a, {
                    i18nKey: "paymentMethod.link.NCP.mypage",
                    components: [r.a.createElement("strong", {
                        key: "0",
                        role: "button",
                        tabIndex: 0,
                        onClick: function() {
                            return t.open(Y)
                        },
                        style: {
                            cursor: "pointer"
                        }
                    })]
                })), r.a.createElement("div", {
                    className: "btn_cover"
                }, r.a.createElement(l.d, {
                    type: "contained",
                    label: e("paymentMethod.btn.NCP.paymentMethod"),
                    onClick: function() {
                        return t.open(q)
                    }
                }), r.a.createElement(l.d, {
                    type: "contained",
                    label: e("paymentMethod.btn.NCP.taxInvoice"),
                    onClick: function() {
                        return t.open(G)
                    }
                })), r.a.createElement("p", {
                    className: "tips"
                }, r.a.createElement(i.a, {
                    i18nKey: "paymentMethod.desc",
                    components: [r.a.createElement("a", {
                        href: "#paymentMethodGuide",
                        onClick: Object(w.a)((function() {
                            return a.push("#paymentMethodGuide")
                        }))
                    }), r.a.createElement("a", {
                        href: "#taxInvoiceGuide",
                        onClick: Object(w.a)((function() {
                            return a.push("#taxInvoiceGuide")
                        }))
                    })]
                })))), r.a.createElement(u.e, {
                    hash: "#paymentMethodGuide"
                }, r.a.createElement(A, null)), r.a.createElement(u.e, {
                    hash: "#taxInvoiceGuide"
                }, r.a.createElement(V, null))))
            }
        }
    }
]);
//# sourceMappingURL=1252.f8014f8fedd89591cab0.js.map