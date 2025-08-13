(window.webpackJsonp = window.webpackJsonp || []).push([
    [1320], {
        2665: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return Q
            }));
            var r = n(0),
                a = n.n(r),
                o = n(139),
                c = n(1692),
                i = n(141),
                u = n(176),
                l = n(28),
                s = n(6),
                p = n(15),
                d = n(175),
                m = n(1693),
                b = n(84),
                f = n(32),
                S = n(216),
                y = n(1704),
                E = n(21),
                _ = n.n(E),
                A = n(7),
                v = n(44);

            function O(e) {
                return (O = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g(e) {
                return function(e) {
                    if (Array.isArray(e)) return R(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || I(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != O(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != O(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == O(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || I(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                if (e) {
                    if ("string" == typeof e) return R(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                }
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var T = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                C = s.a.HELP_CENTER_URL,
                x = s.a.GUIDE_URL,
                j = B;
            B.InAdvancedButton = function() {
                var e = Object(o.a)().t;
                return a.a.createElement("button", {
                    type: "button",
                    className: "btn_upgrade",
                    disabled: !0
                }, e("pay.options.btn.inadvanced"))
            }, B.NeedUpgradeButton = function() {
                var e = Object(o.a)().t;
                return a.a.createElement("button", {
                    type: "button",
                    className: "btn_upgrade",
                    disabled: !0
                }, e("pay.options.btn.needupgrade"))
            }, B.RegisterButton = function(e) {
                var t = this,
                    n = e.onSuccess,
                    c = e.disabled,
                    i = Object(o.a)().t,
                    l = Object(p.e)(),
                    s = l.data,
                    d = l.reloadGlobalData,
                    m = s.product,
                    b = s.partnership,
                    f = Object(r.useContext)(w),
                    S = f.priceSectionExpanded,
                    y = f.expandPriceSection,
                    E = f.collapsePriceSection,
                    _ = f.selectedPrice,
                    A = f.title,
                    O = f.code;
                return a.a.createElement("button", {
                    type: "button",
                    className: "btn_upgrade available",
                    onClick: function() {
                        return T(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (O) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (null === _ || S) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", y());
                                    case 4:
                                        if (!_) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.next = 7, Object(v.b)(i("pay.option.prod.extend_confrim.new.alert", {
                                            name: A,
                                            amount: null == _ ? void 0 : _.label
                                        }));
                                    case 7:
                                        e.next = 11;
                                        break;
                                    case 9:
                                        return e.next = 11, Object(v.b)(i("pay.options.apply-alert_1", {
                                            name: A
                                        }));
                                    case 11:
                                        return e.next = 13, u.c.registerOptionProduct(O, null == _ ? void 0 : _.id);
                                    case 13:
                                        d(), E(), n();
                                    case 16:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: m.isFree || m.isOld || b || c
                }, i("pay.options.btn.register"))
            }, B.ModifyButton = function(e) {
                var t = this,
                    n = e.onSuccess,
                    c = Object(o.a)().t,
                    i = Object(p.e)().data,
                    l = i.partnership,
                    s = i.product,
                    d = Object(r.useContext)(w),
                    m = d.priceSectionExpanded,
                    b = d.expandPriceSection,
                    f = d.collapsePriceSection,
                    S = d.selectedPrice,
                    y = d.title,
                    E = d.code;
                return a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return T(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (E) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (m) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", b());
                                    case 4:
                                        return e.next = 6, Object(v.b)(c("pay.option.prod.extend_confrim.modify.alert", {
                                            name: y,
                                            amount: null == S ? void 0 : S.label
                                        }));
                                    case 6:
                                        return e.next = 8, u.c.modifyOptionProduct(E, null == S ? void 0 : S.id);
                                    case 8:
                                        f(), n();
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: s.isOld || l
                }, c("gnb.upgrade"))
            }, B.UnregisterButton = function(e) {
                var t = this,
                    n = e.onSuccess,
                    l = Object(o.a)().t,
                    s = Object(p.e)(),
                    d = s.data,
                    m = s.reloadGlobalData,
                    y = d.partnership,
                    E = d.product,
                    _ = Object(r.useContext)(w),
                    O = _.collapsePriceSection,
                    N = _.code,
                    h = Object(S.b)((function() {
                        return T(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, u.c.getSubscription();
                                    case 2:
                                        return t = e.sent, n = t.data, e.abrupt("return", n.plan === u.b.ANNUAL_LICENSE || n.plan === u.b.ANNUAL_PREPAY_LICENSE);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }));
                return a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return T(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, o, s, p, d = this;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (N) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (t = function(e, t) {
                                                return T(d, void 0, void 0, regeneratorRuntime.mark((function n() {
                                                    var r;
                                                    return regeneratorRuntime.wrap((function(n) {
                                                        for (;;) switch (n.prev = n.next) {
                                                            case 0:
                                                                return r = [a.a.createElement(c.a, {
                                                                    i18nKey: "pay.options.cancel.drive.alert_2",
                                                                    components: [a.a.createElement(b.a, {
                                                                        href: "".concat(C, "/administrator/price-plan/paid-plan/penalty-fee-when-cancel-annual-contract/"),
                                                                        className: "point"
                                                                    })]
                                                                })], n.next = 3, Object(v.c)((function(n, a) {
                                                                    return {
                                                                        type: "alert",
                                                                        title: e,
                                                                        description: [].concat(g(h ? r : []), g(Object(A.isArray)(t) ? t : [t])),
                                                                        onConfirm: n,
                                                                        onCancel: a
                                                                    }
                                                                }));
                                                            case 3:
                                                            case "end":
                                                                return n.stop()
                                                        }
                                                    }), n)
                                                })))
                                            }, N !== f.a.DRIVE) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 6, t(a.a.createElement(c.a, {
                                            i18nKey: "pay.options.cancel.drive.alert_1",
                                            components: [a.a.createElement("em", {
                                                className: "red"
                                            })]
                                        }), l("pay.options.cancel.drive.alert_3"));
                                    case 6:
                                        if (N !== f.a.MAIL_ARCHIVING) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.next = 9, t(a.a.createElement(c.a, {
                                            i18nKey: "pay.options.cancel.message.acv.alert_2",
                                            components: [a.a.createElement("em", {
                                                className: "red"
                                            })]
                                        }));
                                    case 9:
                                        if (N !== f.a.MESSAGE_ARCHIVING) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 12, t(a.a.createElement(c.a, {
                                            i18nKey: "pay.options.cancel.message.acv.alert_1",
                                            components: [a.a.createElement("em", {
                                                className: "red"
                                            })]
                                        }));
                                    case 12:
                                        if (N !== f.a.SHARED_STORAGE) {
                                            e.next = 24;
                                            break
                                        }
                                        return e.next = 15, u.c.getSharedStorage();
                                    case 15:
                                        if (r = e.sent, !((o = r.data).usedQuota > o.baseQuota)) {
                                            e.next = 22;
                                            break
                                        }
                                        return e.next = 20, Object(v.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: l("pay.options.cancel.message.acv.alert_3"),
                                                description: [l("pay.options.cancel.message.acv.alert_4"), a.a.createElement(b.a, {
                                                    href: "".concat(x, "/jp/shared-storage/"),
                                                    className: "point"
                                                }, l("pay.options.cancel.shared-storage.guide.link"))],
                                                onConfirm: t
                                            }
                                        }));
                                    case 20:
                                        e.next = 24;
                                        break;
                                    case 22:
                                        return e.next = 24, t(l("pay.options.cancel.shared-storage.alert_1"));
                                    case 24:
                                        if (N !== f.a.BUSINESS_CONTACT) {
                                            e.next = 38;
                                            break
                                        }
                                        return e.next = 27, i.f.getSharedContactsCount();
                                    case 27:
                                        return s = e.sent, e.next = 30, u.c.getProduct(E.code).then((function(e) {
                                            return e.data.serviceInfo.contactMaxMemberCount
                                        }));
                                    case 30:
                                        if (p = e.sent, !(s > p)) {
                                            e.next = 36;
                                            break
                                        }
                                        return e.next = 34, Object(v.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: l("pay.options.cancel.extend-clients.alert_1"),
                                                description: [l("pay.options.cancel.extend-clients.alert_3"), a.a.createElement(b.a, {
                                                    href: "".concat(x, "/jp/contacts/contacts-guide/customers-clients/add-contact-to-customers-clients/#i-4"),
                                                    className: "point"
                                                }, l("pay.options.cancel.extend-clients.guide.link"))],
                                                onConfirm: t
                                            }
                                        }));
                                    case 34:
                                        e.next = 38;
                                        break;
                                    case 36:
                                        return e.next = 38, t(l("pay.options.cancel.extend-clients.alert_2"));
                                    case 38:
                                        return e.next = 40, u.c.unregisterOptionProduct(N);
                                    case 40:
                                        m(), O(), n();
                                    case 43:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: y
                }, l("pay.options.btn.unregister"))
            };
            var G, w = Object(r.createContext)({
                code: null,
                title: "",
                selectedPrice: null,
                priceSectionExpanded: void 0,
                expandPriceSection: function() {
                    return null
                },
                collapsePriceSection: function() {
                    return null
                }
            });

            function B(e) {
                var t, n = e.code,
                    c = e.title,
                    i = e.desc,
                    u = e.guideUri,
                    l = e.price,
                    s = e.buttons,
                    p = e.using,
                    d = Object(o.a)().t,
                    m = H(l) && l && 0 !== l.length ? l.findIndex((function(e) {
                        return e.selected
                    })) : -1,
                    y = h(Object(r.useState)(-1), 2),
                    E = y[0],
                    A = y[1];
                Object(r.useEffect)((function() {
                    A(m)
                }), [m, l.length]);
                var v = h(Object(S.d)((N(t = {}, f.a.SHARED_STORAGE, !1), N(t, f.a.BUSINESS_CONTACT, !1), t)), 2),
                    O = v[0],
                    g = v[1];
                return a.a.createElement("div", {
                    className: _()("item", {
                        using: p
                    })
                }, a.a.createElement("div", {
                    className: _()("summary", {
                        drive: n === f.a.DRIVE,
                        archive_messages: n === f.a.MESSAGE_ARCHIVING,
                        archive_mail: n === f.a.MAIL_ARCHIVING,
                        shared_storage: n === f.a.SHARED_STORAGE,
                        extend_clients: n === f.a.BUSINESS_CONTACT
                    })
                }, a.a.createElement("strong", {
                    className: "prod_name"
                }, c), a.a.createElement(b.a, {
                    href: u,
                    className: "link_plan_info"
                }, a.a.createElement("i", {
                    className: "blind"
                })), a.a.createElement("div", {
                    className: "prod_price"
                }, H(l) ? a.a.createElement("span", {
                    className: "plan"
                }, d("pay.plan.unit.range")) : a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "price"
                }, "￥ ", l), a.a.createElement("span", {
                    className: "plan"
                }, d("pay.plan.unit.montly")))), p && a.a.createElement("span", {
                    className: "prod_status"
                }, !0 === p ? d("main.mmbr.inuse") : p), a.a.createElement("p", {
                    className: "prod_description"
                }, i), H(l) && l.length > 0 && O[n] && a.a.createElement("div", {
                    className: "prod_plan_option"
                }, a.a.createElement("ul", null, l.map((function(e, t) {
                    var n = e.id,
                        r = e.label,
                        o = e.price;
                    return a.a.createElement("li", {
                        key: n,
                        className: _()({
                            selected: E === t
                        })
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_option",
                        onClick: function() {
                            return A(t)
                        }
                    }, a.a.createElement("strong", {
                        className: "option_value"
                    }, r), a.a.createElement("span", {
                        className: "price"
                    }, "￥ ", o, "/", d("common.month"))))
                })))), a.a.createElement(w.Provider, {
                    value: {
                        code: n,
                        title: c,
                        selectedPrice: H(l) ? l[E] : null,
                        priceSectionExpanded: O[n],
                        expandPriceSection: function() {
                            return g(N({}, n, !0))
                        },
                        collapsePriceSection: function() {
                            return g(N({}, n, !1))
                        }
                    }
                }, a.a.createElement("div", {
                    className: "btn_cover"
                }, s))))
            }

            function H(e) {
                return Array.isArray(e)
            }

            function D(e) {
                return (D = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function P(e) {
                return function(e) {
                    if (Array.isArray(e)) return M(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || U(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || U(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                if (e) {
                    if ("string" == typeof e) return M(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                }
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function V(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != D(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != D(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == D(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var K = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                L = s.a.GUIDE_DOCS_URL,
                q = [{
                    code: f.a.DRIVE,
                    subCodes: [f.b.DRIVE]
                }, {
                    code: f.a.MESSAGE_ARCHIVING,
                    subCodes: [f.b.MESSAGE_ARCHIVING]
                }, {
                    code: f.a.MAIL_ARCHIVING,
                    subCodes: [f.b.MAIL_ARCHIVING]
                }, {
                    code: f.a.SHARED_STORAGE,
                    subCodes: [f.b.SHARED_STORAGE_1TB, f.b.SHARED_STORAGE_5TB, f.b.SHARED_STORAGE_10TB, f.b.SHARED_STORAGE_25TB, f.b.SHARED_STORAGE_50TB, f.b.SHARED_STORAGE_100TB, f.b.SHARED_STORAGE_500TB]
                }, {
                    code: f.a.BUSINESS_CONTACT,
                    subCodes: [f.b.BUSINESS_CONTACT_250K, f.b.BUSINESS_CONTACT_500K, f.b.BUSINESS_CONTACT_1500K, f.b.BUSINESS_CONTACT_5000K]
                }],
                F = (V(G = {}, f.b.SHARED_STORAGE_1TB, 1), V(G, f.b.SHARED_STORAGE_5TB, 5), V(G, f.b.SHARED_STORAGE_10TB, 10), V(G, f.b.SHARED_STORAGE_25TB, 25), V(G, f.b.SHARED_STORAGE_50TB, 50), V(G, f.b.SHARED_STORAGE_100TB, 100), V(G, f.b.SHARED_STORAGE_500TB, 500), V(G, f.b.BUSINESS_CONTACT_250K, 25e4), V(G, f.b.BUSINESS_CONTACT_500K, 5e5), V(G, f.b.BUSINESS_CONTACT_1500K, 15e5), V(G, f.b.BUSINESS_CONTACT_5000K, 5e6), G);

            function Q() {
                var e = this,
                    t = Object(o.a)().t,
                    n = Object(p.e)(),
                    s = n.data,
                    E = n.reloadGlobalData,
                    _ = s.product,
                    A = s.partnership,
                    v = s.optionProducts,
                    O = s.domainStatusCode,
                    g = [l.e.STOP, l.e.WITHDRAW_STANDBY].includes(O),
                    N = Object(S.b)((function() {
                        return u.c.getSubscription().then((function(e) {
                            return e.data.plan === u.b.MONTHLY
                        }))
                    })),
                    h = Object(S.b)((function() {
                        return Promise.all(q.map((function(e) {
                            return Promise.all(e.subCodes.map((function(t) {
                                return u.c.getOptionProductDetail(e.code, t).then((function(e) {
                                    return e.data
                                }))
                            })))
                        })))
                    })),
                    I = k(Object(S.c)((function() {
                        return K(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (t = null == v ? void 0 : v.find((function(e) {
                                                return e.optionProductId === f.a.BUSINESS_CONTACT
                                            }))) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.abrupt("return", [0, 0]);
                                    case 3:
                                        return e.next = 5, i.f.getSharedContactsCount();
                                    case 5:
                                        return n = e.sent, r = F[t.subOptionId], a = Math.floor(n / r * 100), e.abrupt("return", [n, a]);
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [v], {
                        default: [0, 0]
                    }), 2),
                    R = I[0],
                    T = I[1],
                    C = k(Object(S.b)((function() {
                        return K(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, u.c.getSharedStorage().then((function(e) {
                                            return e.data
                                        }));
                                    case 2:
                                        return t = e.sent, n = t.usedQuota, r = t.totalQuota, a = Math.floor(n / r * 100), e.abrupt("return", [n, a]);
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), 2),
                    x = C[0],
                    G = C[1];
                return Object(r.useEffect)((function() {
                    h && h.length > 0 && "boolean" == typeof N ? d.a.hide() : d.a.show()
                }), [h, N]), a.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: _.isChargeable ? t("gnb.purchase") : t("gnb.upgrade")
                    }]
                }, a.a.createElement(m.b, {
                    className: "upgrade",
                    title: t("lnb.purchase.options"),
                    guide: "/adm-bloption-qm1"
                }, A ? a.a.createElement("p", {
                    className: "option_plan_heading"
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.options.cancel.partner-customer.alert",
                    components: [a.a.createElement(b.a, {
                        key: "0",
                        href: "/partners",
                        className: "link"
                    })]
                })) : _.isFree ? a.a.createElement("p", {
                    className: "option_plan_heading"
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.options-purchase.sub-title",
                    components: [a.a.createElement(b.a, {
                        key: "0",
                        href: "/upgrade/upgrade",
                        className: "link"
                    })]
                })) : _.isOld ? a.a.createElement("p", {
                    className: "option_plan_heading"
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.options-purchase.sub-title2",
                    components: [a.a.createElement(b.a, {
                        key: "0",
                        href: "/upgrade/upgrade",
                        className: "link"
                    })]
                })) : a.a.createElement("p", {
                    className: "option_plan_heading"
                }, t("pay.options.heading")), v && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "plan_cover"
                }, q.map((function(e, n) {
                    var r, o, i, u, l = null == h ? void 0 : h[n],
                        s = (r = {}, V(r, f.a.DRIVE, "".concat(L, "/adm-bloption-qm2")), V(r, f.a.MESSAGE_ARCHIVING, "".concat(L, "/adm-bloption-qm3")), V(r, f.a.MAIL_ARCHIVING, "".concat(L, "/adm-bloption-qm4")), V(r, f.a.SHARED_STORAGE, "".concat(L, "/adm-bloption-qm5")), V(r, f.a.BUSINESS_CONTACT, "".concat(L, "/adm-bloption-qm6")), r)[e.code],
                        p = function() {
                            if (!l) return "";
                            if ("boolean" != typeof N) return "";
                            if (1 === l.length) {
                                var n = l[0].priceInfo;
                                return Object(y.a)(N ? n.monthlyPrice : n.yearlyPrice)
                            }
                            return l.filter((function(t) {
                                if (e.code === f.a.SHARED_STORAGE || e.code === f.a.BUSINESS_CONTACT) {
                                    var n = null == v ? void 0 : v.find((function(t) {
                                        return t.optionProductId === e.code
                                    }));
                                    return !n || F[t.subOptionId] > F[n.subOptionId]
                                }
                                return !0
                            })).map((function(n, r) {
                                var a = n.priceInfo,
                                    o = e.code === f.a.BUSINESS_CONTACT ? t("option.product.contacts.max", {
                                        n: Object(y.a)(F[n.subOptionId])
                                    }) : e.code === f.a.SHARED_STORAGE ? "".concat(Object(y.a)(F[n.subOptionId]), "TB") : "";
                                return {
                                    id: n.subOptionId,
                                    label: o,
                                    price: Object(y.a)(N ? a.monthlyPrice : a.yearlyPrice),
                                    selected: 0 === r
                                }
                            }))
                        }(),
                        d = (u = null == v ? void 0 : v.find((function(t) {
                            var n = t.optionProductId;
                            return e.code === n
                        }))) ? e.code === f.a.SHARED_STORAGE ? "".concat(Object(y.a)(F[u.subOptionId]), "TB ").concat(t("main.sharedstorage.status.inuse")) : e.code === f.a.BUSINESS_CONTACT ? t("pay.options-purchase.contacts.usage.status", {
                            n: Object(y.a)(F[u.subOptionId])
                        }) : null : null,
                        m = d || !!(null == v ? void 0 : v.find((function(t) {
                            var n = t.optionProductId;
                            return e.code === n
                        }))),
                        b = e.code === f.a.DRIVE && _.isAdvanced ? a.a.createElement(j.InAdvancedButton, null) : e.code === f.a.MAIL_ARCHIVING && _.isStandard ? a.a.createElement(j.NeedUpgradeButton, null) : m ? e.code === f.a.SHARED_STORAGE || e.code === f.a.BUSINESS_CONTACT ? [a.a.createElement(j.UnregisterButton, {
                            onSuccess: E
                        })].concat(P(p.length >= 1 ? [a.a.createElement(j.ModifyButton, {
                            onSuccess: E
                        })] : [])) : a.a.createElement(j.UnregisterButton, {
                            onSuccess: E
                        }) : a.a.createElement(j.RegisterButton, {
                            onSuccess: E,
                            disabled: g || _.isTrial && (e.code === f.a.SHARED_STORAGE || e.code === f.a.BUSINESS_CONTACT)
                        }),
                        S = (o = {}, V(o, f.a.DRIVE, t("pay.option.drive.lbl")), V(o, f.a.MESSAGE_ARCHIVING, t("pay.option.message-archive.lbl")), V(o, f.a.MAIL_ARCHIVING, t("pay.option.mail-archive.lbl")), V(o, f.a.SHARED_STORAGE, t("pay.option.shared-storage.lbl")), V(o, f.a.BUSINESS_CONTACT, t("pay.option.contact.lbl")), o)[e.code],
                        A = (i = {}, V(i, f.a.DRIVE, t("pay.options.prod.drive.desc")), V(i, f.a.MESSAGE_ARCHIVING, t("pay.options.prod.archive_message.desc")), V(i, f.a.MAIL_ARCHIVING, t("pay.options.prod.archive_mail.desc")), V(i, f.a.SHARED_STORAGE, m ? t("pay.options.prod.extend_clients.desc", {
                            p: G,
                            n: "".concat(Object(y.a)(Object(y.c)(x, 1)), "TB")
                        }) : a.a.createElement(c.a, {
                            i18nKey: "pay.options.extend.storage.new.apply"
                        })), V(i, f.a.BUSINESS_CONTACT, m ? t("pay.options.prod.extend_clients.desc", {
                            p: T,
                            n: t("pay.usagestatus.option.contacts.detail", {
                                N: Object(y.a)(R)
                            })
                        }) : a.a.createElement(c.a, {
                            i18nKey: "pay.options.extend.clients.new.apply"
                        })), i)[e.code];
                    return a.a.createElement(j, {
                        key: e.code,
                        guideUri: s,
                        code: e.code,
                        title: S,
                        desc: A,
                        price: p,
                        buttons: b,
                        using: m
                    })
                }))), a.a.createElement("p", {
                    className: "lw_note"
                }, t("pay.options.note.unregister_yealy")))))
            }
        }
    }
]);
//# sourceMappingURL=1320.511d2fd4372078156dd1.js.map