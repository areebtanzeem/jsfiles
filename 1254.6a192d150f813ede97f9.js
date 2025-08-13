(window.webpackJsonp = window.webpackJsonp || []).push([
    [1254], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, n) {
                var r = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = c(a, 2),
                        l = o[0],
                        u = o[1];
                    n(e[l], u) || (r = null != r ? r : {}, "object" === i(e[l]) && "object" === i(u) ? r[l] = s(e[l], t[l], n) : r[l] = u)
                })), r
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = {
                added: null,
                removed: null
            };
            var d = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    c = a[0],
                    l = a[1],
                    i = Object(r.useState)(f),
                    p = m(i, 2),
                    d = p[0],
                    v = p[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== u(e) || "object" !== u(c) ? e === c ? void v(f) : void v({
                            added: e,
                            removed: c
                        }) : void v({
                            added: s(c, e, t),
                            removed: s(e, c, t)
                        });
                        l(e)
                    }
                }), [e]);
                var b = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), v(f)
                };
                return [d, b, c]
            }
        },
        1962: function(e, t, n) {
            "use strict";

            function r(e) {
                return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function a(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function o(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, c(r.key), r)
                }
            }

            function c(e) {
                var t = function(e, t) {
                    if ("object" != r(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var a = n.call(e, t || "default");
                        if ("object" != r(a)) return a;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == r(t) ? t : t + ""
            }

            function l(e, t) {
                return (l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function i(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = u(e);
                    if (t) {
                        var a = u(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return s(this, n)
                }
            }

            function s(e, t) {
                if (t && ("object" == r(t) || "function" == typeof t)) return t;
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
            var m = function(e) {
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
                    }), t && l(e, t)
                }(s, e);
                var t, n, r, c = i(s);

                function s() {
                    return a(this, s), c.apply(this, arguments)
                }
                return t = s, (n = [{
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
                }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), s
            }(n(42).a);
            m.servicePath = "/pay";
            var p = new m;
            t.a = p
        },
        2614: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return ae
            }));
            var r = n(0),
                a = n.n(r),
                o = n(139),
                c = n(1692),
                l = n(31),
                i = n(46),
                s = n(1724),
                u = n(69),
                m = n(44),
                p = n(1702),
                f = n(6),
                d = n(15),
                v = n(84),
                b = n(78),
                y = n(216),
                E = n(20),
                _ = n(140),
                h = n(45),
                N = n(1962),
                g = n(29),
                w = n(1693),
                j = n(77);

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return x(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? x(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var C = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                A = f.a.GUIDE_DOCS_URL,
                S = f.a.BRAND_SITE_URL,
                k = f.a.PARTNER_CONVERSION_INQUIRY_URL,
                I = ["NONE", "ISSUE", "READY", "COMPLETE"],
                R = "".concat(A, "/adm-bl-searchptn"),
                T = function(e) {
                    var t = e.partnerData,
                        n = e.isFreeProduct,
                        l = e.isChargeableProduct,
                        s = e.onClickConnection,
                        u = e.conversionReservation,
                        p = Object(o.a)().t,
                        f = Object(v.b)(),
                        b = Object(d.e)(),
                        y = b.ui,
                        E = b.data,
                        x = E.region,
                        A = E.gsaasProducts,
                        T = O(Object(r.useState)(), 2),
                        P = T[0],
                        D = T[1],
                        F = O(Object(r.useState)(!1), 2),
                        Y = F[0],
                        L = F[1],
                        U = O(Object(r.useState)(!1), 2),
                        M = U[0],
                        K = U[1],
                        $ = O(Object(r.useState)(!1), 2),
                        B = $[0],
                        V = $[1],
                        G = (null == u ? void 0 : u.applyDate) ? _.DateTime.fromFormat(u.applyDate, "yyyy-MM-dd").toFormat(p("partner.conversion.date.format")) : "-";

                    function q(e) {
                        return !P || I.findIndex((function(t) {
                            return t === e
                        })) > I.findIndex((function(e) {
                            return e === P.status
                        }))
                    }

                    function H() {
                        i.h.getPartnerCode("CON_READY" === (null == t ? void 0 : t.relationStatus)).then((function(e) {
                            var t = e.data;
                            "CON_READY" === (null == t ? void 0 : t.status) && (t.status = "READY"), D(t)
                        }))
                    }
                    return Object(r.useEffect)((function() {
                        if (P) {
                            var e = P.status;
                            L("NONE" === e), K("ISSUE" === e), V(["READY", "CON_READY"].includes(e))
                        } else H()
                    }), [P]), a.a.createElement(w.c, {
                        breadcrumbs: [{
                            label: p("gnb.partner")
                        }]
                    }, a.a.createElement(w.b, {
                        title: p("partner.partnerjoin.pgtit"),
                        className: "partners"
                    }, P && a.a.createElement(a.a.Fragment, null, a.a.createElement("ol", {
                        className: "lw_step_box"
                    }, a.a.createElement("li", {
                        className: "item ".concat(Y ? "" : " fold")
                    }, a.a.createElement("h4", {
                        className: "tit"
                    }, p("partner.partnerjoin.code.header")), a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("div", {
                        className: "code_info"
                    }, a.a.createElement("img", {
                        src: "https://static.worksmobile.net/static/wm/admin/img_partners.svg",
                        width: "120",
                        height: "110",
                        alt: ""
                    }), a.a.createElement("div", {
                        className: "txt_group"
                    }, a.a.createElement("p", null, p("partner.partnerjoin.code.desc1")), a.a.createElement("p", {
                        className: "txt_main"
                    }, p("partner.partnerjoin.code.desc2")), a.a.createElement("p", null))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return C(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (A.isEmpty || A.every(j.e)) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return", Object(m.c)({
                                                type: "alert",
                                                title: p("partner.partnerjoin.freeop.cs.alert.title"),
                                                description: p("partners.conversion.temporary.block"),
                                                onConfirm: m.c.close
                                            }));
                                        case 2:
                                            if (!n) {
                                                e.next = 13;
                                                break
                                            }
                                            return e.next = 5, N.a.getUsingAppList("STANDBY").then((function(e) {
                                                var t = e.data.ecoApps;
                                                return t && t.length > 0
                                            }));
                                        case 5:
                                            if (!e.sent) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.abrupt("return", Object(m.c)({
                                                type: "alert",
                                                title: p("partner.partnerjoin.freeop.cs.alert.title"),
                                                description: p("partner.partnerjoin.freeop.cs.alert"),
                                                confirmLabel: p("partner.partnerjoin.cs.button"),
                                                onConfirm: function() {
                                                    var e = g.a.ENT_LINE_TAIWAN ? "https://tw-support.worksmobile.com/adminInquiry" : k;
                                                    window.open(e, "_blank"), m.c.close()
                                                },
                                                onCancel: m.c.close
                                            }));
                                        case 8:
                                            return e.next = 10, Object(m.c)((function(e) {
                                                return {
                                                    type: "jp" === x ? "alert" : "none",
                                                    title: p("partner.partnerjoin.freeop.suspension.alert.title"),
                                                    description: "jp" === x ? a.a.createElement(c.a, {
                                                        i18nKey: "partner.partnerjoin.freeop.suspension.alert"
                                                    }) : void 0,
                                                    confirmLabel: p("partner.partnerjoin.code.btn"),
                                                    onConfirm: function() {
                                                        return C(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                            return regeneratorRuntime.wrap((function(t) {
                                                                for (;;) switch (t.prev = t.next) {
                                                                    case 0:
                                                                        return t.next = 2, N.a.suspendEcoApps();
                                                                    case 2:
                                                                        e(!0);
                                                                    case 3:
                                                                    case "end":
                                                                        return t.stop()
                                                                }
                                                            }), t)
                                                        })))
                                                    },
                                                    onCancel: function() {
                                                        return e(!1)
                                                    }
                                                }
                                            }));
                                        case 10:
                                            if (e.sent) {
                                                e.next = 13;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 13:
                                            return e.next = 15, i.h.createPartnerCode();
                                        case 15:
                                            t = e.sent, r = t.data, D(r);
                                        case 18:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: "NONE" !== P.status
                    }, p("partner.partnerjoin.code.btn")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return f.open(R)
                        }
                    }, p("partner.partnerjoin.btn.search"))))), a.a.createElement("li", {
                        className: "item".concat(M ? "" : " fold").concat(q("ISSUE") ? " disactive" : "")
                    }, a.a.createElement("h4", {
                        className: "tit"
                    }, p("partner.partnerjoin.confirm.header")), a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("p", {
                        className: "txt_main"
                    }, p("partner.partnerjoin.confirm.desc1")), a.a.createElement("dl", {
                        className: "code_info_list"
                    }, a.a.createElement("dt", null, p("partner.partnerjoin.confirm.lbl.codeno")), a.a.createElement("dd", null, a.a.createElement("strong", {
                        className: "code"
                    }, null == P ? void 0 : P.partnerCode)), a.a.createElement("dt", null, p("partner.partnerjoin.confirm.lbl.expdate")), a.a.createElement("dd", null, a.a.createElement("span", {
                        className: "date",
                        dangerouslySetInnerHTML: {
                            __html: p(p("partner.partnerjoin.confirm.enddate", {
                                date: "<strong>".concat((null == P ? void 0 : P.expireDate) ? P.expireDate : "", "</strong>")
                            }))
                        }
                    }), a.a.createElement("p", {
                        className: "txt_sub"
                    }, p("partner.partnerjoin.confirm.desc2")))))), a.a.createElement("li", {
                        className: "item".concat(B ? "" : " fold").concat(q("READY") ? " disactive" : "")
                    }, a.a.createElement("h4", {
                        className: "tit"
                    }, p("partner.partnerjoin.billing.header")), a.a.createElement("div", {
                        className: "box"
                    }, !(null == u ? void 0 : u.customerAgree) && a.a.createElement("p", {
                        className: "txt_main",
                        dangerouslySetInnerHTML: {
                            __html: p("partner.partnerjoin.billing.desc1", {
                                companyName: "“<strong>".concat((null == P ? void 0 : P.partnerCompanyName) || "", "</strong>”")
                            })
                        }
                    }), (null == u ? void 0 : u.customerAgree) && a.a.createElement("p", {
                        className: "txt_main",
                        dangerouslySetInnerHTML: {
                            __html: p("partner_conversion_status_title", {
                                partnerName: "<strong>".concat((null == P ? void 0 : P.partnerCompanyName) || "", "</strong>")
                            })
                        }
                    }), (d.d.SMALL === y.view || h.isMobile) && l ? a.a.createElement("p", null, p("partner.partnerjoin.billing.notify.usepc")) : a.a.createElement(a.a.Fragment, null, !(null == u ? void 0 : u.customerAgree) && a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, p("partner.partnerjoin.billing.desc2")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return s(null == P ? void 0 : P.partnerDomainId)
                        }
                    }, p("partner.partnerjoin.billing.confirm.btn")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return C(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, e.next = 3, Object(m.c)((function(e, t) {
                                                return {
                                                    type: "jp" === x ? "alert" : "none",
                                                    title: p("jp" === x ? "partner_approval_cancel_title" : "partner_approval_cancel"),
                                                    description: "jp" === x ? p("partner_approval_cancel_desc") : void 0,
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 3:
                                            return e.next = 5, i.h.cancelPartnerConversion();
                                        case 5:
                                            if ("kr" !== x) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.next = 8, Object(m.c)((function(e) {
                                                return {
                                                    title: p("partner.partnerjoin.billing.joincancel.alert"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 8:
                                            H(), e.next = 14;
                                            break;
                                        case 11:
                                            e.prev = 11, e.t0 = e.catch(0), Object(m.d)(e.t0) || window.location.reload();
                                        case 14:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 11]
                                ])
                            })))
                        }
                    }, p("common.cancel")))), (null == u ? void 0 : u.customerAgree) && a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, p("partner_conversion_status_desc")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("dl", {
                        className: "code_info_list"
                    }, a.a.createElement("dt", null, p("partner_conversion_status_date")), a.a.createElement("dd", null, a.a.createElement("span", {
                        className: "date"
                    }, a.a.createElement("strong", null, G))))))))), a.a.createElement("li", {
                        className: "item fold disactive"
                    }, a.a.createElement("h4", {
                        className: "tit"
                    }, p("partner.partnerjoin.complete.header")))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, a.a.createElement(c.a, {
                        i18nKey: "partner.partnerjoin.findapartner.desc",
                        components: [a.a.createElement(v.a, {
                            className: "link",
                            href: g.a.ENT_LINE_TAIWAN ? "".concat(S, "/tw/partner/sales-partner/") : "".concat(S, "/partner/sales-partner/")
                        })]
                    })), "jp" === x ? a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, p("partner.partnerjoin.desc1")), u ? a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, p("partner_conversion_reserv_guide_1")), a.a.createElement("li", null, p("partner_conversion_reserv_guide_2"))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, p("partner.partnerjoin.desc2"))), a.a.createElement("li", null, p("partner.partnerjoin.desc3"), " ", p("partner.partnerjoin.desc4")), a.a.createElement("li", null, p("partner.partnerjoin.desc7")), a.a.createElement("li", null, p("partner.partnerjoin.desc8"))) : a.a.createElement(a.a.Fragment, null, n ? a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, p("partner.partnerjoin.desc5"))) : a.a.createElement(a.a.Fragment, null, u && a.a.createElement(a.a.Fragment, null, a.a.createElement("li", null, p("partner_conversion_reserv_guide_1")), a.a.createElement("li", null, p("partner_conversion_reserv_guide_2"))), !u && a.a.createElement("li", null, p("partner.partnerjoin.desc1")), a.a.createElement("li", null, p("partner.partnerjoin.desc2")), a.a.createElement("li", null, p("partner.partnerjoin.desc3"), " ", p("partner.partnerjoin.desc4"))), l && a.a.createElement(a.a.Fragment, null, !u && a.a.createElement("li", null, p("partner.partnerjoin.desc7")), a.a.createElement("li", null, p("partner.partnerjoin.desc8"))))))))
                },
                P = n(175),
                D = n(1697),
                F = n(1698);

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var U = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                M = function(e) {
                    var t = e.data,
                        n = e.mergeData,
                        l = e.dataChanged,
                        s = e.reloadData,
                        u = Object(o.a)().t,
                        p = Object(d.e)().data,
                        b = p.region,
                        y = p.connectionInfos.ncp.connected,
                        E = p.isGsaas,
                        _ = Y(Object(r.useState)(!0), 2),
                        h = _[0],
                        N = _[1],
                        g = function() {
                            n({
                                adminAccessAllowYn: "Y" === t.adminAccessAllowYn ? "N" : "Y"
                            }), N(!1)
                        },
                        j = function() {
                            n({
                                developersAccessAllowYn: "Y" === t.developersAccessAllowYn ? "N" : "Y"
                            }), N(!1)
                        };
                    Object(r.useEffect)((function() {
                        t && N(!1)
                    }), [l]);
                    var O = "kr" === b && y;
                    return a.a.createElement(w.c, {
                        breadcrumbs: [{
                            label: u("gnb.partner")
                        }]
                    }, a.a.createElement(w.b, {
                        title: u("partner.mypartner.pgtit"),
                        className: "partners",
                        task: a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return U(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, Object(m.c)((function(e, t) {
                                                    return {
                                                        title: u("common.alert.confirmsave.tit"),
                                                        description: u("common.alert.confirmsave.desc.five"),
                                                        onConfirm: e,
                                                        onCancel: t
                                                    }
                                                }));
                                            case 2:
                                                return e.prev = 2, P.a.show(), e.next = 6, i.h.modifyPartnerRelation({
                                                    adminAccessAllowYn: t.adminAccessAllowYn,
                                                    developersAccessAllowYn: t.developersAccessAllowYn,
                                                    partnerDomainId: t.partner.domainId
                                                });
                                            case 6:
                                                P.a.hide(), Object(D.a)(u("common.toast.saved"));
                                            case 8:
                                                return e.prev = 8, s(), e.finish(8);
                                            case 11:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [2, , 8, 11]
                                    ])
                                })))
                            },
                            disabled: h
                        }, u("common.save")),
                        onLeave: function(e) {
                            return U(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!l) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(F.a)();
                                        case 3:
                                            return t.abrupt("return", e());
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, t && a.a.createElement(a.a.Fragment, null, (E || "Y" === t.partnerProfileDisplayYn) && a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("partner.mypartner.info.header")), E && O ? a.a.createElement("div", {
                        className: "partner_info"
                    }, a.a.createElement("p", {
                        className: "txt_guide"
                    }, a.a.createElement(c.a, {
                        i18nKey: "partner.mypartner.link.NCP.mypage",
                        components: [a.a.createElement(v.a, {
                            key: "partner.mypartner.link.NCP.mypage",
                            href: "".concat(f.a.NCP_CLOUD_URL, "/mypage/manage/partner")
                        })]
                    }))) : O ? a.a.createElement("p", {
                        className: "txt_guide"
                    }, a.a.createElement(c.a, {
                        i18nKey: "partner.mypartner.info.go_to_ncp",
                        components: [a.a.createElement(v.a, {
                            key: "partner.mypartner.info.go_to_ncp",
                            href: "".concat(f.a.NCP_CLOUD_URL, "/mypage/manage/partner")
                        })]
                    })) : a.a.createElement("div", {
                        className: "partner_info"
                    }, a.a.createElement("div", {
                        className: "logo"
                    }, t.partner.logoImageUrl && a.a.createElement("img", {
                        src: t.partner.logoImageUrl,
                        alt: ""
                    })), a.a.createElement("div", {
                        className: "lw_table tb_rows"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, u("partner.mypartner.info.lbl.name")), a.a.createElement("div", {
                        className: "lw_td"
                    }, t.partner.companyName)), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, u("partner.mypartner.info.lbl.phone")), a.a.createElement("div", {
                        className: "lw_td"
                    }, t.partner.telNo || "")), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, u("partner.mypartner.info.lbl.fax")), a.a.createElement("div", {
                        className: "lw_td"
                    }, t.partner.faxNo || "")), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, u("partner.mypartner.info.lbl.email")), a.a.createElement("div", {
                        className: "lw_td"
                    }, t.partner.partnerEmail || ""))), t.partner.description && a.a.createElement("div", {
                        className: "desc_cover"
                    }, a.a.createElement("div", {
                        className: "label"
                    }, u("partner.mypartner.info.lbl.info")), a.a.createElement("div", {
                        className: "desc_content"
                    }, t.partner.description.split("\n").map((function(e, t) {
                        return a.a.createElement(a.a.Fragment, {
                            key: t
                        }, e, a.a.createElement("br", null))
                    })))))), a.a.createElement("h4", {
                        className: "sub_title"
                    }, u("partner.mypartner.access.header")), !E && a.a.createElement("p", {
                        className: "txt_guide"
                    }, u("partner.mypartner.access.desc1")), a.a.createElement("div", {
                        className: "lw_table tb_rows tb_partners"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, "Admin"), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("span", {
                        className: "input_radio"
                    }, a.a.createElement("input", {
                        type: "radio",
                        id: "radio1",
                        className: "lw_radio",
                        name: "admin",
                        checked: "Y" === t.adminAccessAllowYn,
                        onChange: g
                    }), a.a.createElement("label", {
                        htmlFor: "radio1"
                    }, u("partner.mypartner.access.opn.allow"))), a.a.createElement("span", {
                        className: "input_radio"
                    }, a.a.createElement("input", {
                        type: "radio",
                        id: "radio2",
                        className: "lw_radio",
                        name: "admin",
                        checked: "N" === t.adminAccessAllowYn,
                        onChange: g
                    }), a.a.createElement("label", {
                        htmlFor: "radio2"
                    }, u("partner.mypartner.access.opn.disallow"))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, "Developer Console"), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("span", {
                        className: "input_radio"
                    }, a.a.createElement("input", {
                        type: "radio",
                        id: "radio3",
                        className: "lw_radio",
                        name: "dp",
                        checked: "Y" === t.developersAccessAllowYn,
                        onChange: j
                    }), a.a.createElement("label", {
                        htmlFor: "radio3"
                    }, u("partner.mypartner.access.opn.allow"))), a.a.createElement("span", {
                        className: "input_radio"
                    }, a.a.createElement("input", {
                        type: "radio",
                        id: "radio4",
                        className: "lw_radio",
                        name: "dp",
                        checked: "N" === t.developersAccessAllowYn,
                        onChange: j
                    }), a.a.createElement("label", {
                        htmlFor: "radio4"
                    }, u("partner.mypartner.access.opn.disallow")))))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, u("partner.mypartner.access.desc2")), a.a.createElement("li", null, u("partner.mypartner.access.desc3"))))))
                },
                K = n(28);

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return B(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? B(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var V = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                G = /^[\w~\-.]+@[\w~-]+(\.[\w~-]+)+$/,
                q = /^[0-9-*#+PT()]+$/,
                H = f.a.REGION,
                J = function(e) {
                    var t = e.handleClickCancel,
                        n = e.onSave,
                        c = Object(o.a)().t,
                        l = $(Object(r.useState)(), 2),
                        s = l[0],
                        u = l[1],
                        p = Object(d.e)().data,
                        f = $(Object(r.useState)(""), 2),
                        v = f[0],
                        b = f[1],
                        y = $(Object(r.useState)(""), 2),
                        E = y[0],
                        _ = y[1],
                        h = $(Object(r.useState)(""), 2),
                        N = h[0],
                        g = h[1],
                        j = $(Object(r.useState)(""), 2),
                        O = j[0],
                        x = j[1];
                    return Object(r.useEffect)((function() {
                        var e, t;
                        s ? (b(s.companyName || ""), _(s.companyTelNo || ""), g((null === (e = s.masterExternalEmail) || void 0 === e ? void 0 : e.split("@")[0]) || ""), x((null === (t = s.masterExternalEmail) || void 0 === t ? void 0 : t.split("@")[1]) || "")) : i.h.getCompanyInfoForPartner().then((function(e) {
                            var t = e.data;
                            return u(t)
                        }))
                    }), [s]), a.a.createElement(w.c, {
                        breadcrumbs: [{
                            label: c("gnb.partner")
                        }]
                    }, a.a.createElement(w.b, {
                        title: c("partner.partnerjoin.pgtit"),
                        className: "partners",
                        task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: t
                        }, c("kr" === H ? "common.cancel" : "common.prev")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: function() {
                                return V(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (v && E && N && O) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.next = 3, Object(m.c)((function(e, t) {
                                                    return {
                                                        title: c("partner.partnerjoin.free.require.alert"),
                                                        onConfirm: t
                                                    }
                                                }));
                                            case 3:
                                                if (q.test(E)) {
                                                    e.next = 6;
                                                    break
                                                }
                                                return e.next = 6, Object(m.c)((function(e, t) {
                                                    return {
                                                        title: c("partner.partnerjoin.cha.alert"),
                                                        onConfirm: t
                                                    }
                                                }));
                                            case 6:
                                                if (G.test("".concat(N, "@").concat(O))) {
                                                    e.next = 9;
                                                    break
                                                }
                                                return e.next = 9, Object(m.c)((function(e, t) {
                                                    return {
                                                        title: c("partner.partnerjoin.email.alert"),
                                                        onConfirm: t
                                                    }
                                                }));
                                            case 9:
                                                if (t = v.replace(/\s/g, "").toLowerCase(), !K.b.includes(t)) {
                                                    e.next = 13;
                                                    break
                                                }
                                                return e.next = 13, Object(m.c)((function(e, t) {
                                                    return {
                                                        title: c("partner.partnerjoin.name.alert", {
                                                            name: v
                                                        }),
                                                        onConfirm: t
                                                    }
                                                }));
                                            case 13:
                                                n({
                                                    companyName: v,
                                                    companyTelNo: E,
                                                    mailDomain: p.domain,
                                                    masterExternalEmail: "".concat(N, "@").concat(O)
                                                });
                                            case 14:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, c("common.save")))
                    }, s && a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "page_desc"
                    }, c("partner_conversion_company_info")), a.a.createElement("div", {
                        className: "lw_box"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, c("partner.partnerjoin.free.lbl.groupname")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("strong", null, p.domain))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("label", {
                        htmlFor: "corpname"
                    }, c("partner.partnerjoin.free.lbl.name"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("span", {
                        className: "input_box"
                    }, a.a.createElement("input", {
                        type: "text",
                        id: "corpname",
                        className: "lw_input",
                        value: v || "",
                        onChange: function(e) {
                            return b(e.target.value)
                        },
                        maxLength: 40
                    }))))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("label", {
                        htmlFor: "tel"
                    }, c("partner.partnerjoin.free.lbl.phone"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("span", {
                        className: "input_box half"
                    }, a.a.createElement("input", {
                        type: "text",
                        id: "tel",
                        className: "lw_input",
                        value: E || "",
                        onChange: function(e) {
                            return _(e.target.value)
                        },
                        maxLength: 30
                    }))))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("label", {
                        htmlFor: "email1"
                    }, c("partner.partnerjoin.free.lbl.email"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("span", {
                        className: "input_box half"
                    }, a.a.createElement("input", {
                        type: "text",
                        id: "email1",
                        className: "lw_input",
                        value: N,
                        onChange: function(e) {
                            return g(e.target.value)
                        }
                    })), a.a.createElement("span", {
                        className: "at"
                    }, "@"), a.a.createElement("span", {
                        className: "input_box"
                    }, a.a.createElement("label", {
                        htmlFor: "domain1",
                        className: "blind"
                    }, c("partner.partnerjoin.free.lbl.email")), a.a.createElement("input", {
                        type: "text",
                        id: "domain1",
                        className: "lw_input",
                        value: O,
                        onChange: function(e) {
                            return x(e.target.value)
                        }
                    }))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, c("partner.partnerjoin.free.desc4")), a.a.createElement("li", null, c("partner.partnerjoin.free.desc5"))))))), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, c("pay.upgrade.freetopaid.companyinfo.desc3")), a.a.createElement("li", null, c("partner.partnerjoin.free.desc3"))))))
                },
                W = n(2218),
                X = n(2290),
                Q = function(e) {
                    var t = e.invoiceNo,
                        n = e.onCancel,
                        r = e.onCompletePayment,
                        c = Object(o.a)().t,
                        l = Object(d.e)().data.region;
                    return a.a.createElement(w.c, {
                        breadcrumbs: [{
                            label: c("gnb.partner")
                        }]
                    }, "kr" === l ? a.a.createElement(X.a, {
                        type: "PARTNER",
                        invoiceNo: t,
                        onCancel: n,
                        onCompletePayment: r
                    }) : a.a.createElement(W.a, {
                        type: "PARTNER",
                        invoiceNo: t,
                        onCancel: n,
                        onCompletePayment: r
                    }))
                },
                z = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                };

            function Z(e) {
                return z(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                return t.abrupt("return", Object(m.c)((function(t) {
                                    return {
                                        type: "confirm",
                                        title: e,
                                        onConfirm: t
                                    }
                                })));
                            case 1:
                            case "end":
                                return t.stop()
                        }
                    }), t)
                })))
            }

            function ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return te(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? te(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function te(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ne, re = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function c(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, l)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };

            function ae() {
                var e = this,
                    t = Object(o.a)().t,
                    n = Object(l.h)(),
                    _ = ee(Object(y.d)(void 0), 3),
                    h = _[0],
                    N = _[1],
                    g = _[2],
                    w = ee(Object(r.useState)(), 2),
                    j = w[0],
                    O = w[1],
                    x = ee(Object(p.a)(h), 2),
                    C = x[0],
                    A = x[1],
                    S = Object(d.e)().data,
                    k = S.product,
                    I = S.domainId,
                    R = S.partnership,
                    P = S.isGsaas,
                    D = S.region,
                    F = ee(Object(r.useState)(ne.CONNECTION), 2),
                    Y = F[0],
                    L = F[1],
                    U = ee(Object(r.useState)(), 2),
                    K = U[0],
                    $ = U[1],
                    B = ee(Object(r.useState)(!1), 2),
                    V = B[0],
                    G = B[1],
                    q = !!C.added,
                    H = !j && (null == K ? void 0 : K.chargeAmount),
                    W = Object(v.b)({
                        externalBrowser: !0
                    }),
                    X = ee(Object(r.useState)([]), 2),
                    z = X[0],
                    te = X[1],
                    ae = function() {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, i.h.getPartnerRelation();
                                    case 3:
                                        t = e.sent, n = t.data, g(n), A(), e.next = 12;
                                        break;
                                    case 9:
                                        e.prev = 9, e.t0 = e.catch(0), console.warn(e.t0);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 9]
                            ])
                        })))
                    },
                    oe = function() {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (e.prev = 0, R) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 4, u.g.getConvertReservationInfo();
                                    case 4:
                                        return t = e.sent, n = t.data, O(n), e.abrupt("return", n);
                                    case 8:
                                        e.next = 13;
                                        break;
                                    case 10:
                                        e.prev = 10, e.t0 = e.catch(0), console.warn(e.t0);
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 10]
                            ])
                        })))
                    },
                    ce = function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, ae();
                                    case 3:
                                        if (!t) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 6, oe();
                                    case 6:
                                        return e.next = 8, u.g.getSubscriptions();
                                    case 8:
                                        n = e.sent.data.subscriptions, te(n);
                                    case 10:
                                        return e.prev = 10, G(!0), e.finish(10);
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 10, 13]
                            ])
                        })))
                    },
                    le = function(r) {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var o, l, i, p, f, d, b, y;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, s.c.checkCustomerApps(I, r);
                                    case 3:
                                        if (i = e.sent, !((p = i.data.notAllowedApps).length > 0)) {
                                            e.next = 8;
                                            break
                                        }
                                        return Object(m.e)({
                                            title: a.a.createElement(c.a, {
                                                i18nKey: "partner.partnerjoin.billing.invalidapp.alert_title"
                                            }),
                                            description: a.a.createElement(c.a, {
                                                i18nKey: "kr" === D ? "partner.partnerjoin.billing.invalidapp.alert_description" : "partner.partnerjoin.billing.invalidapp.alert_description2"
                                            }),
                                            onConfirm: m.e.close,
                                            children: a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                                                className: "app_list"
                                            }, p.map((function(e) {
                                                return e.name
                                            })).join(", ")), a.a.createElement("div", {
                                                className: "lwds_paragraph"
                                            }, a.a.createElement(v.a, {
                                                href: "/appdirectory/main",
                                                className: "link"
                                            }, a.a.createElement(c.a, {
                                                i18nKey: "kr" === D ? "goto_app_directory" : "goto_apps"
                                            }))))
                                        }), e.abrupt("return");
                                    case 8:
                                        return e.next = 10, oe();
                                    case 10:
                                        if (f = e.sent, !j || f) {
                                            e.next = 13;
                                            break
                                        }
                                        throw new Error("NOT_EXISTS_PARTNER_CONVERSION_RESERVATIONS");
                                    case 13:
                                        return e.next = 15, u.g.issueInvoice(E.b.OD_TO_PARTNER);
                                    case 15:
                                        if (d = e.sent, b = d.data, f || !((null == b ? void 0 : b.chargeAmount) > 0)) {
                                            e.next = 24;
                                            break
                                        }
                                        if ("kr" !== D) {
                                            e.next = 21;
                                            break
                                        }
                                        return e.next = 21, Object(m.c)((function(e, t) {
                                            return {
                                                title: a.a.createElement(c.a, {
                                                    i18nKey: "partner_conversion_unpaid_bill_alert"
                                                }),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 21:
                                        $(b), e.next = 31;
                                        break;
                                    case 24:
                                        if ("kr" !== D) {
                                            e.next = 29;
                                            break
                                        }
                                        return e.next = 27, Object(m.c)((function(e, n) {
                                            return {
                                                title: j ? t("partner_conversion_reservation_alert") : a.a.createElement(c.a, {
                                                    i18nKey: "partner_conversion_no_bill_alert"
                                                }),
                                                onConfirm: e,
                                                onCancel: n
                                            }
                                        }));
                                    case 27:
                                        e.next = 31;
                                        break;
                                    case 29:
                                        return e.next = 31, Object(m.c)((function(e, n) {
                                            return {
                                                type: "confirm",
                                                title: t("partner_approval_title"),
                                                onConfirm: e,
                                                onCancel: n
                                            }
                                        }));
                                    case 31:
                                        L(ne.INPUT_COMPANY_INFO), e.next = 54;
                                        break;
                                    case 34:
                                        if (e.prev = 34, e.t0 = e.catch(0), !Object(m.d)(e.t0)) {
                                            e.next = 38;
                                            break
                                        }
                                        throw e.t0;
                                    case 38:
                                        y = (null === (l = null === (o = e.t0.response) || void 0 === o ? void 0 : o.data) || void 0 === l ? void 0 : l.code) || (null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.message), e.t1 = y, e.next = "INVALID_PMNT_STATUS_UNPAID" === e.t1 ? 42 : "NOT_EXISTS_PARTNER_CONVERSION_RESERVATIONS" === e.t1 ? 51 : 54;
                                        break;
                                    case 42:
                                        if ("kr" !== D) {
                                            e.next = 47;
                                            break
                                        }
                                        return e.next = 45, Object(m.c)((function(e) {
                                            return {
                                                title: a.a.createElement(c.a, {
                                                    i18nKey: "partner.partnerjoin.billing.unpaid.alert"
                                                }),
                                                onConfirm: e
                                            }
                                        }));
                                    case 45:
                                        e.next = 49;
                                        break;
                                    case 47:
                                        return e.next = 49, Object(m.c)((function(e, n) {
                                            return {
                                                type: "alert",
                                                title: a.a.createElement(c.a, {
                                                    i18nKey: "pay.usagestatus.dashboard.unpaid.alert"
                                                }),
                                                description: a.a.createElement(c.a, {
                                                    i18nKey: "partner.partnerjoin.billing.unpaid.alert"
                                                }),
                                                confirmLabel: t("pay.usagestatus.dashboard.btn.pay"),
                                                onConfirm: e,
                                                cancelLabel: a.a.createElement(c.a, {
                                                    i18nKey: "common.cancel"
                                                }),
                                                onCancel: n
                                            }
                                        }));
                                    case 49:
                                        return n.push("/billing/billing-history"), e.abrupt("break", 54);
                                    case 51:
                                        return e.next = 53, Object(m.c)({
                                            type: "kr" === D ? "none" : "alert",
                                            title: a.a.createElement(c.a, {
                                                i18nKey: "partner.conversion.cancel.alert"
                                            }),
                                            onConfirm: function() {
                                                window.location.reload()
                                            }
                                        });
                                    case 53:
                                        return e.abrupt("break", 54);
                                    case 54:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 34]
                            ])
                        })))
                    };
                return Object(r.useEffect)((function() {
                    if (P && !R) return W.open("".concat(f.a.BRAND_SITE_URL, "/partner/sales-partner/")), void(window.location.href = "/");
                    ce(!0)
                }), []), V ? h && !["CON_READY", "READY"].includes(h.relationStatus) ? a.a.createElement(M, {
                    data: h,
                    mergeData: N,
                    dataChanged: q,
                    reloadData: ae
                }) : a.a.createElement(a.a.Fragment, null, Y === ne.CONNECTION && a.a.createElement(T, {
                    partnerData: h,
                    isFreeProduct: "kr" === D ? k.isFree : z.every((function(e) {
                        var t = e.productId;
                        return Object(b.f)(t)
                    })),
                    isChargeableProduct: "kr" === D ? k.isChargeable : z.some((function(e) {
                        var t = e.productId;
                        return Object(b.h)(t)
                    })),
                    conversionReservation: j,
                    onClickConnection: function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, le(t);
                                    case 2:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }), Y === ne.INPUT_COMPANY_INFO && a.a.createElement(J, {
                    handleClickCancel: function() {
                        return L(ne.CONNECTION)
                    },
                    onSave: function(n) {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, i.h.convertToPartner(n);
                                    case 3:
                                        if (r = e.sent, a = r.data, !H) {
                                            e.next = 13;
                                            break
                                        }
                                        if ("kr" !== D) {
                                            e.next = 10;
                                            break
                                        }
                                        L(ne.SETTLE_AND_TRANSITION), e.next = 12;
                                        break;
                                    case 10:
                                        return e.next = 12, Object(m.c)((function(e, n) {
                                            return {
                                                type: "alert",
                                                title: t("partner_conversion_unpaid_bill_alert"),
                                                confirmLabel: t("usagestatus.common.btn.overdue"),
                                                onConfirm: function() {
                                                    L(ne.SETTLE_AND_TRANSITION), m.c.close()
                                                },
                                                onCancel: n
                                            }
                                        }));
                                    case 12:
                                        return e.abrupt("return");
                                    case 13:
                                        if ("jp" !== D) {
                                            e.next = 16;
                                            break
                                        }
                                        return e.next = 16, Object(m.c)((function(e, n) {
                                            return {
                                                type: "confirm",
                                                title: t("partner.partnerjoin.free.complete.alert"),
                                                description: t("partner.partnerjoin.free.complete.alert_desc"),
                                                onConfirm: e,
                                                onCancel: n
                                            }
                                        }));
                                    case 16:
                                        if (!j) {
                                            e.next = 21;
                                            break
                                        }
                                        return e.next = 19, u.g.setConverReservationAgree();
                                    case 19:
                                        e.next = 23;
                                        break;
                                    case 21:
                                        return e.next = 23, u.g.convertToPartner({
                                            partnerId: parseInt(a.partnerDomainId, 10)
                                        });
                                    case 23:
                                        return e.next = 25, Z(t(j ? "partner_conversion_reservation_complete_alert" : "partner_conversion_complete_alert"));
                                    case 25:
                                        return e.next = 27, ce(!!j);
                                    case 27:
                                        L(ne.CONNECTION), e.next = 33;
                                        break;
                                    case 30:
                                        e.prev = 30, e.t0 = e.catch(0), console.error(e.t0);
                                    case 33:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 30]
                            ])
                        })))
                    }
                }), Y === ne.SETTLE_AND_TRANSITION && H && a.a.createElement(Q, {
                    invoiceNo: K.invoiceNo,
                    onCancel: function() {
                        return L(ne.CONNECTION)
                    },
                    onCompletePayment: function() {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("jp" !== D) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(m.c)((function(e) {
                                            return {
                                                type: "confirm",
                                                title: t("partner.partnerjoin.complete.alert"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 3:
                                        return e.next = 5, ce();
                                    case 5:
                                        L(ne.CONNECTION);
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                })) : null
            }! function(e) {
                e.CONNECTION = "CONNECTION", e.INPUT_COMPANY_INFO = "INPUT_COMPANY_INFO", e.SETTLE_AND_TRANSITION = "SETTLE_AND_TRANSITION"
            }(ne || (ne = {}))
        }
    }
]);
//# sourceMappingURL=1254.6a192d150f813ede97f9.js.map