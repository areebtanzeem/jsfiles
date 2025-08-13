(window.webpackJsonp = window.webpackJsonp || []).push([
    [1207], {
        1935: function(e, a, t) {
            "use strict";
            t.d(a, "a", (function() {
                return f
            })), t.d(a, "b", (function() {
                return b
            })), t.d(a, "f", (function() {
                return _
            })), t.d(a, "e", (function() {
                return v
            })), t.d(a, "d", (function() {
                return h
            })), t.d(a, "c", (function() {
                return k
            }));
            var n = t(0),
                r = t(7),
                l = t.n(r),
                c = t(1696),
                i = t(47);

            function o(e) {
                return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, a) {
                var t = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!t) {
                    if (Array.isArray(e) || (t = E(e)) || a && e && "number" == typeof e.length) {
                        t && (e = t);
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
                        t = t.call(e)
                    },
                    n: function() {
                        var e = t.next();
                        return c = e.done, e
                    },
                    e: function(e) {
                        i = !0, l = e
                    },
                    f: function() {
                        try {
                            c || null == t.return || t.return()
                        } finally {
                            if (i) throw l
                        }
                    }
                }
            }

            function u(e) {
                return function(e) {
                    if (Array.isArray(e)) return g(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || E(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, a) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    a && (n = n.filter((function(a) {
                        return Object.getOwnPropertyDescriptor(e, a).enumerable
                    }))), t.push.apply(t, n)
                }
                return t
            }

            function s(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? m(Object(t), !0).forEach((function(a) {
                        d(e, a, t[a])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : m(Object(t)).forEach((function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a))
                    }))
                }
                return e
            }

            function d(e, a, t) {
                return (a = function(e) {
                    var a = function(e, a) {
                        if ("object" != o(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, a || "default");
                            if ("object" != o(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == o(a) ? a : a + ""
                }(a)) in e ? Object.defineProperty(e, a, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[a] = t, e
            }

            function y(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || E(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, a) {
                if (e) {
                    if ("string" == typeof e) return g(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? g(e, a) : void 0
                }
            }

            function g(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var f = Object(n.createContext)(),
                b = Object(n.createContext)();

            function _(e) {
                for (var a = arguments.length, t = new Array(a > 1 ? a - 1 : 0), r = 1; r < a; r++) t[r - 1] = arguments[r];
                var o = 2 === t.length ? t : l.a.isPlainObject(t[0]) && l.a.isUndefined(t[1]) ? [t[0], l.a.identity] : l.a.isFunction(t[0]) && l.a.isUndefined(t[1]) ? [{}, t[0]] : [{}, l.a.identity],
                    p = y(o, 2),
                    u = p[0],
                    m = p[1],
                    d = Object(c.c)(),
                    E = Object(n.useState)(),
                    g = y(E, 2),
                    f = g[0],
                    b = g[1],
                    _ = Object(n.useState)(),
                    h = y(_, 2),
                    k = h[0],
                    N = h[1],
                    j = function(a) {
                        var t = s(s(s({}, u), a), i.a);
                        return d.get("".concat(e).concat(v(t))).then((function(e) {
                            var a = e.data;
                            return b(m(a))
                        })).catch(N)
                    };
                return {
                    data: f,
                    error: k,
                    query: j
                }
            }

            function v(e) {
                if (l.a.isEmpty(e)) return "";
                var a = Object.entries(e).reduce((function(e, a) {
                    var t = y(a, 2),
                        n = t[0],
                        r = t[1];
                    return null == r ? e : [].concat(u(e), ["".concat(n, "=").concat(encodeURIComponent(r))])
                }), []).join("&");
                return "?".concat(a)
            }

            function h(e, a) {
                a.level = 0, a.nodes = void 0;
                var t, n = p(e);
                try {
                    for (n.s(); !(t = n.n()).done;) {
                        for (var r = t.value, c = a, i = 1; i < r.level; i++) {
                            if (void 0 === c.nodes) {
                                r.level -= 1;
                                break
                            }
                            c = l.a.last(c.nodes)
                        }
                        c.nodes = [].concat(u(c.nodes || []), [r])
                    }
                } catch (e) {
                    n.e(e)
                } finally {
                    n.f()
                }
                return s({}, a)
            }

            function k(e, a) {
                var t, n, r = a.targetId,
                    l = a.destinationId,
                    c = a.direction,
                    i = [];
                ! function e(a) {
                    if (a.id !== r) {
                        i.push({
                            level: a.level,
                            orgUnitId: a.id
                        });
                        var n, l = p(a.nodes || []);
                        try {
                            for (l.s(); !(n = l.n()).done;) {
                                e(n.value)
                            }
                        } catch (e) {
                            l.e(e)
                        } finally {
                            l.f()
                        }
                    } else t = a
                }(e);
                for (var o = 0, m = 0, s = i; m < s.length; m++) {
                    var d = s[m];
                    if (void 0 !== n) {
                        if ("CHILD" === c && d.level < n) break;
                        if ("NEXT" === c && d.level <= n) break
                    }
                    d.orgUnitId === l && (n = "CHILD" === c ? d.level + 1 : d.level), o += 1
                }
                var y = [];
                return function e(a, t) {
                    y.push({
                        level: t,
                        orgUnitId: a.id
                    });
                    var n, r = p(a.nodes || []);
                    try {
                        for (r.s(); !(n = r.n()).done;) {
                            e(n.value, t + 1)
                        }
                    } catch (e) {
                        r.e(e)
                    } finally {
                        r.f()
                    }
                }(t, n), [].concat(u(i.slice(1, o)), y, u(i.slice(o)))
            }
        },
        1994: function(e, a, t) {
            "use strict";
            t.d(a, "a", (function() {
                return m
            }));
            var n = t(0),
                r = t.n(n),
                l = t(12),
                c = t.n(l),
                i = t(175),
                o = t(1693),
                p = t(84),
                u = t(37);

            function m(e) {
                var a = e.pageTitle,
                    t = e.title,
                    l = e.description,
                    c = e.linkLabel,
                    m = e.linkUrl,
                    s = e.loadingContent,
                    d = e.redirectOnMount,
                    y = void 0 === d || d,
                    E = Object(p.b)({
                        externalBrowser: !0
                    });
                Object(n.useEffect)((function() {
                    y && m && (i.a.show({
                        content: s
                    }), setTimeout((function() {
                        i.a.hide(), E.open(m, "_blank")
                    }), 2e3))
                }), []);
                return r.a.createElement(o.b, {
                    className: "member fix_layout",
                    bodyClassName: "ly_support",
                    title: a
                }, r.a.createElement("div", {
                    className: "error_wrap not_support"
                }, r.a.createElement("div", {
                    className: "inner_cover"
                }, r.a.createElement("div", {
                    className: "hero"
                }, t), r.a.createElement("p", {
                    className: "msg"
                }, l), r.a.createElement("div", {
                    className: "btn_cover"
                }, m && r.a.createElement("a", {
                    href: m,
                    className: "lw_btn",
                    onClick: Object(u.a)((function() {
                        E.open(m, "_blank")
                    }))
                }, c)))))
            }
            m.propTypes = {
                pageTitle: c.a.node.isRequired,
                title: c.a.node,
                description: c.a.node,
                linkLabel: c.a.node,
                linkUrl: c.a.string,
                loadingContent: c.a.node,
                redirectOnMount: c.a.bool
            }
        },
        2011: function(e, a, t) {
            "use strict";
            t.d(a, "a", (function() {
                return c
            }));
            var n = t(6),
                r = t(15),
                l = n.a.REGION;

            function c() {
                var e = Object(r.e)().data.connectionInfos;
                return "jp" === l || !!(null == e ? void 0 : e.ncp.connected)
            }
        },
        2048: function(e, a, t) {
            "use strict";

            function n(e, a, t) {
                if (e) return Object.prototype.hasOwnProperty.call(a, e) ? a[e] : t
            }
            t.d(a, "a", (function() {
                return n
            }))
        },
        2171: function(e, a, t) {
            "use strict";
            t.d(a, "a", (function() {
                return _
            }));
            var n = t(0),
                r = t.n(n),
                l = t(21),
                c = t.n(l),
                i = t(45),
                o = t(139),
                p = t(1692),
                u = t(31),
                m = t(176),
                s = t(1733),
                d = t(15),
                y = t(32),
                E = t(216),
                g = t(2048),
                f = t(1771),
                b = function(e, a, t, n) {
                    return new(t || (t = Promise))((function(r, l) {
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
                            var a;
                            e.done ? r(e.value) : (a = e.value, a instanceof t ? a : new t((function(e) {
                                e(a)
                            }))).then(c, i)
                        }
                        o((n = n.apply(e, a || [])).next())
                    }))
                };

            function _() {
                var e, a, t = Object(o.a)().t,
                    l = Object(u.h)(),
                    c = Object(n.useContext)(f.a).state,
                    m = Object(d.e)(),
                    y = m.data,
                    E = m.reloadGlobalData,
                    g = Object(n.useRef)(y.product);
                Object(n.useEffect)((function() {
                    E()
                }), []);
                var b = g.current.isTrial && !(null === (e = c.product) || void 0 === e ? void 0 : e.isTrial);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "contents_body"
                }, r.a.createElement("div", {
                    className: "upgrade_complete"
                }, r.a.createElement("div", {
                    className: "hero"
                }, r.a.createElement("p", {
                    className: "msg"
                }, b ? r.a.createElement(p.a, {
                    i18nKey: "pay.upgrade.trialtopaid.alert.complete"
                }) : r.a.createElement(p.a, {
                    i18nKey: "pay.upgrade.step.complete.done",
                    components: [r.a.createElement("strong", {
                        className: "prod_name"
                    })],
                    values: {
                        product: "".concat((null === (a = c.product) || void 0 === a ? void 0 : a.isAdvanced) ? t("pay.word.item.advanced.extension") : t("pay.word.item.standard.extension"))
                    }
                })), !i.isMobile && r.a.createElement(s.a, {
                    className: "link_view_plan",
                    onClick: function() {
                        return l.push("/pay/usage-status")
                    }
                }, t("pay.upgrade.step.complete.myproduct")))), r.a.createElement("div", {
                    className: "other_option"
                }, r.a.createElement("div", {
                    className: "hero"
                }, r.a.createElement("strong", {
                    className: "title"
                }, t("pay.upgrade.step.complete.more.tit")), r.a.createElement("p", {
                    className: "desc"
                }, t("pay.upgrade.step.complete.more.desc")), i.isMobile ? r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("p", {
                    className: "desc"
                }, t("pay.upgrade.step.complete.more.desc2.mobile"))) : r.a.createElement(s.a, {
                    className: "link_view_plan",
                    onClick: function() {
                        return l.push("/pay/options")
                    }
                }, t("pay.upgrade.step.complete.more.options"))), r.a.createElement("div", {
                    className: "plan_cover"
                }, r.a.createElement(v, {
                    type: "drive"
                }), r.a.createElement(v, {
                    type: "archive"
                }), r.a.createElement(v, {
                    type: "shared_storage"
                })))))
            }

            function v(e) {
                var a = this,
                    t = e.type,
                    n = Object(o.a)().t,
                    l = Object(u.h)(),
                    s = Object(g.a)(t, {
                        drive: "drive",
                        archive: "archive",
                        shared_storage: "shared_storage"
                    }),
                    d = Object(g.a)(t, {
                        drive: n("pay.upgrade.plan.compare.drive"),
                        archive: n("pay.upgrade.plan.compare.archive"),
                        shared_storage: n("pay.upgrade.plan.compare.sstrg")
                    }),
                    f = Object(g.a)(t, {
                        drive: n("pay.options.prod.drive.desc"),
                        archive: n("pay.options.prod.archive.desc"),
                        shared_storage: r.a.createElement(p.a, {
                            i18nKey: "pay.options.extend.storage.new.apply"
                        })
                    }),
                    _ = Object(E.b)((function() {
                        return b(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("shared_storage" !== t) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", n("pay.plan.unit.range"));
                                    case 2:
                                        if ("drive" !== t) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", m.c.getOptionProductDetail(y.a.DRIVE, y.b.DRIVE).then((function(e) {
                                            var a = e.data;
                                            return "¥ ".concat(a.priceInfo.yearlyPrice, " / ").concat(n("pay.plan.unit.yearly"))
                                        })));
                                    case 4:
                                        if ("archive" !== t) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.abrupt("return", m.c.getOptionProductDetail(y.a.MAIL_ARCHIVING, y.b.MAIL_ARCHIVING).then((function(e) {
                                            var a = e.data;
                                            return "¥ ".concat(a.priceInfo.yearlyPrice, " / ").concat(n("pay.plan.unit.yearly"))
                                        })));
                                    case 6:
                                        return e.abrupt("return", "");
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }));
                return r.a.createElement("div", {
                    className: "item"
                }, r.a.createElement("div", {
                    className: c()("summary", s),
                    role: "button",
                    tabIndex: -1,
                    onClick: i.isMobile ? void 0 : function() {
                        return l.push("/pay/options")
                    },
                    style: {
                        cursor: "pointer"
                    }
                }, r.a.createElement("strong", {
                    className: "prod_name"
                }, d), r.a.createElement("div", {
                    className: "prod_price"
                }, _), r.a.createElement("p", {
                    className: "prod_description"
                }, f)))
            }
        },
        2172: function(e, a, t) {
            "use strict";
            t.d(a, "a", (function() {
                return k
            }));
            var n = t(0),
                r = t.n(n),
                l = t(21),
                c = t.n(l),
                i = t(139),
                o = t(1692),
                p = t(1999),
                u = t.n(p),
                m = t(176),
                s = t(6),
                d = t(15),
                y = t(84),
                E = t(216),
                g = t(1965),
                f = t(1771);

            function b(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return _(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var v = function(e, a, t, n) {
                    return new(t || (t = Promise))((function(r, l) {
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
                            var a;
                            e.done ? r(e.value) : (a = e.value, a instanceof t ? a : new t((function(e) {
                                e(a)
                            }))).then(c, i)
                        }
                        o((n = n.apply(e, a || [])).next())
                    }))
                },
                h = s.a.GUIDE_DOCS_URL;

            function k() {
                var e, a, t = this,
                    l = Object(i.a)().t,
                    p = Object(n.useContext)(f.a),
                    s = p.goPrevStep,
                    _ = p.goNextStep,
                    k = p.state,
                    j = Object(d.e)().ui.view,
                    O = b(Object(n.useState)(null !== (e = k.plan) && void 0 !== e ? e : "yearly"), 2),
                    w = O[0],
                    K = O[1],
                    S = b(Object(n.useState)(null !== (a = k.license) && void 0 !== a ? a : 0), 2),
                    R = S[0],
                    A = S[1],
                    x = Object(E.b)((function() {
                        return m.c.getSubscription().then((function(e) {
                            var a = e.data;
                            return A(a.member), a
                        }))
                    })),
                    q = Object(E.b)((function() {
                        return v(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (k.product) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.abrupt("return", m.c.getProduct(k.product.code).then((function(e) {
                                            return e.data
                                        })));
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    })),
                    C = x && R >= x.member && R <= 1e6,
                    P = "monthly" === w || C,
                    I = [r.a.createElement("div", {
                        key: "0",
                        className: c()("option_box", {
                            selected: "yearly" === w
                        }),
                        onClick: function() {
                            return K("yearly")
                        }
                    }, r.a.createElement("div", {
                        className: "option"
                    }, r.a.createElement("strong", {
                        className: "title"
                    }, l("pay.upgrade.step.select-payment.yearly")), r.a.createElement("span", {
                        className: "side_note"
                    }, l("pay.upgrade.freetopaid.chooseplan.annualoptiondetail")), r.a.createElement("div", {
                        className: "plan_price"
                    }, r.a.createElement("span", {
                        className: "price"
                    }, "¥ ", null == q ? void 0 : q.priceInfo.yearlyPrice), r.a.createElement("span", {
                        className: "unit"
                    }, l("pay.plan.unit.monthly"))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.annualoption_desc1")), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.annualoption_desc2"), " ", l("pay.upgrade.freetopaid.chooseplan.annualoption_desc3")), r.a.createElement("li", null, r.a.createElement(o.a, {
                        i18nKey: "pay.upgrade.trialtopaid.chooseplan.annualoption_desc3",
                        components: [r.a.createElement(N, {
                            href: "".concat(h, "/adm-blupgrade-plan-qm2")
                        })]
                    })), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.annualoption_desc5"))), r.a.createElement("div", {
                        className: "license_count"
                    }, r.a.createElement("div", {
                        className: "label"
                    }, l("pay.upgrade.freetopaid.chooseplan.license"), r.a.createElement("div", {
                        className: "tooltip_cover"
                    }, r.a.createElement(y.a, {
                        href: "".concat(h, "/adm-blupgrade-plan-qm2"),
                        className: "ico_help"
                    }))), r.a.createElement("p", {
                        className: "fm_license"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: c()("lw_input", {
                            invalid: !C
                        }),
                        value: R,
                        onChange: function(e) {
                            var a = e.currentTarget;
                            A(Number(a.value.replace(/[^0-9]/g, "").replace(/^0+/, "")))
                        }
                    }), r.a.createElement("strong", null, l("mail.general.attachment.common.count.lbl")), r.a.createElement("span", {
                        className: "infor"
                    }, l("pay.upgrade.freetopaid.chooseplan.currnetmember_count", {
                        0: null == x ? void 0 : x.member
                    })))))), r.a.createElement("div", {
                        key: "1",
                        className: c()("option_box", {
                            selected: "monthly" === w
                        }),
                        onClick: function() {
                            return K("monthly")
                        }
                    }, r.a.createElement("div", {
                        className: "option"
                    }, r.a.createElement("strong", {
                        className: "title"
                    }, l("pay.upgrade.step.select-payment.monthly")), r.a.createElement("div", {
                        className: "plan_price"
                    }, r.a.createElement("span", {
                        className: "price"
                    }, "¥ ", null == q ? void 0 : q.priceInfo.monthlyPrice), r.a.createElement("span", {
                        className: "unit"
                    }, l("pay.plan.unit.monthly"))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc1")), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc2")), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc3")))))],
                    T = Object(n.useRef)();
                return Object(n.useEffect)((function() {
                    var e;
                    null === (e = T.current) || void 0 === e || e.slickGoTo("yearly" === w ? 0 : 1)
                }), [w]), r.a.createElement(r.a.Fragment, null, r.a.createElement(g.a, {
                    stepContext: f.a
                }), r.a.createElement("h4", {
                    className: "step_title"
                }, l("pay.upgrade.step.select_plan.desc")), j === d.d.SMALL ? r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "plan_option_nav"
                }, r.a.createElement("ul", null, r.a.createElement("li", {
                    className: c()({
                        selected: "yearly" === w
                    })
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return K("yearly")
                    }
                }, l("pay.upgrade.step.select-payment.yearly"))), r.a.createElement("li", {
                    className: c()({
                        selected: "monthly" === w
                    })
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return K("monthly")
                    }
                }, l("pay.upgrade.step.select-payment.monthly")))), r.a.createElement("p", {
                    className: "desc"
                }, r.a.createElement(o.a, {
                    i18nKey: "pay.upgrade.promo.annual",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })]
                }))), r.a.createElement(u.a, {
                    ref: T,
                    className: "plan_option item_count_2",
                    dots: !1,
                    arrows: !1,
                    infinite: !1,
                    centerMode: !0,
                    centerPadding: "16px",
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    beforeChange: function(e, a) {
                        return K(0 === a ? "yearly" : "monthly")
                    }
                }, I)) : r.a.createElement("div", {
                    className: "plan_option item_count_2"
                }, I), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, l("pay.upgrade.freetopaid.desc1")), r.a.createElement("li", null, r.a.createElement(o.a, {
                    i18nKey: "pay.upgrade.freetopaid.desc2",
                    components: [r.a.createElement(y.a, {
                        key: "0",
                        href: "https://line.worksmobile.com/jp/contactus/join/"
                    })]
                })), r.a.createElement("li", null, r.a.createElement(o.a, {
                    key: "3",
                    i18nKey: "pay.upgrade.freetopaid.desc3",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })]
                })), r.a.createElement("li", null, l("pay.upgrade.freetopaid.desc4"))), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return s()
                    }
                }, l("common.prev")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return _({
                            plan: w,
                            license: R
                        })
                    },
                    disabled: !P
                }, l("common.next"))))
            }

            function N(e) {
                return r.a.createElement("strong", null, r.a.createElement(y.a, Object.assign({}, e)))
            }
        },
        2194: function(e, a, t) {
            "use strict";
            t.d(a, "a", (function() {
                return f
            }));
            var n = t(0),
                r = t.n(n),
                l = t(45),
                c = t(139),
                i = t(1692),
                o = t(31),
                p = t(1696),
                u = t(44),
                m = t(6),
                s = t(32),
                d = t(15);

            function y(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return E(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? E(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var g = m.a.ADMIN_URL;

            function f() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    a = e.limit,
                    t = void 0 === a ? 18e5 : a,
                    E = e.interval,
                    f = void 0 === E ? 1e3 : E,
                    b = Object(c.a)(),
                    _ = b.t,
                    v = Object(o.i)(),
                    h = Object(n.useRef)(),
                    k = Object(n.useRef)(),
                    N = Object(n.useRef)(),
                    j = Object(d.e)().data.product,
                    O = Object(p.d)([], {
                        method: "get",
                        url: m.g ? void 0 : "/pay/p/pay/v1/subscription",
                        default: {
                            productId: j.code
                        }
                    }),
                    w = y(O, 1),
                    K = y(w[0], 2),
                    S = K[0],
                    R = K[1];
                Object(n.useLayoutEffect)((function() {
                    return function() {
                        clearTimeout(h.current), clearInterval(k.current)
                    }
                }), [v]);
                var A = function() {
                    N.current = S, h.current = setTimeout((function() {
                        clearInterval(k.current)
                    }), t), k.current = setInterval((function() {
                        R().then((function(e) {
                            var a = N.current.productId;
                            if (a !== e.productId)
                                if (clearTimeout(h.current), clearInterval(k.current), l.isIOS) window.location.href = "".concat(g);
                                else {
                                    var t = new s.c(a).isTrial;
                                    Object(u.c)({
                                        className: "ly_upgraded",
                                        title: t ? r.a.createElement(i.a, {
                                            i18nKey: "pay.upgrade.trialtopaid.alert.complete",
                                            components: [r.a.createElement("br", {
                                                key: "0"
                                            })]
                                        }) : _("pay.upgrade.freetopaid.alert.complete_lt"),
                                        children: t ? r.a.createElement("span", {
                                            className: "img_paid"
                                        }) : r.a.createElement("span", {
                                            className: "img_upgrade"
                                        }),
                                        onConfirm: function() {
                                            u.c.close(), window.location.href = "".concat(g, "/upgrade/usage-status")
                                        }
                                    })
                                }
                        }))
                    }), f)
                };
                return A
            }
        },
        2574: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return Ut
            }));
            var n = t(0),
                r = t.n(n),
                l = t(139),
                c = t(1692),
                i = t(6),
                o = t(15),
                p = t(1693),
                u = t(45),
                m = t(32),
                s = t(1735),
                d = t(2011),
                y = t(2171),
                E = t(2104),
                g = t(176),
                f = t(44),
                b = t(2199),
                _ = t(1965),
                v = t(1771),
                h = function(e, a, t, n) {
                    return new(t || (t = Promise))((function(r, l) {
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
                            var a;
                            e.done ? r(e.value) : (a = e.value, a instanceof t ? a : new t((function(e) {
                                e(a)
                            }))).then(c, i)
                        }
                        o((n = n.apply(e, a || [])).next())
                    }))
                };

            function k() {
                var e, a = this,
                    t = Object(l.a)().t,
                    c = Object(o.e)().data,
                    i = c.product,
                    p = c.isDomainUse,
                    u = Object(n.useContext)(v.a),
                    m = u.goPrevStep,
                    s = u.goNextStep,
                    d = u.state;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(_.a, {
                    stepContext: v.a
                }), r.a.createElement("div", {
                    className: "history_box"
                }, r.a.createElement(b.a, null)), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return m()
                    }
                }, t("common.prev")), !p && (i.isLite && (null === (e = d.product) || void 0 === e ? void 0 : e.isAdvanced) || i.isStandard) ? r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return s()
                    }
                }, t("common.next")) : r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return h(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (d.product) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, Object(f.b)({
                                            title: t("pay.upgrade.domainownership.alert_confirm"),
                                            confirmLabel: t("pay.upgrade.btn.upgrade")
                                        });
                                    case 4:
                                        return e.next = 6, g.c.upgradeProduct(d.product.code);
                                    case 6:
                                        s();
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, t("pay.upgrade.btn.upgrade"))))
            }
            var N = t(21),
                j = t.n(N),
                O = t(46),
                w = t(215),
                K = t(1694),
                S = t(145),
                R = t(109),
                A = t(84),
                x = t(216),
                q = t(1998),
                C = t(37),
                P = t(1930);

            function I(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return T(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? T(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var L = function(e, a, t, n) {
                    return new(t || (t = Promise))((function(r, l) {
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
                            var a;
                            e.done ? r(e.value) : (a = e.value, a instanceof t ? a : new t((function(e) {
                                e(a)
                            }))).then(c, i)
                        }
                        o((n = n.apply(e, a || [])).next())
                    }))
                },
                D = i.a.GUIDE_DOCS_URL;

            function U() {
                var e = this,
                    a = Object(l.a)().t,
                    t = Object(o.e)().data,
                    i = t.user,
                    p = t.region,
                    u = Object(n.useContext)(v.a),
                    m = u.goPrevStep,
                    s = u.goNextStep,
                    d = u.state,
                    y = I(Object(n.useState)(""), 2),
                    E = y[0],
                    b = y[1],
                    h = I(Object(n.useState)(""), 2),
                    k = h[0],
                    N = h[1],
                    w = I(Object(n.useState)(!1), 2),
                    K = w[0],
                    S = w[1],
                    R = I(Object(n.useState)(!1), 2),
                    x = R[0],
                    T = R[1];
                Object(n.useEffect)((function() {
                    b("")
                }), [K]), Object(n.useEffect)((function() {
                    N(""), T(!1)
                }), [E]);
                var U = function() {
                    return L(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (E && !k) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return");
                                case 2:
                                    if (!/\?|%|#|\/|\[|\]|;/.test(E) && !E.includes("..") && "." !== E) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", N(a("domain.addalias.ertxt.nonexistent")));
                                case 4:
                                    if (!K) {
                                        e.next = 7;
                                        break
                                    }
                                    if (!(E.length < 2 || E.length > 22)) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.abrupt("return", N(a("unavailable.domain.format.alert")));
                                case 7:
                                    return t = K ? W(E) : E, e.next = 10, O.h.validateNewDomain(t).catch((function(e) {
                                        throw N(e.message), e
                                    }));
                                case 10:
                                    return e.next = 12, O.h.activeDomainAuthForUpgrade(t);
                                case 12:
                                    if (n = e.sent, r = n.data, !K) {
                                        e.next = 19;
                                        break
                                    }
                                    if (!r.isValid) {
                                        e.next = 17;
                                        break
                                    }
                                    return e.abrupt("return", T(!0));
                                case 17:
                                    e.next = 24;
                                    break;
                                case 19:
                                    if (!r.isValid) {
                                        e.next = 23;
                                        break
                                    }
                                    return e.next = 22, V();
                                case 22:
                                    return e.abrupt("return", s());
                                case 23:
                                    M.open(Object.assign(Object.assign({}, d), {
                                        domain: E,
                                        upgrade: V,
                                        onSuccess: s
                                    }));
                                case 24:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };

                function V(e) {
                    return L(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    if (d.product) {
                                        t.next = 2;
                                        break
                                    }
                                    return t.abrupt("return");
                                case 2:
                                    return t.next = 4, Object(f.b)({
                                        title: a("pay.upgrade.domainownership.alert_confirm"),
                                        confirmLabel: a("pay.upgrade.btn.upgrade")
                                    });
                                case 4:
                                    return t.next = 6, g.c.upgradeProduct(d.product.code, null != e ? e : E);
                                case 6:
                                    return t.next = 8, Object(f.c)((function(t) {
                                        return {
                                            title: a("pay.upgrade.freetopaid.alert.complete_bsprm_tit"),
                                            description: [a("pay.upgrade.domainownership.alert_complete_desc1"), a("pay.upgrade.domainownership.alert_complete_desc2"), r.a.createElement("span", {
                                                className: "alert"
                                            }, a("pay.upgrade.domainownership.alert_complete_desc3")), r.a.createElement("span", {
                                                className: "alert"
                                            }, a("pay.upgrade.step.domain-check.alert"), ":", " ", "".concat(i.accountId.split("@")[0], "@").concat(null != e ? e : E))],
                                            onConfirm: t
                                        }
                                    }));
                                case 8:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                }
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(_.a, {
                    stepContext: v.a
                }), r.a.createElement("div", {
                    className: "ly_chk_domain"
                }, r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: j()("domain_setup", {
                        required: !K,
                        free_domain: K
                    })
                }, r.a.createElement("p", {
                    className: "tit"
                }, d.product && r.a.createElement(c.a, {
                    i18nKey: "domain_setting_title",
                    components: [r.a.createElement("strong", {
                        className: "point"
                    })],
                    values: {
                        product: Object(P.c)(p)[d.product.code]
                    }
                })), r.a.createElement("p", {
                    className: "txt"
                }, K ? r.a.createElement(c.a, {
                    i18nKey: "free.domain.desc"
                }) : r.a.createElement(c.a, {
                    i18nKey: "domain_setting_desc"
                }))), r.a.createElement("div", {
                    className: "fm_domain"
                }, r.a.createElement("p", null, a(K ? "input.free.domain" : "input.own.domain")), r.a.createElement("div", {
                    className: "fm"
                }, r.a.createElement("span", {
                    className: "label_id"
                }, "ID@"), r.a.createElement("input", {
                    type: "text",
                    className: j()({
                        invalid: !!k
                    }),
                    placeholder: "ex. ".concat(K ? "company_name" : "lineworks.com"),
                    value: E,
                    onChange: function(e) {
                        var a = e.currentTarget;
                        b(a.value)
                    },
                    onKeyDown: function(e) {
                        return 13 === e.keyCode && U()
                    }
                }), K && r.a.createElement("span", {
                    className: "label_domain"
                }, ".", q.a[0]), r.a.createElement("button", {
                    type: "button",
                    onClick: U,
                    disabled: !E || !!k
                }, a("pay.upgrade.domaininput.btn"))), r.a.createElement("p", {
                    className: "msg_alert"
                }, k)), K ? r.a.createElement("p", {
                    className: "link_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: "use_own_domain",
                    onClick: Object(C.a)((function() {
                        return S(!1)
                    }))
                }, a("set.up.own.domain.link"))) : r.a.createElement(r.a.Fragment, null, r.a.createElement("strong", {
                    className: "notice_title"
                }, a("no.domain.title")), r.a.createElement("p", {
                    className: "notice_desc"
                }, a("no.domain.desc"), " ", r.a.createElement("a", {
                    href: "#",
                    className: "use_free_domain",
                    onClick: Object(C.a)((function() {
                        return S(!0)
                    }))
                }, a("use.free.domain.link")))), r.a.createElement("ul", {
                    className: "notice"
                }, !K && r.a.createElement("li", null, a("pay.upgrade.domaininput.desc1"), r.a.createElement(A.a, {
                    href: "".concat(D, "/adm-blupgrade-mxqm"),
                    className: "link_help"
                }, a("mmbr.bulk.add.id.help"))), r.a.createElement("li", null, a("pay.upgrade.domaininput.desc2"), " ", K && r.a.createElement("br", null), r.a.createElement("span", {
                    className: "infor"
                }, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.domaininput.desc_example",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    }), r.a.createElement("strong", {
                        key: "1",
                        className: "point"
                    })],
                    values: K ? {
                        example: "(ex. id@mycompany.".concat(q.a[0], ")")
                    } : {}
                })), r.a.createElement("ul", {
                    className: "lw_note_list indent"
                }, r.a.createElement("li", null, K && "- ", a("pay.upgrade.domaininput.desc2_sub1")), K && r.a.createElement("li", null, "- ", r.a.createElement(c.a, {
                    i18nKey: "free.domain.guide_1"
                })))), r.a.createElement("li", null, a("pay.upgrade.domaininput.desc3"), " ", r.a.createElement(A.a, {
                    href: "".concat(D, "/adm-blupgrade-tplqm"),
                    className: "link_help"
                }, a("mmbr.bulk.add.id.help"))), K && r.a.createElement("li", null, r.a.createElement(c.a, {
                    i18nKey: "free.domain.guide_2"
                }))))), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: K ? function() {
                        return S(!1)
                    } : function() {
                        return m()
                    }
                }, a("common.prev")), K && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return V(W(E)).then((function() {
                            return s()
                        }))
                    },
                    disabled: !x
                }, a("cm_set_done_btn"))))
            }
            var V = [
                    [Object(S.b)("pay.upgrade.domainownership.hosting_onamae_guide"), "".concat(D, "/adm-blupgrade-onamae")],
                    [Object(S.b)("pay.upgrade.domainownership.hosting_muumuu_guide"), "".concat(D, "/adm-blupgrade-mumu")],
                    [Object(S.b)("pay.upgrade.domainownership.hosting_valued_guide"), "".concat(D, "/adm-blupgrade-value")],
                    [Object(S.b)("pay.upgrade.domainownership.hosting_others_guide_jp"), "".concat(D, "/adm-blupgrade-etc")]
                ],
                M = Object(R.b)((function(e) {
                    var a = e.product,
                        t = e.domain,
                        n = e.upgrade,
                        c = e.onSuccess,
                        i = Object(l.a)().t,
                        p = Object(o.e)().data.region,
                        u = Object(x.b)((function() {
                            return O.h.checkDomainAuthForUpgrade()
                        })),
                        m = function() {
                            return L(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (a) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.next = 4, O.h.activeDomainAuthForUpgrade(t);
                                        case 4:
                                            if (r = e.sent, r.data.isValid) {
                                                e.next = 8;
                                                break
                                            }
                                            return e.abrupt("return", Object(f.a)(i("pay.upgrade.domainownership.alert_72hrs")));
                                        case 8:
                                            return e.next = 10, n();
                                        case 10:
                                            M.close(), c();
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        s = (null == a ? void 0 : a.isAdvanced) ? i("pay.upgrade.domainownership.lyrtit") : "".concat(a ? Object(P.c)(p)[a.code] : "", " ").concat(i("lnb.purchase.upgrade"));
                    return r.a.createElement(K.a, {
                        supportsPortal: !1
                    }, r.a.createElement(w.a, {
                        className: "ly_common ly_mxrecord"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, s), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "inner"
                    }, r.a.createElement("p", {
                        className: "txt"
                    }, r.a.createElement("strong", null, i("pay.upgrade.domainownership.subtit"))), r.a.createElement("p", {
                        className: "txt"
                    }, i("pay.upgrade.domainownership.subtit_desc")), r.a.createElement("div", {
                        className: "chk_domain"
                    }, r.a.createElement("p", {
                        className: "status"
                    }, r.a.createElement("em", null, i("pay.upgrade.domainownership.status"))), r.a.createElement("p", {
                        className: "desc"
                    }, i("pay.upgrade.domainownership.status_desc")), r.a.createElement("button", {
                        type: "button",
                        onClick: m
                    }, i("pay.upgrade.domainownership.btn_check"))), r.a.createElement("div", {
                        className: "infor_domain"
                    }, r.a.createElement("h4", {
                        className: "hd"
                    }, i("pay.upgrade.domainownership.step_tit")), r.a.createElement("p", null, i("pay.upgrade.domainownership.step_subtit")), r.a.createElement("p", {
                        className: "desc"
                    }, i("pay.upgrade.domainownership.step_desc")), r.a.createElement("div", {
                        className: "links"
                    }, V.map((function(e, a) {
                        var t = I(e, 2),
                            n = t[0],
                            l = t[1];
                        return r.a.createElement(A.a, {
                            key: a,
                            href: l
                        }, n)
                    }))))), r.a.createElement("ol", {
                        className: "step_box"
                    }, r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, i("pay.upgrade.domainownership.step1")), r.a.createElement("p", null, i("pay.upgrade.domainownership.step1_tit"))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, i("pay.upgrade.domainownership.step2")), r.a.createElement("p", null, i("pay.upgrade.domainownership.step2_tit")), r.a.createElement("p", {
                        className: "desc"
                    }, i("pay.upgrade.domainownership.step2_subtit"))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, i("pay.upgrade.domainownership.step3")), r.a.createElement("p", null, i("pay.upgrade.domainownership.step3_tit")), r.a.createElement("p", {
                        className: "desc"
                    }, i("pay.upgrade.domainownership.step3_subtit")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                        className: "hosts"
                    }), r.a.createElement("col", null), r.a.createElement("col", {
                        className: "last"
                    })), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.hostname")), r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.mxrecord")), r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.priority")))), r.a.createElement("tbody", null, null == u ? void 0 : u.mxRecords.map((function(e, a) {
                        var t = I(e, 3),
                            n = t[0],
                            l = t[1],
                            c = t[2];
                        return r.a.createElement("tr", {
                            key: a
                        }, r.a.createElement("td", null, n || i("pay.upgrade.domainownership.blank")), r.a.createElement("td", null, l), r.a.createElement("td", null, c))
                    })))), r.a.createElement("p", {
                        className: "txt spacing"
                    }, r.a.createElement("i", {
                        className: "ico_alert2"
                    }), i("pay.upgrade.domainownership.caution")), r.a.createElement("p", {
                        className: "txt"
                    }, i("pay.upgrade.domainownership.caution_desc")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                        className: "hosts"
                    }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.hostname")), r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.txtrecord")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", null, (null == u ? void 0 : u.txtHost) || i("pay.upgrade.domainownership.blank")), r.a.createElement("td", null, r.a.createElement("p", null, null == u ? void 0 : u.txtValue))))), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                        className: "hosts"
                    }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.hostname")), r.a.createElement("th", {
                        scope: "col"
                    }, i("pay.upgrade.domainownership.cname")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", null, (null == u ? void 0 : u.cnameHost) || i("pay.upgrade.domainownership.blank")), r.a.createElement("td", null, r.a.createElement("p", null, null == u ? void 0 : u.cnameValue))))), r.a.createElement("ul", {
                        className: "desc"
                    }, r.a.createElement("li", null, i("pay.upgrade.domainownership.desc0")), r.a.createElement("li", null, i("pay.upgrade.domainownership.desc1")), r.a.createElement("li", null, i("pay.upgrade.domainownership.desc2")))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, i("pay.upgrade.domainownership.step4")), r.a.createElement("p", null, i("pay.upgrade.domainownership.step4_tit")), r.a.createElement("p", {
                        className: "desc"
                    }, i("pay.upgrade.domainownership.step4_subtit"))), r.a.createElement("li", null, r.a.createElement("em", {
                        className: "hd"
                    }, i("pay.upgrade.domainownership.step5")), r.a.createElement("p", null, i("pay.upgrade.domainownership.step5_tit")), r.a.createElement("p", {
                        className: "desc"
                    }, i("pay.upgrade.domainownership.step5_subtit1"), r.a.createElement("br", null), i("pay.upgrade.domainownership.step5_subtit2")), r.a.createElement("p", {
                        className: "task"
                    }, r.a.createElement("button", {
                        type: "button",
                        onClick: m
                    }, i("pay.upgrade.domainownership.btn_check")))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: M.close
                    }, i("common.close"))))
                }));

            function W(e) {
                return "".concat(e, ".").concat(q.a[0])
            }
            var F = t(2172),
                B = t(7),
                G = t.n(B),
                H = t(31),
                Y = t(1999),
                $ = t.n(Y),
                J = t(1733),
                X = t(25),
                z = t(175),
                Q = t(1705),
                Z = t(12),
                ee = t.n(Z),
                ae = t(28),
                te = i.a.GUIDE_DOCS_URL,
                ne = i.a.GUIDE_URL,
                re = i.a.BRAND_SITE_URL;
            ee.a.oneOf(Object.values(ae.k));

            function le(e) {
                var a = e.region,
                    t = Object(o.e)().data.canUseRepackagingProduct,
                    l = Object(A.b)();
                return Object(n.useMemo)((function() {
                    return "kr" === a ? function(e) {
                        var a = e.popup;
                        return [
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q1_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_1_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_2_kr"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_3_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_4_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_5_kr"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q2_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_1_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_2_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_3_kr",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna"))
                                    }))
                                })]
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q3_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a3_1_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a3_2_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a3_3_kr",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna2"))
                                    }))
                                })]
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q4_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_1_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_2_kr"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_3_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_4_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_5_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_6_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_7_kr"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q5_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_1_kr"
                            })), r.a.createElement("strong", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_2_kr"
                            })), r.a.createElement("p", {
                                key: "2"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_3_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_4_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_5_kr"
                            })), r.a.createElement("strong", {
                                key: "3"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_6_kr"
                            })), r.a.createElement("p", {
                                key: "4"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_7_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_8_kr"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q6_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_1_kr"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_2_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_3_kr"
                            })), r.a.createElement("p", {
                                key: "2"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_4_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_5_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_6_kr"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q7_kr"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_1_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_2_kr"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_3_kr"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_4_kr",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna3"))
                                    }))
                                })]
                            }))]]
                        ]
                    }({
                        popup: l
                    }) : t ? [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q1"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a1.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a1.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a1.3"
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q2"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a2.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a2.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a2.3"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a2.4",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "".concat(re, "/jp/partner/sales-partner")
                            })]
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q3"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a3.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a3.2"
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q4"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a4.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a4.2",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "https://line.worksmobile.com/jp/contactus/join/"
                            })]
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a4.3",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "".concat(re, "/jp/partner/sales-partner")
                            })]
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q5"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a5.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a5.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a5.3"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a5.4",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "".concat(ne, "/jp/admin/admin-guide/purchase-management/upgrade")
                            })]
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a5.5"
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q6"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a6.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a6.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a6.3"
                        })), r.a.createElement("strong", {
                            key: "3"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a6.4"
                        })), r.a.createElement("p", {
                            key: "4"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a6.5"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a6.7"
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q7"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.3"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.4"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.5",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "".concat(re, "/jp/partner/sales-partner")
                            })]
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.6"
                        })), r.a.createElement("strong", {
                            key: "3"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.7"
                        })), r.a.createElement("p", {
                            key: "4"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.8"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.9"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.10"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.11"
                        })), r.a.createElement("strong", {
                            key: "5"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.12"
                        })), r.a.createElement("p", {
                            key: "6"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.13"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.14"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a7.15",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "".concat(re, "/jp/partner/sales-partner")
                            })]
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q8"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a8.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a8.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a8.3"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a8.4"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a8.5"
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q9"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.2"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.3"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.4"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.5"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.6"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.7"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.8"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.9"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.10"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.11"
                        })), r.a.createElement("strong", {
                            key: "2"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.12"
                        })), r.a.createElement("p", {
                            key: "3"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.13"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.14"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.15"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a9.16"
                        }))]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.pricing-page.faq.q10"
                        }), [r.a.createElement("strong", {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a10.1"
                        })), r.a.createElement("p", {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.pricing-page.faq.a10.2",
                            components: [r.a.createElement(A.a, {
                                key: "0",
                                href: "".concat(re, "/jp/contactus/join")
                            })]
                        }))]]
                    ] : function(e) {
                        var a = e.popup;
                        return [
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q1_jp"
                            }), [r.a.createElement("strong", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_1_jp"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_3_jp"
                            })), r.a.createElement("strong", {
                                key: "2"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_4_jp"
                            })), r.a.createElement("p", {
                                key: "3"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_5_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_6_jp"
                            })), r.a.createElement("strong", {
                                key: "4"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_7_jp"
                            })), r.a.createElement("p", {
                                key: "5"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_8_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_9_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_10_jp"
                            })), r.a.createElement("strong", {
                                key: "6"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_11_jp"
                            })), r.a.createElement("p", {
                                key: "7"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_12_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_13_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a1_14_jp"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q2_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_3_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a2_4_jp",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna"))
                                    }))
                                })]
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q3_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a3_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a3_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a3_3_jp",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna2"))
                                    }))
                                })]
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q4_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a4_3_jp",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna4"))
                                    }))
                                })]
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q5_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a5_2_jp"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q6_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a6_2_jp"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q7_jp"
                            }), [r.a.createElement("strong", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_1_jp"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_3_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_4_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_5_jp"
                            })), r.a.createElement("strong", {
                                key: "2"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_6_jp"
                            })), r.a.createElement("p", {
                                key: "3"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_7_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_8_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a7_9_jp"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q8_jp"
                            }), [r.a.createElement("strong", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_1_jp"
                            })), r.a.createElement("p", {
                                key: "1"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_3_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_4_jp"
                            })), r.a.createElement("strong", {
                                key: "2"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_5_jp"
                            })), r.a.createElement("p", {
                                key: "3"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_6_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_7_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_8_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_9_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a8_10_jp"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q9_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a9_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a9_2_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a9_3_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a9_4_jp",
                                components: [r.a.createElement("a", {
                                    key: "0",
                                    href: "#",
                                    onClick: Object(C.a)((function() {
                                        return a.open("".concat(te, "/adm-blupgrade-qna5"))
                                    }))
                                })]
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q10_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a10_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a10_2_jp"
                            }))]],
                            [r.a.createElement(c.a, {
                                key: "0",
                                i18nKey: "pay.upgrade.faq.q11_jp"
                            }), [r.a.createElement("p", {
                                key: "0"
                            }, r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a11_1_jp"
                            }), r.a.createElement("br", null), r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.faq.a11_2_jp"
                            }))]]
                        ]
                    }({
                        popup: l
                    })
                }), [a, t])
            }

            function ce(e) {
                return function(e) {
                    if (Array.isArray(e)) return pe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || oe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ie(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || oe(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, a) {
                if (e) {
                    if ("string" == typeof e) return pe(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? pe(e, a) : void 0
                }
            }

            function pe(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var ue = r.a.memo(me);

            function me(e) {
                var a = e.model,
                    t = Object(l.a)().t,
                    c = Object(o.e)().data.region,
                    i = function(e) {
                        var a = ie(Object(n.useState)(new Array(e).fill(!1)), 2),
                            t = a[0],
                            r = a[1];
                        return [t, function(e) {
                            r((function(a) {
                                var t = ce(a);
                                return t[e] = !t[e], t
                            }))
                        }]
                    }(a.length),
                    p = ie(i, 2),
                    u = p[0],
                    m = p[1];
                return r.a.createElement("div", {
                    className: "works_faq"
                }, "kr" === c ? r.a.createElement("h3", {
                    className: "sub_head"
                }, t("pay.upgrade.faq.header_kr")) : r.a.createElement(r.a.Fragment, null, r.a.createElement("h3", {
                    className: "sub_head"
                }, t("pay.upgrade.faq.header1_jp")), r.a.createElement("h3", {
                    className: "sub_head"
                }, t("pay.upgrade.faq.header2_jp"))), r.a.createElement("ul", {
                    className: "faq_list"
                }, a.map((function(e, a) {
                    var t = ie(e, 2),
                        n = t[0],
                        l = t[1];
                    return r.a.createElement("li", {
                        key: a,
                        className: j()({
                            expand: u[a]
                        })
                    }, r.a.createElement("p", {
                        className: "question"
                    }, n, r.a.createElement("button", {
                        type: "button",
                        className: "btn_expand",
                        onClick: function() {
                            return m(a)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }))), r.a.createElement("div", {
                        className: "answer"
                    }, l.map((function(e, a) {
                        return r.a.createElement(r.a.Fragment, {
                            key: a
                        }, e, a !== l.length - 1 && r.a.createElement("br", null))
                    }))))
                }))))
            }
            me.propTypes = {
                model: ee.a.array.isRequired
            };
            var se = r.a.memo(de);

            function de() {
                var e = Object(o.e)().data.region;
                return r.a.createElement(ue, {
                    model: le({
                        region: e
                    })
                })
            }

            function ye(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Ee(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Ee(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ee(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var ge = function(e, a) {
                var t = {};
                for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && a.indexOf(n) < 0 && (t[n] = e[n]);
                if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                    var r = 0;
                    for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) a.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (t[n[r]] = e[n[r]])
                }
                return t
            };

            function fe(e) {
                return (fe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function be(e, a, t) {
                return (a = function(e) {
                    var a = function(e, a) {
                        if ("object" != fe(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, a || "default");
                            if ("object" != fe(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == fe(a) ? a : a + ""
                }(a)) in e ? Object.defineProperty(e, a, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[a] = t, e
            }

            function _e(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return ve(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ve(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var he = function(e, a, t, n) {
                    return new(t || (t = Promise))((function(r, l) {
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
                            var a;
                            e.done ? r(e.value) : (a = e.value, a instanceof t ? a : new t((function(e) {
                                e(a)
                            }))).then(c, i)
                        }
                        o((n = n.apply(e, a || [])).next())
                    }))
                },
                ke = i.a.GUIDE_DOCS_URL,
                Ne = i.a.BRAND_SITE_URL;

            function je() {
                var e, a, t, i, p = this,
                    s = Object(l.a)().t,
                    d = Object(H.h)(),
                    y = Object(o.e)().data,
                    E = y.isDomainUse,
                    b = y.product,
                    h = Object(o.e)().ui,
                    k = h.view,
                    N = h.lnbShown,
                    w = Object(n.useContext)(v.a).goNextStep,
                    K = _e(function(e) {
                        var a = ye(Object(n.useState)(e), 2),
                            t = a[0],
                            l = a[1];
                        return [function(e) {
                            var a = e.id,
                                n = e.label,
                                c = ge(e, ["id", "label"]);
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("input", Object.assign({}, c, {
                                type: "radio",
                                id: a,
                                checked: t === a,
                                onClick: function() {
                                    return l(a)
                                },
                                onChange: function() {}
                            })), n && r.a.createElement("label", {
                                htmlFor: a
                            }, n))
                        }, t]
                    }("yearly"), 2),
                    S = K[0],
                    R = K[1],
                    q = _e(Object(n.useState)(!1), 2),
                    C = q[0],
                    P = q[1],
                    I = Object(x.b)((function() {
                        return he(p, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var a, t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, g.c.getProductList();
                                    case 2:
                                        return a = e.sent, t = a.data, e.abrupt("return", t.items.reduce((function(e, a) {
                                            return Object.assign(Object.assign({}, e), be({}, a.productId, a))
                                        }), {}));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    })),
                    T = function(e) {
                        return function() {
                            return he(p, void 0, void 0, regeneratorRuntime.mark((function a() {
                                var t;
                                return regeneratorRuntime.wrap((function(a) {
                                    for (;;) switch (a.prev = a.next) {
                                        case 0:
                                            return a.prev = 0, z.a.show(), a.next = 4, g.c.getSubscription().then((function(e) {
                                                return e.data
                                            }));
                                        case 4:
                                            if (t = a.sent, !(b.isBasic || b.isPremium || b.isStandard)) {
                                                a.next = 11;
                                                break
                                            }
                                            return a.next = 8, g.c.checkDiscountRuleValidity(e.code);
                                        case 8:
                                            if (a.sent) {
                                                a.next = 11;
                                                break
                                            }
                                            return a.next = 11, Object(f.c)((function(e, a) {
                                                return {
                                                    title: s("pay.upgrade.discountplan.alert_tit"),
                                                    description: r.a.createElement(c.a, {
                                                        i18nKey: "pay.upgrade.discountplan.alert_desc",
                                                        components: [r.a.createElement(A.a, {
                                                            key: "0",
                                                            className: "link",
                                                            href: "".concat(ke, "/adm-blupgrade-hc")
                                                        })]
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: a
                                                }
                                            }));
                                        case 11:
                                            if ("SUSPENDED_TRIALEND" !== t.status) {
                                                a.next = 13;
                                                break
                                            }
                                            return a.abrupt("return", Object(f.a)(r.a.createElement(c.a, {
                                                i18nKey: "pay.upgrade.common.alert.convert"
                                            })));
                                        case 13:
                                            if ("SUSPENDED_OVERDUE" !== t.status) {
                                                a.next = 15;
                                                break
                                            }
                                            return a.abrupt("return", Object(f.a)(r.a.createElement(c.a, {
                                                i18nKey: "pay.upgrade.common.alert.latefee"
                                            })));
                                        case 15:
                                            if (("ACTIVE" === t.status || b.isFree && "SUSPENDED_ADMIN" === t.status) && b.code === t.productId) {
                                                a.next = 17;
                                                break
                                            }
                                            return a.abrupt("return", Object(f.a)(r.a.createElement(c.a, {
                                                i18nKey: "pay.upgrade.common.alert.domainstatus"
                                            })));
                                        case 17:
                                            return a.next = 19, O.h.checkIsDomainChanging();
                                        case 19:
                                            if (!a.sent) {
                                                a.next = 22;
                                                break
                                            }
                                            return a.abrupt("return", Object(f.a)(r.a.createElement(c.a, {
                                                i18nKey: "pay.upgrade.common.alert.groupname"
                                            })));
                                        case 22:
                                            return a.prev = 22, z.a.hide(), a.finish(22);
                                        case 25:
                                            if (!(b.isStandard && b.isTrial && E)) {
                                                a.next = 30;
                                                break
                                            }
                                            return a.next = 28, Object(f.b)({
                                                title: s("pay.upgrade.domainownership.alert_confirm"),
                                                confirmLabel: s("pay.upgrade.btn.upgrade")
                                            });
                                        case 28:
                                            return a.next = 30, g.c.upgradeProduct(e.code);
                                        case 30:
                                            w({
                                                product: e
                                            });
                                        case 31:
                                        case "end":
                                            return a.stop()
                                    }
                                }), a, null, [
                                    [0, , 22, 25]
                                ])
                            })))
                        }
                    };
                Object(n.useEffect)((function() {
                    function e() {
                        function e(e) {
                            var a = Array.from(document.querySelectorAll(e));
                            a.forEach((function(e) {
                                e.style.height = "unset"
                            }));
                            var t = a.reduce((function(e, a) {
                                var t = getComputedStyle(a).height,
                                    n = Number(t.slice(0, t.length - 2));
                                return Math.max(e, n)
                            }), 0);
                            a.forEach((function(e) {
                                e.style.height = "".concat(t, "px")
                            }))
                        }
                        e("p.prod_description"), e("div.summary")
                    }
                    return e(), window.addEventListener("resize", e),
                        function() {
                            window.removeEventListener("resize", e)
                        }
                }), [N]);
                var L = [r.a.createElement("div", {
                        className: j()("item free", {
                            selected: b.isFree
                        }),
                        key: "0"
                    }, r.a.createElement("div", {
                        className: "inner_cover"
                    }, r.a.createElement("div", {
                        className: "summary"
                    }, "ja_JP" === X.a ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                        className: "prod_name_en"
                    }, m.c.free.toString().toUpperCase()), r.a.createElement("strong", {
                        className: "prod_name"
                    }, s("appdirectory.detail.subtitle.free"))) : r.a.createElement("strong", {
                        className: "prod_name"
                    }, m.c.free.toString().toUpperCase()), r.a.createElement("p", {
                        className: "prod_description"
                    }, s("pay.product.free_jp")), r.a.createElement("div", {
                        className: "prod_price"
                    }, r.a.createElement(Oe, {
                        value: "monthly" === R ? null == I ? void 0 : I.FR.priceInfo.monthlyPrice : null == I ? void 0 : I.FR.priceInfo.yearlyPrice
                    }), r.a.createElement("span", {
                        className: "plan"
                    }, "(", s("pay.pricing-page.table_6"), ")")), b.isFree && r.a.createElement(we, null)), r.a.createElement("div", {
                        className: "detail"
                    }, r.a.createElement("ul", {
                        className: "specs"
                    }, r.a.createElement("li", {
                        className: "user_count"
                    }, s("pay.upgrade.fr.desc.member30_jp")), r.a.createElement("li", {
                        className: "storage"
                    }, s("pay.upgrade.fr.desc.storage", {
                        n: "5GB"
                    }))), r.a.createElement("strong", {
                        className: "sub_head"
                    }, s("pay.pricing-page.table_9")), r.a.createElement("ul", {
                        className: "specs"
                    }, r.a.createElement("li", {
                        className: "voip"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.pricing-page.table_10",
                        components: [r.a.createElement("span", {
                            className: "sub"
                        })]
                    })), r.a.createElement("li", {
                        className: "apps"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.pricing-page.table_11",
                        components: [r.a.createElement("span", {
                            className: "sub"
                        })]
                    })), r.a.createElement("li", {
                        className: "settings"
                    }, s("pay.pricing-page.table_12")))))), r.a.createElement("div", {
                        className: j()("item standard", {
                            selected: b.isStandard
                        }),
                        key: "1"
                    }, r.a.createElement("div", {
                        className: "inner_cover"
                    }, r.a.createElement("div", {
                        className: "summary"
                    }, "ja_JP" === X.a ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                        className: "prod_name_en"
                    }, m.c.standard.toString().toUpperCase()), r.a.createElement("strong", {
                        className: "prod_name"
                    }, s("appdirectory.detail.subtitle.standard"))) : r.a.createElement("strong", {
                        className: "prod_name"
                    }, m.c.standard.toString().toUpperCase()), r.a.createElement("p", {
                        className: "prod_description"
                    }, s("pay.pricing-page.table_13")), r.a.createElement("div", {
                        className: "prod_price"
                    }, r.a.createElement(Oe, {
                        value: "monthly" === R ? null === (e = null == I ? void 0 : I.STD) || void 0 === e ? void 0 : e.priceInfo.monthlyPrice : null === (a = null == I ? void 0 : I.STD) || void 0 === a ? void 0 : a.priceInfo.yearlyPrice
                    }), r.a.createElement("span", {
                        className: "plan"
                    }, s("monthly" === R ? "pay.pricing-page.table_25" : "pay.pricing-page.table_14"))), b.isStandard && r.a.createElement(we, null), (b.isFree || b.isLite) && r.a.createElement(Se, {
                        onClick: T(b.isTrial ? m.c.standardTrial : m.c.standard)
                    })), r.a.createElement("div", {
                        className: "detail"
                    }, r.a.createElement("ul", {
                        className: "specs"
                    }, r.a.createElement("li", {
                        className: "user_count"
                    }, s("pay.pricing-page.table_15")), r.a.createElement("li", {
                        className: "storage"
                    }, s("pay.upgrade.fr.desc.storage", {
                        n: "1TB"
                    }))), r.a.createElement("strong", {
                        className: "sub_head"
                    }, s("pay.pricing-page.table_17")), r.a.createElement("ul", {
                        className: "specs"
                    }, r.a.createElement("li", {
                        className: "voip"
                    }, s("pay.pricing-page.table_18"), r.a.createElement("span", {
                        className: "sub"
                    }, s("pay.upgrade.lt.desc.callmax_jp"))), r.a.createElement("li", {
                        className: "settings"
                    }, s("pay.pricing-page.table_19")), r.a.createElement("li", {
                        className: "sla"
                    }, s("pay.pricing-page.table_20")))))), r.a.createElement("div", {
                        className: j()("item advanced", {
                            selected: b.isAdvanced
                        }),
                        key: "2"
                    }, r.a.createElement("div", {
                        className: "inner_cover"
                    }, r.a.createElement("div", {
                        className: "summary"
                    }, "ja_JP" === X.a ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                        className: "prod_name_en"
                    }, m.c.advanced.toString().toUpperCase()), r.a.createElement("strong", {
                        className: "prod_name"
                    }, s("appdirectory.detail.subtitle.advanced"))) : r.a.createElement("strong", {
                        className: "prod_name"
                    }, m.c.advanced.toString().toUpperCase()), r.a.createElement("p", {
                        className: "prod_description"
                    }, s("pay.pricing-page.table_21")), r.a.createElement("div", {
                        className: "prod_price"
                    }, r.a.createElement(Oe, {
                        value: "monthly" === R ? null === (t = null == I ? void 0 : I.ADV) || void 0 === t ? void 0 : t.priceInfo.monthlyPrice : null === (i = null == I ? void 0 : I.ADV) || void 0 === i ? void 0 : i.priceInfo.yearlyPrice
                    }), r.a.createElement("span", {
                        className: "plan"
                    }, s("monthly" === R ? "pay.pricing-page.table_25" : "pay.pricing-page.table_14"))), b.isAdvanced && r.a.createElement(we, null), b.isFree && r.a.createElement(Ke, {
                        need: s("pay.word.item.standard.extension")
                    }), (b.isLite || b.isBasic || b.isPremium || b.isStandard) && r.a.createElement(Se, {
                        onClick: T(b.isTrial ? m.c.advancedTrial : m.c.advanced)
                    })), r.a.createElement("div", {
                        className: "detail"
                    }, r.a.createElement("ul", {
                        className: "specs"
                    }, r.a.createElement("li", {
                        className: "user_count"
                    }, s("pay.pricing-page.table_15")), r.a.createElement("li", {
                        className: "storage"
                    }, s("pay.upgrade.fr.desc.storage", {
                        n: "100TB"
                    }))), r.a.createElement("strong", {
                        className: "sub_head"
                    }, s("pay.pricing-page.table_23")), r.a.createElement("ul", {
                        className: "specs"
                    }, r.a.createElement("li", {
                        className: "drive"
                    }, s("common.service.drive")), r.a.createElement("li", {
                        className: "mail"
                    }, s("common.service.mail"))))))],
                    D = {
                        headers: [s("pay.word.item.free.extension"), s("pay.word.item.standard.extension"), s("pay.word.item.advanced.extension")],
                        categories: [{
                            label: s("companyinfo.header.basicinfo"),
                            features: [{
                                label: s("pay.pricing-page.spec-compare.content_15"),
                                values: [s("pay.upgrade.compare.attr.max30_jp"), s("pay.upgrade.compare.attr.nolimit2_jp"), s("pay.upgrade.compare.attr.nolimit2_jp")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.content_16"),
                                tooltip: s("pay.pricing-page.spec-compare.function_4"),
                                values: [s("pay.upgrade.compare.attr.sum5gb_jp"), r.a.createElement(c.a, {
                                    i18nKey: "pay.pricing-page.spec-compare.content_3",
                                    values: {
                                        default: "1TB",
                                        additional: "1GB"
                                    }
                                }), r.a.createElement(c.a, {
                                    i18nKey: "pay.pricing-page.spec-compare.content_3",
                                    values: {
                                        default: "100TB",
                                        additional: "1GB"
                                    }
                                })]
                            }, {
                                label: s("pay.pricing-page.spec-compare.content_17"),
                                values: [!0, !0, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_5"),
                                values: [!0, !0, !0],
                                sub: !0
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_6"),
                                values: [!0, !0, !0],
                                sub: !0
                            }, {
                                label: s("pay.upgrade.compare.item.home_jp"),
                                values: [!0, !0, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_7"),
                                values: [s("pay.pricing-page.spec-compare.content_5"), s("pay.pricing-page.spec-compare.content_6"), s("pay.pricing-page.spec-compare.content_6")],
                                sub: !0
                            }, {
                                label: s("common.service.calendar"),
                                values: [!0, !0, !0]
                            }, {
                                label: s("common.service.task"),
                                values: [!0, !0, !0]
                            }, {
                                label: s("common.service.form"),
                                values: [!0, !0, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_9"),
                                values: [!0, !0, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_10"),
                                tooltip: s("pay.pricing-page.spec-compare.function_11"),
                                values: [s("pay.pricing-page.spec-compare.content_free"), s("pay.pricing-page.spec-compare.content_7"), s("pay.pricing-page.spec-compare.content_7")],
                                sub: !0
                            }, {
                                label: s("archive.mail"),
                                values: [!1, !1, !0]
                            }, {
                                label: s("common.service.drive"),
                                values: [!1, s("pay.pricing-page.spec-compare.content_8"), !0]
                            }]
                        }, {
                            label: s("pay.upgrade.compare.item.call_jp"),
                            features: [{
                                label: s("pay.pricing-page.spec-compare.function_13"),
                                values: [s("pay.upgrade.compare.attr.nolimit2_jp"), s("pay.upgrade.compare.attr.nolimit2_jp"), s("pay.upgrade.compare.attr.nolimit2_jp")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_14"),
                                values: [s("pay.pricing-page.spec-compare.content_9"), "".concat(s("pay.upgrade.compare.attr.nolimit2_jp"), "/").concat(s("pay.upgrade.compare.attr.max200_jp")), "".concat(s("pay.upgrade.compare.attr.nolimit2_jp"), "/").concat(s("pay.upgrade.compare.attr.max200_jp"))]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_15"),
                                values: [!0, !0, !0],
                                sub: !0
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_16"),
                                values: [!1, !0, !0],
                                sub: !0
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_17"),
                                values: [!0, !0, !0]
                            }]
                        }, {
                            label: s("pay.pricing-page.spec-compare.function_18"),
                            features: [{
                                label: s("pay.pricing-page.spec-compare.function_19"),
                                values: [s("pay.upgrade.compare.attr.nolimit2_jp"), s("pay.upgrade.compare.attr.nolimit2_jp"), s("pay.upgrade.compare.attr.nolimit2_jp")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.content_18"),
                                values: [!1, !1, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_20"),
                                values: [!1, !1, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_21"),
                                values: [s("pay.pricing-page.spec-compare.content_13"), s("pay.pricing-page.spec-compare.content_14"), s("pay.pricing-page.spec-compare.content_14")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_22"),
                                values: [!1, s("archive.message"), s("pay.pricing-page.spec-compare.content_19")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_23"),
                                values: [!1, s("pay.pricing-page.spec-compare.content_8"), s("pay.pricing-page.spec-compare.content_8")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_24"),
                                values: [!1, !1, s("pay.pricing-page.spec-compare.content_8")]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_29"),
                                values: [!1, !0, !0]
                            }]
                        }, {
                            label: s("pay.pricing-page.spec-compare.function_26"),
                            features: [{
                                label: s("pay.pricing-page.spec-compare.function_27"),
                                values: [s("pay.upgrade.compare.attr.limit_jp"), !0, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.function_28"),
                                values: [!1, !0, !0]
                            }]
                        }, {
                            label: s("pay.pricing-page.spec-compare.function_25"),
                            features: [{
                                label: s("pay.upgrade.compare.item.cs_jp"),
                                values: [
                                    [!1, s("pay.pricing-page.spec-compare.content_21")], !0, !0
                                ]
                            }, {
                                label: s("pay.upgrade.lt.desc.sla_jp"),
                                values: [!1, !0, !0]
                            }, {
                                label: s("pay.pricing-page.spec-compare.content_20"),
                                values: [!0, !1, !1]
                            }]
                        }]
                    },
                    U = _e(Object(n.useState)((function() {
                        return b.isAdvanced ? 2 : b.isStandard ? 1 : 0
                    })), 2),
                    V = U[0],
                    M = U[1],
                    W = Object(n.useRef)();
                return Object(n.useEffect)((function() {
                    var e;
                    null === (e = W.current) || void 0 === e || e.slickGoTo(V, !0)
                }), [V]), r.a.createElement(r.a.Fragment, null, r.a.createElement(_.a, {
                    stepContext: v.a
                }), r.a.createElement("h4", {
                    className: "step_title"
                }, s("pay.upgrade.step.compare.subtit")), r.a.createElement("div", {
                    className: "works_product_repack"
                }, r.a.createElement("div", {
                    className: "product_head"
                }, r.a.createElement("div", {
                    className: "plan_selector"
                }, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement(S, {
                    id: "monthly",
                    label: s("pay.upgrade.btn.viewmonthly")
                })), r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement(S, {
                    id: "yearly",
                    label: s("pay.upgrade.btn.viewannual")
                }))), "yearly" !== R && r.a.createElement("p", {
                    className: "plan_tips"
                }, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.promo.annual",
                    components: [r.a.createElement("em", {
                        key: "0",
                        className: "point"
                    })]
                }))), r.a.createElement("div", {
                    className: "product_body"
                }, k === o.d.SMALL ? r.a.createElement($.a, {
                    ref: W,
                    className: "product_cover",
                    dots: !1,
                    dotsClass: "slide_pagination",
                    arrows: !1,
                    infinite: !1,
                    centerMode: !0,
                    centerPadding: "28px",
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    beforeChange: function(e, a) {
                        return M(a)
                    }
                }, L) : r.a.createElement("div", {
                    className: "product_cover"
                }, L)), r.a.createElement("ul", {
                    className: "bottom_annotation"
                }, r.a.createElement("li", null, s("pay.pricing-page.table_guide_1")), r.a.createElement("li", null, s("pay.pricing-page.table_guide_2")), r.a.createElement("li", null, r.a.createElement(c.a, {
                    i18nKey: "pay.pricing-page.table_guide_3",
                    components: [r.a.createElement(A.a, {
                        key: "table_guide3",
                        href: "".concat(Ne, "/jp").concat("ja_JP" === X.a ? "" : "/en", "/terms")
                    })]
                })), r.a.createElement("li", null, r.a.createElement(c.a, {
                    i18nKey: "pay.pricing-page.table_guide_4_modified",
                    components: [r.a.createElement(A.a, {
                        key: "table_guide4",
                        href: "".concat(ke, "/adm-sttsstorage-qm")
                    })]
                }))), !u.isMobile && r.a.createElement("p", {
                    className: "lw_note"
                }, s("pay.upgrade.compare.guide"), " ", r.a.createElement(J.a, {
                    className: "link",
                    onClick: function() {
                        return d.push("/pay/options")
                    }
                }, s("pay.upgrade.compare.guide_link")))), r.a.createElement("div", {
                    className: "btn_toggle_cover"
                }, r.a.createElement("button", {
                    type: "button",
                    className: j()("view_detail_info", {
                        on: C
                    }),
                    onClick: function() {
                        return P(!C)
                    }
                }, s("pay.upgrade.compare.detail.link"))), C && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "work_product_compare"
                }, r.a.createElement("h3", {
                    className: "sub_head"
                }, s("pay.upgrade.compare.header_jp")), r.a.createElement("p", {
                    className: "description"
                }, s("pay.upgrade.compare.desc_jp"), r.a.createElement("br", null), r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.compare.link_jp",
                    components: [r.a.createElement(J.a, {
                        onClick: function() {
                            var e, a = null === (e = document.querySelector(".works_faq")) || void 0 === e ? void 0 : e.offsetTop,
                                t = k === o.d.SMALL ? document.documentElement : document.querySelector(".container");
                            !u.isIOS && (null == t ? void 0 : t.scroll) ? t.scroll({
                                top: a,
                                behavior: "smooth"
                            }) : t && (t.scrollTop = a)
                        }
                    })]
                })), k === o.d.SMALL ? r.a.createElement(r.a.Fragment, null, r.a.createElement("ul", {
                    className: "product_tab"
                }, D.headers.map((function(e, a) {
                    return r.a.createElement("li", {
                        className: j()({
                            selected: a === V
                        }),
                        key: e
                    }, r.a.createElement(J.a, {
                        onClick: function() {
                            return M(a)
                        }
                    }, e))
                }))), r.a.createElement("div", {
                    className: "product_table"
                }, r.a.createElement("ul", {
                    className: "feature_list"
                }, D.categories.map((function(e, a) {
                    return r.a.createElement(Re, {
                        key: a
                    }, r.a.createElement("div", {
                        className: "heading"
                    }, e.label, r.a.createElement("button", {
                        type: "button",
                        className: "btn_expand"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }))), r.a.createElement("ul", {
                        className: "feature_detail"
                    }, e.features.map((function(e, a) {
                        return r.a.createElement("li", {
                            className: j()({
                                sub_feature: e.sub
                            }),
                            key: a
                        }, r.a.createElement("span", {
                            className: "title"
                        }, e.label, e.tooltip && r.a.createElement(Q.a, null, e.tooltip)), r.a.createElement("span", {
                            className: "value"
                        }, Ae(e.values[V])))
                    }))))
                }))))) : r.a.createElement("div", {
                    className: "product_table"
                }, r.a.createElement("table", null, r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    className: "head_cell"
                }), D.headers.map((function(e) {
                    return r.a.createElement("th", {
                        key: e
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, e))
                })))), r.a.createElement("tbody", null, D.categories.map((function(e, a) {
                    return r.a.createElement(n.Fragment, {
                        key: a
                    }, r.a.createElement("tr", {
                        className: "heading"
                    }, r.a.createElement("th", {
                        className: "head_cell"
                    }, e.label), D.headers.map((function(e) {
                        return r.a.createElement("td", {
                            key: e
                        }, r.a.createElement("span", {
                            className: "text_cover"
                        }))
                    }))), e.features.map((function(e, a) {
                        return r.a.createElement("tr", {
                            className: e.sub ? "sub_feature" : "feature",
                            key: a
                        }, r.a.createElement("th", {
                            className: "head_cell"
                        }, e.label, e.tooltip && r.a.createElement(Q.a, null, e.tooltip)), e.values.map((function(e, a) {
                            return r.a.createElement("td", {
                                key: a
                            }, r.a.createElement("span", {
                                className: "text_cover"
                            }, (Object(B.isArray)(e) ? e : [e]).map((function(e, a) {
                                return r.a.createElement(n.Fragment, {
                                    key: a
                                }, !0 === e ? r.a.createElement("i", {
                                    className: "support"
                                }) : !1 === e ? r.a.createElement("i", {
                                    className: "not_support"
                                }) : e)
                            }))))
                        })))
                    })))
                })))))), r.a.createElement(se, null)))
            }
            var Oe = function(e) {
                    var a = e.value;
                    return r.a.createElement("span", {
                        className: "price"
                    }, "￥", a)
                },
                we = function() {
                    return r.a.createElement("button", {
                        type: "button",
                        className: "btn_upgrade using",
                        style: {
                            cursor: "default"
                        }
                    }, Object(S.b)("pay.upgrade.btn.using"))
                },
                Ke = function(e) {
                    var a = e.need;
                    return r.a.createElement("button", {
                        type: "button",
                        className: "btn_upgrade",
                        style: {
                            cursor: "default"
                        }
                    }, Object(S.b)("pay.upgrade.btn.need_upgrade", {
                        need: a
                    }))
                },
                Se = function(e) {
                    var a = e.onClick;
                    return r.a.createElement("button", {
                        type: "button",
                        className: "btn_upgrade available",
                        onClick: a
                    }, Object(S.b)("pay.upgrade.btn.upgrade"))
                },
                Re = function(e) {
                    var a = e.children,
                        t = _e(Object(n.useState)(!0), 2),
                        l = t[0],
                        c = t[1];
                    return r.a.createElement("li", {
                        className: j()({
                            expand: l
                        }),
                        onClick: function() {
                            return c(!l)
                        }
                    }, a)
                },
                Ae = function(e) {
                    return (Object(B.isArray)(e) ? e : [e]).map((function(e, a) {
                        return r.a.createElement(n.Fragment, {
                            key: a
                        }, !0 === e ? r.a.createElement("i", {
                            className: "support"
                        }) : !1 === e ? r.a.createElement("i", {
                            className: "not_support"
                        }) : e)
                    }))
                },
                xe = t(1996);

            function qe(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ie(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Pe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ce(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || Pe(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, a) {
                if (e) {
                    if ("string" == typeof e) return Ie(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Ie(e, a) : void 0
                }
            }

            function Ie(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }

            function Te() {
                var e = Object(l.a)().t,
                    a = Object(o.e)().ui.view,
                    t = Object(o.e)().data,
                    c = t.product,
                    i = t.isDomainUse,
                    g = Object(d.a)(),
                    f = [{
                        label: c.isFree ? e("gnb.upgrade") : e("gnb.purchase")
                    }],
                    b = Ce(Object(s.b)(), 1)[0],
                    _ = Object(n.useRef)(c),
                    h = {
                        product: (u.isIOS || u.isAndroid) && _.current.isFree ? m.c.standard : void 0
                    },
                    N = Object(xe.f)((function(a) {
                        var t = _.current,
                            n = a.product;
                        return Object.hasOwnProperty.call(b, E.a) ? [{
                            render: r.a.createElement(y.a, null)
                        }] : (u.isIOS || u.isAndroid) && t.isFree ? [{
                            render: r.a.createElement(je, null),
                            title: e("pay.upgrade.step.select_product.tit")
                        }, {
                            render: r.a.createElement(F.a, null),
                            title: e("pay.upgrade.step.select_plan.tit")
                        }, {
                            render: r.a.createElement(E.b, null),
                            title: e("pay.upgrade.step.confirm_info.tit")
                        }] : t.isFree ? [{
                            render: r.a.createElement(je, null),
                            title: e("pay.upgrade.step.select_product.tit")
                        }, {
                            render: r.a.createElement(F.a, null),
                            title: e("pay.upgrade.step.select_plan.tit")
                        }, {
                            render: r.a.createElement(E.b, null),
                            title: e("pay.upgrade.step.confirm_info.tit")
                        }, {
                            render: r.a.createElement(y.a, null)
                        }] : t.isTrial && t.isStandard ? [{
                            render: r.a.createElement(je, null),
                            title: e("pay.upgrade.step.select_product.tit")
                        }].concat(qe(i ? [] : [{
                            render: r.a.createElement(U, null),
                            title: e("domain_setting_status")
                        }]), [{
                            render: r.a.createElement(y.a, null)
                        }]) : !i && (t.isLite && (null == n ? void 0 : n.isAdvanced) || t.isStandard) ? [{
                            render: r.a.createElement(je, null),
                            title: e("pay.upgrade.step.select_product.tit")
                        }, {
                            render: r.a.createElement(k, null),
                            title: e("pay.upgrade.step.confirm_purchase.tit")
                        }, {
                            render: r.a.createElement(U, null),
                            title: e("domain_setting_status")
                        }, {
                            render: r.a.createElement(y.a, null)
                        }] : [{
                            render: r.a.createElement(je, null),
                            title: e("pay.upgrade.step.select_product.tit")
                        }, {
                            render: r.a.createElement(k, null),
                            title: e("pay.upgrade.step.confirm_purchase.tit")
                        }, {
                            render: r.a.createElement(y.a, null)
                        }]
                    }), 0, h);
                return r.a.createElement(p.c, {
                    breadcrumbs: f
                }, r.a.createElement(p.b, {
                    className: "upgrade new_plan",
                    bodyClassName: a === o.d.SMALL ? "m_type" : "",
                    title: e("lnb.purchase.product-upgrade"),
                    guide: g ? "/adm-blupgrade-qm" : void 0
                }, r.a.createElement(v.a.Provider, {
                    value: N
                }, N.current.render)))
            }
            var Le = t(1994),
                De = t(10);
            ee.a.oneOf(Object.values(ae.k));

            function Ue(e) {
                var a = e.region;
                Object(A.b)();
                return Object(n.useMemo)((function() {
                    return "kr" === a ? {
                        products: [De.a.t("pay.word.item.free.extension"), De.a.t("pay.word.item.lite.extension"), De.a.t("pay.word.item.basic.extension"), De.a.t("pay.word.item.premium.extension")],
                        items: [
                            [De.a.t("pay.upgrade.compare.item.comm_kr"), [
                                [De.a.t("pay.upgrade.compare.item.mmbrcount_kr"), [De.a.t("pay.upgrade.compare.attr.max100_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr")]],
                                [De.a.t("pay.upgrade.compare.item.sstorage_kr"), [De.a.t("pay.upgrade.compare.attr.fivegb_kr"), De.a.t("pay.upgrade.compare.attr.hundredgb_kr"), De.a.t("pay.upgrade.compare.attr.onetb_kr"), De.a.t("pay.upgrade.compare.attr.10tb_kr")]],
                                [De.a.t("pay.upgrade.compare.item.msg_kr"), [!0, !0, !0, !0],
                                    [
                                        [De.a.t("pay.upgrade.compare.item.extmsg_kr"), [!0, !0, !0, !0]],
                                        [De.a.t("pay.upgrade.compare.item.call_kr"), [De.a.t("pay.upgrade.compare.attr.oneonone_kr"), De.a.t("pay.upgrade.compare.attr.max200_kr"), De.a.t("pay.upgrade.compare.attr.max200_kr"), De.a.t("pay.upgrade.compare.attr.max200_kr")]],
                                        [De.a.t("pay.upgrade.compare.item.group_kr"), [De.a.t("pay.upgrade.compare.attr.unlimited_kr"), De.a.t("pay.upgrade.compare.attr.unlimited_kr"), De.a.t("pay.upgrade.compare.attr.unlimited_kr"), De.a.t("pay.upgrade.compare.attr.unlimited_kr")]]
                                    ]
                                ],
                                [De.a.t("pay.upgrade.compare.item.home_kr"), [!0, !0, !0, !0],
                                    [
                                        [De.a.t("pay.upgrade.compare.item.board_kr"), [De.a.t("pay.upgrade.compare.attr.upto10_kr"), De.a.t("pay.upgrade.compare.attr.unlimited_kr"), De.a.t("pay.upgrade.compare.attr.unlimited_kr"), De.a.t("pay.upgrade.compare.attr.unlimited_kr")]]
                                    ]
                                ],
                                [De.a.t("pay.upgrade.compare.item.cal_kr"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.contact_kr"), [!0, !0, !0, !0],
                                    [
                                        [De.a.t("pay.upgrade.compare.item.extmem_kr"), [De.a.t("pay.upgrade.compare.attr.twenty_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr")]],
                                        [De.a.t("pay.upgrade.compare.item.status_kr"), [!1, !0, !0, !0]]
                                    ]
                                ],
                                [De.a.t("pay.upgrade.compare.item.task_kr"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.form_kr"), [!0, !0, !0, !0]]
                            ]],
                            [De.a.t("pay.upgrade.compare.item.extension_kr"), [
                                [De.a.t("pay.upgrade.compare.item.mail_kr"), [!1, !1, De.a.t("pay.upgrade.compare.attr.per30gb_kr"), De.a.t("pay.upgrade.compare.attr.unlimitcapacity_kr")]],
                                [De.a.t("pay.upgrade.compare.item.drive_kr"), [!1, !1, De.a.t("pay.upgrade.compare.attr.per30gb_kr"), De.a.t("pay.upgrade.compare.attr.per1tb_kr")]]
                            ]],
                            [De.a.t("pay.upgrade.compare.item.manage_kr"), [
                                [De.a.t("pay.upgrade.compare.item.admin_kr"), [De.a.t("pay.upgrade.compare.attr.limited_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr"), De.a.t("pay.upgrade.compare.attr.nolimit_kr")]],
                                [De.a.t("pay.upgrade.compare.item.audit_kr"), [De.a.t("pay.upgrade.compare.attr.twoweek_kr"), De.a.t("pay.upgrade.compare.attr.download6mo_kr"), De.a.t("pay.upgrade.compare.attr.download6mo_kr"), De.a.t("pay.upgrade.compare.attr.download6mo_kr")]],
                                [De.a.t("pay.upgrade.compare.item.mon_kr"), [!1, De.a.t("pay.upgrade.compare.attr.message_kr"), De.a.t("pay.upgrade.compare.attr.monitering_kr"), De.a.t("pay.upgrade.compare.attr.monitering_kr")]],
                                [De.a.t("pay.upgrade.compare.item.acv_kr"), [!1, !1, !1, !0]],
                                [De.a.t("pay.upgrade.compare.item.stat_kr"), [De.a.t("pay.upgrade.compare.attr.onemonth_kr"), De.a.t("pay.upgrade.compare.attr.term_kr"), De.a.t("pay.upgrade.compare.attr.term_kr"), De.a.t("pay.upgrade.compare.attr.term_kr")]]
                            ]],
                            [De.a.t("pay.upgrade.compare.item.misc_kr"), [
                                [De.a.t("pay.upgrade.compare.item.sla_kr"), [!1, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.supp_kr"), [De.a.t("pay.upgrade.compare.attr.onlineinq_kr"), De.a.t("pay.upgrade.compare.attr.inquiry_kr"), De.a.t("pay.upgrade.compare.attr.inquiry_kr"), De.a.t("pay.upgrade.compare.attr.inquiry_kr")]],
                                [De.a.t("pay.upgrade.compare.item.ad_kr"), [!0, !1, !1, !1]]
                            ]]
                        ]
                    } : {
                        products: [De.a.t("pay.word.item.free.extension"), De.a.t("pay.word.item.lite.extension"), De.a.t("pay.word.item.basic.extension"), De.a.t("pay.word.item.premium.extension")],
                        items: [
                            [De.a.t("pay.upgrade.compare.item.comm_jp"), [
                                [De.a.t("pay.upgrade.compare.item.mmbrcount_jp"), [De.a.t("pay.upgrade.compare.attr.max30_jp"), De.a.t("pay.upgrade.compare.attr.nolimit_jp"), De.a.t("pay.upgrade.compare.attr.nolimit_jp"), De.a.t("pay.upgrade.compare.attr.nolimit_jp")]],
                                [De.a.t("pay.upgrade.compare.item.sstorage_jp"), [De.a.t("pay.upgrade.compare.attr.sum5gb_jp"), De.a.t("pay.upgrade.compare.attr.hundredgb_kr"), De.a.t("pay.upgrade.compare.attr.onetb_jp"), De.a.t("pay.upgrade.compare.attr.tentb_jp")]],
                                [De.a.t("pay.upgrade.compare.item.msg_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.extmsg_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.call_jp"), [De.a.t("pay.upgrade.compare.attr.oneonone_jp"), De.a.t("pay.upgrade.compare.attr.max200_jp"), De.a.t("pay.upgrade.compare.attr.max200_jp"), De.a.t("pay.upgrade.compare.attr.max200_jp")]],
                                [De.a.t("pay.upgrade.compare.item.group_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.home_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.cal_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.contact_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.task_jp"), [!0, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.form_jp"), [!0, !0, !0, !0]]
                            ]],
                            [De.a.t("pay.upgrade.compare.item.extension_jp"), [
                                [De.a.t("pay.upgrade.compare.item.mail_jp"), [!1, !1, De.a.t("pay.upgrade.compare.attr.per30gb_jp"), De.a.t("pay.upgrade.compare.attr.nolimit_jp")]],
                                [De.a.t("pay.upgrade.compare.item.drive_jp"), [!1, !1, De.a.t("pay.upgrade.compare.attr.per30gb_jp"), De.a.t("pay.upgrade.compare.attr.per1tb_jp")]]
                            ]],
                            [De.a.t("pay.upgrade.compare.item.manage_jp"), [
                                [De.a.t("pay.upgrade.compare.item.admin_jp"), [De.a.t("pay.upgrade.compare.attr.limit_jp"), De.a.t("pay.upgrade.compare.attr.nolimit2_jp"), De.a.t("pay.upgrade.compare.attr.nolimit2_jp"), De.a.t("pay.upgrade.compare.attr.nolimit2_jp")]],
                                [De.a.t("pay.upgrade.compare.item.audit_jp"), [De.a.t("pay.upgrade.compare.attr.twoweeks_jp"), De.a.t("pay.upgrade.compare.attr.download6mo_jp"), De.a.t("pay.upgrade.compare.attr.download6mo_jp"), De.a.t("pay.upgrade.compare.attr.download6mo_jp")]],
                                [De.a.t("pay.upgrade.compare.item.acv_jp"), [!1, !1, !1, !0]]
                            ]],
                            [De.a.t("pay.upgrade.compare.item.supp_jp"), [
                                [De.a.t("pay.upgrade.compare.item.sla_jp"), [!1, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.cs_jp"), [!1, !0, !0, !0]],
                                [De.a.t("pay.upgrade.compare.item.ads_jp"), [!0, !1, !1, !1]]
                            ]]
                        ]
                    }
                }), [a])
            }

            function Ve(e) {
                return function(e) {
                    if (Array.isArray(e)) return Fe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || We(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Me(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || We(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function We(e, a) {
                if (e) {
                    if ("string" == typeof e) return Fe(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Fe(e, a) : void 0
                }
            }

            function Fe(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }

            function Be(e) {
                return !0 === e ? r.a.createElement("i", {
                    className: "support"
                }) : !1 === e ? r.a.createElement("i", {
                    className: "not_support"
                }) : e
            }
            var Ge = r.a.memo(He);

            function He(e) {
                var a = e.model;
                return r.a.createElement("div", {
                    className: "product_table"
                }, r.a.createElement("table", null, r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    className: "head_cell"
                }), a.products.map((function(e, a) {
                    return r.a.createElement("th", {
                        key: a
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, e))
                })))), r.a.createElement("tbody", null, a.items.map((function(e, a) {
                    return r.a.createElement(r.a.Fragment, {
                        key: a
                    }, r.a.createElement("tr", {
                        key: a,
                        className: "heading"
                    }, r.a.createElement("th", {
                        className: "head_cell"
                    }, e[0]), r.a.createElement("td", null, r.a.createElement("span", {
                        className: "text_cover"
                    })), r.a.createElement("td", null, r.a.createElement("span", {
                        className: "text_cover"
                    })), r.a.createElement("td", null, r.a.createElement("span", {
                        className: "text_cover"
                    })), r.a.createElement("td", null, r.a.createElement("span", {
                        className: "text_cover"
                    }))), e[1].map((function(e, a) {
                        var t, n;
                        return r.a.createElement(r.a.Fragment, {
                            key: a
                        }, r.a.createElement("tr", {
                            key: a,
                            className: "feature"
                        }, r.a.createElement("th", {
                            className: "head_cell"
                        }, e[0]), null === (t = e[1]) || void 0 === t ? void 0 : t.map((function(e, a) {
                            return r.a.createElement("td", {
                                key: a
                            }, r.a.createElement("span", {
                                className: "text_cover"
                            }, Be(e)))
                        }))), null === (n = e[2]) || void 0 === n ? void 0 : n.map((function(e, a) {
                            return r.a.createElement("tr", {
                                key: a,
                                className: "sub_feature"
                            }, r.a.createElement("th", {
                                className: "head_cell"
                            }, e[0]), e[1].map((function(e, a) {
                                return r.a.createElement("td", {
                                    key: a
                                }, r.a.createElement("span", {
                                    className: "text_cover"
                                }, Be(e)))
                            })))
                        })))
                    })))
                })))))
            }

            function Ye(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return $e(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? $e(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $e(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            He.propTypes = {
                model: ee.a.object.isRequired
            };
            var Je = r.a.memo(Xe);

            function Xe(e) {
                var a = e.model,
                    t = Ye(Object(n.useState)(0), 2),
                    l = t[0],
                    c = t[1],
                    i = Ye(function(e) {
                        var a = Me(Object(n.useState)(new Array(e).fill(!1)), 2),
                            t = a[0],
                            r = a[1];
                        return [t, function(e) {
                            r((function(a) {
                                var t = Ve(a);
                                return t[e] = !t[e], t
                            }))
                        }]
                    }(a.items.length), 2),
                    o = i[0],
                    p = i[1];
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("ul", {
                    className: "product_tab"
                }, a.products.map((function(e, a) {
                    return r.a.createElement("li", {
                        key: a,
                        className: j()({
                            selected: a === l
                        })
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(C.a)((function() {
                            return c(a)
                        }))
                    }, e))
                }))), r.a.createElement("div", {
                    className: "product_table"
                }, r.a.createElement("ul", {
                    className: "feature_list"
                }, a.items.map((function(e, a) {
                    return r.a.createElement("li", {
                        key: a,
                        className: j()({
                            expand: o[a]
                        })
                    }, r.a.createElement("div", {
                        className: "heading"
                    }, e[0], r.a.createElement("button", {
                        type: "button",
                        className: "btn_expand",
                        onClick: function() {
                            return p(a)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }))), r.a.createElement("ul", {
                        className: "feature_detail"
                    }, e[1].map((function(e, a) {
                        var t;
                        return r.a.createElement(r.a.Fragment, {
                            key: a
                        }, r.a.createElement("li", null, r.a.createElement("span", {
                            className: "title"
                        }, e[0]), r.a.createElement("span", {
                            className: "value"
                        }, Be(e[1][l]))), null === (t = e[2]) || void 0 === t ? void 0 : t.map((function(e, a) {
                            return r.a.createElement("li", {
                                key: a,
                                className: "sub_feature"
                            }, r.a.createElement("span", {
                                className: "title"
                            }, e[0]), r.a.createElement("span", {
                                className: "value"
                            }, Be(e[1][l])))
                        })))
                    }))))
                })))))
            }
            Xe.propTypes = {
                model: ee.a.object.isRequired
            };
            var ze = r.a.memo(Qe);

            function Qe(e) {
                var a = e.model,
                    t = Object(l.a)().t,
                    n = Object(o.e)().data.region,
                    i = Object(o.e)().ui.view;
                return r.a.createElement("div", {
                    className: "work_product_compare"
                }, r.a.createElement("h3", {
                    className: "sub_head"
                }, t("kr" === n ? "pay.upgrade.compare.header_kr" : "pay.upgrade.compare.header_jp")), r.a.createElement("p", {
                    className: "description"
                }, t("kr" === n ? "pay.upgrade.compare.desc_kr" : "pay.upgrade.compare.desc_jp"), r.a.createElement("br", null), r.a.createElement(c.a, {
                    i18nKey: "kr" === n ? "pay.upgrade.compare.link_kr" : "pay.upgrade.compare.link_jp",
                    components: [r.a.createElement("a", {
                        key: "0",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            var e = document.querySelector(".works_faq").offsetTop,
                                a = i === o.d.SMALL ? document.documentElement : document.querySelector(".container");
                            !u.isIOS && a.scroll ? a.scroll({
                                top: e,
                                behavior: "smooth"
                            }) : a.scrollTop = e
                        }))
                    })]
                })), i === o.d.SMALL ? r.a.createElement(Je, {
                    model: a
                }) : r.a.createElement(Ge, {
                    model: a
                }))
            }
            Qe.propTypes = {
                model: ee.a.object.isRequired
            };
            var Ze = r.a.memo(ea);

            function ea() {
                var e = Object(o.e)().data.region;
                return r.a.createElement(ze, {
                    model: Ue({
                        region: e
                    })
                })
            }
            var aa = t(1696),
                ta = t(144),
                na = t(2194),
                ra = i.a.GUIDE_DOCS_URL;
            ee.a.oneOf(Object.values(ae.k));

            function la(e) {
                var a = e.region,
                    t = Object(A.b)();
                return Object(n.useMemo)((function() {
                    return "kr" === a ? function(e) {
                        var a = e.popup;
                        return [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.moreinfo.free_kr",
                            components: [r.a.createElement("a", {
                                key: "0",
                                href: "#",
                                onClick: Object(C.a)((function() {
                                    a.open("".concat(ra, "/adm-blupgrade-help1"))
                                }))
                            })]
                        }), De.a.t("pay.upgrade.moreinfo.cost_kr"), De.a.t("pay.upgrade.moreinfo.sla_kr"), De.a.t("pay.upgrade.moreinfo.ssfl_kr"), De.a.t("pay.upgrade.moreinfo.ssbp_kr")]
                    }({
                        popup: t
                    }) : function(e) {
                        var a = e.popup;
                        return [De.a.t("pay.upgrade.moreinfo.price_jp"), r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.moreinfo.feature_jp",
                            components: [r.a.createElement("a", {
                                key: "0",
                                href: "#",
                                onClick: Object(C.a)((function() {
                                    a.open("".concat(ra, "/adm-blupgrade-help2"))
                                }))
                            })]
                        }), De.a.t("pay.upgrade.moreinfo.sla_jp"), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.moreinfo.sstg_jp",
                            components: [r.a.createElement("a", {
                                key: "0",
                                href: "#",
                                onClick: Object(C.a)((function() {
                                    a.open("".concat(ra, "/adm-blupgrade-help3"))
                                }))
                            })]
                        })]
                    }({
                        popup: t
                    })
                }), [a])
            }
            var ca = r.a.memo(ia);

            function ia(e) {
                var a = e.model;
                return r.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.map((function(e, a) {
                    return r.a.createElement("li", {
                        key: a
                    }, e)
                })))
            }
            ia.propTypes = {
                model: ee.a.array.isRequired
            };
            var oa = r.a.memo(pa);

            function pa() {
                var e = Object(o.e)().data.region;
                return r.a.createElement(ca, {
                    model: la({
                        region: e
                    })
                })
            }
            var ua = t(1704),
                ma = {
                    USING: "USING",
                    UPGRADABLE: "UPGRADABLE",
                    UPGRADABLE_ON_LITE: "UPGRADABLE_ON_LITE",
                    IN_PROGRESS_UPGRADE: "IN_PROGRESS_UPGRADE",
                    NONE: "NONE"
                };
            var sa = {
                KR: {
                    Free: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberstorage.header_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.member100_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.storage5gb_kr"
                        })]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.features.header_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.message_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.extmsg_kr"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.desc.call_free_kr"
                        }), r.a.createElement(c.a, {
                            key: "3",
                            i18nKey: "pay.upgrade.desc.screenshare_free_kr"
                        }), r.a.createElement(c.a, {
                            key: "4",
                            i18nKey: "pay.upgrade.desc.group_kr"
                        }), r.a.createElement(c.a, {
                            key: "5",
                            i18nKey: "pay.upgrade.desc.home_kr"
                        }), r.a.createElement(c.a, {
                            key: "6",
                            i18nKey: "pay.upgrade.desc.calendar_kr"
                        }), r.a.createElement(c.a, {
                            key: "7",
                            i18nKey: "pay.upgrade.desc.contacts_kr"
                        }), r.a.createElement(c.a, {
                            key: "8",
                            i18nKey: "pay.upgrade.compare.item.task_kr"
                        }), r.a.createElement(c.a, {
                            key: "9",
                            i18nKey: "pay.upgrade.desc.form_kr"
                        }), r.a.createElement(c.a, {
                            key: "10",
                            i18nKey: "pay.upgrade.desc.admin_free_kr"
                        }), r.a.createElement(c.a, {
                            key: "11",
                            i18nKey: "pay.upgrade.desc.audit_free_kr"
                        }), r.a.createElement(c.a, {
                            key: "12",
                            i18nKey: "pay.upgrade.desc.onlinesupport_kr"
                        })]]
                    ],
                    Lite: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberstorage.header_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberunlimited_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.storage100gb_kr"
                        })]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.freeplus_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.call_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.screenshare_kr"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.desc.admin_kr"
                        }), r.a.createElement(c.a, {
                            key: "3",
                            i18nKey: "pay.upgrade.desc.audit_kr"
                        }), r.a.createElement(c.a, {
                            key: "4",
                            i18nKey: "pay.upgrade.compare.item.mon_kr"
                        }), r.a.createElement(c.a, {
                            key: "5",
                            i18nKey: "pay.upgrade.desc.sla_kr"
                        }), r.a.createElement(c.a, {
                            key: "6",
                            i18nKey: "pay.upgrade.desc.phonesupport_kr"
                        }), r.a.createElement(c.a, {
                            key: "7",
                            i18nKey: "pay.upgrade.desc.noads_kr"
                        })]]
                    ],
                    Basic: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberstorage.header_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberunlimited_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.storage1tb_kr"
                        })]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.liteplus_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.mail30gb_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.drive30gb_kr"
                        })]]
                    ],
                    Premium: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberstorage.header_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.memberunlimited_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.storage10tb_kr"
                        })]],
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.basicplus_kr"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.desc.mailunlimited_kr"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.desc.drive1tb_kr"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.desc.archive_kr"
                        })]]
                    ]
                },
                JP: {
                    Free: [
                        [null, [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.fr.desc.member30_jp"
                        }), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.fr.desc.storage5gb_jp"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.fr.desc.message_jp"
                        }), r.a.createElement(c.a, {
                            key: "3",
                            i18nKey: "pay.upgrade.fr.desc.extmsg_jp"
                        }), r.a.createElement(c.a, {
                            key: "4",
                            i18nKey: "pay.upgrade.fr.desc.call_jp"
                        }), r.a.createElement(n.Fragment, {
                            key: "5"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.fr.desc.grouptalk_jp"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.fr.desc.grouptalk_detail_jp"
                        })), r.a.createElement(c.a, {
                            key: "6",
                            i18nKey: "pay.upgrade.fr.desc.home_jp"
                        }), r.a.createElement(c.a, {
                            key: "7",
                            i18nKey: "pay.upgrade.fr.desc.calendar_jp"
                        }), r.a.createElement(c.a, {
                            key: "8",
                            i18nKey: "pay.upgrade.fr.desc.contact_jp"
                        }), r.a.createElement(c.a, {
                            key: "9",
                            i18nKey: "pay.upgrade.bs.desc.task_jp"
                        }), r.a.createElement(c.a, {
                            key: "10",
                            i18nKey: "pay.upgrade.fr.desc.form_jp"
                        }), r.a.createElement(c.a, {
                            key: "11",
                            i18nKey: "pay.upgrade.fr.desc.admin_jp"
                        }), r.a.createElement(c.a, {
                            key: "12",
                            i18nKey: "pay.upgrade.fr.desc.audit_jp"
                        })]]
                    ],
                    Lite: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.lt.desc.plus_jp"
                        }), [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.lt.desc.member_jp"
                        }), r.a.createElement(n.Fragment, {
                            key: "1"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.lt.desc.sstg100gb_jp"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.lt.desc.sstgper1_jp"
                        })), r.a.createElement(n.Fragment, {
                            key: "2"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.lt.desc.call_jp"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.lt.desc.callmax_jp"
                        })), r.a.createElement(n.Fragment, {
                            key: "3"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.lt.desc.admin_jp"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.lt.desc.adminnolimit_jp"
                        })), r.a.createElement(c.a, {
                            key: "4",
                            i18nKey: "pay.upgrade.lt.desc.audit_jp"
                        }), r.a.createElement(c.a, {
                            key: "5",
                            i18nKey: "pay.upgrade.lt.desc.sla_jp"
                        }), r.a.createElement(c.a, {
                            key: "6",
                            i18nKey: "pay.upgrade.lt.desc.cs_jp"
                        }), r.a.createElement(c.a, {
                            key: "7",
                            i18nKey: "pay.upgrade.lt.desc.noads_jp"
                        })]]
                    ],
                    Basic: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.bs.desc.plus_jp"
                        }), [r.a.createElement(n.Fragment, {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.bs.desc.sstg1tb_jp"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.bs.desc.sstgper1_jp"
                        })), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.bs.desc.mail_jp"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.bs.desc.drive_jp"
                        })]]
                    ],
                    Premium: [
                        [r.a.createElement(c.a, {
                            key: "0",
                            i18nKey: "pay.upgrade.prm.desc.plus_jp"
                        }), [r.a.createElement(n.Fragment, {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.prm.desc.sstg10tb_jp"
                        }), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.prm.desc.sstgper1_jp"
                        })), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.prm.desc.mail_jp"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.prm.desc.drive_jp"
                        }), r.a.createElement(c.a, {
                            key: "3",
                            i18nKey: "pay.upgrade.prm.desc.archive_jp"
                        })]]
                    ]
                }
            };

            function da(e, a, t) {
                var n = e.find((function(e) {
                    return e.productId === a
                }));
                return n ? t === ae.j.MONTHLY ? n.priceInfo.monthlyPrice : n.priceInfo.yearlyPrice : 0
            }

            function ya(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Ea(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Ea(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ea(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }

            function ga(e) {
                var a = e.region,
                    t = e.plan,
                    l = e.subscription,
                    i = ya(Object(aa.d)([], {
                        method: "get",
                        url: "/pay/p/pay/v1/products",
                        default: {
                            items: []
                        }
                    }), 1),
                    o = ya(i[0], 1)[0];
                return Object(n.useMemo)((function() {
                    return "kr" === a ? function(e, a, t) {
                        var n = new m.c(t.productId),
                            l = "UPGRADING" === t.status ? ma.IN_PROGRESS_UPGRADE : ma.USING;
                        return [{
                            type: "FR",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.free.extension"
                            }),
                            price: "₩ ".concat(Object(ua.a)(da(a, "FR", e))),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.free_kr",
                                components: [r.a.createElement("strong", {
                                    key: "0"
                                })]
                            }),
                            status: n.isFree ? l : ma.NONE,
                            specifications: sa.KR.Free
                        }, {
                            type: "LT",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.lite.extension"
                            }),
                            price: "₩ ".concat(Object(ua.a)(da(a, "LT", e))),
                            priceDescription: e === ae.j.MONTHLY ? r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.contract.unit.monthly_kr"
                            }) : r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.contract.unit.annual_kr"
                            }),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.lite_kr",
                                components: [r.a.createElement("strong", {
                                    key: "0"
                                })]
                            }),
                            status: n.isLite ? l : n.isFree ? ma.UPGRADABLE : ma.NONE,
                            specifications: sa.KR.Lite
                        }, {
                            type: "BS",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.basic.extension"
                            }),
                            price: "₩ ".concat(Object(ua.a)(da(a, "BS", e))),
                            priceDescription: e === ae.j.MONTHLY ? r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.contract.unit.monthly_kr"
                            }) : r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.contract.unit.annual_kr"
                            }),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.basic_kr",
                                components: [r.a.createElement("strong", {
                                    key: "0"
                                })]
                            }),
                            status: n.isBasic ? l : n.isLite || n.isFree ? ma.UPGRADABLE : ma.NONE,
                            specifications: sa.KR.Basic
                        }, {
                            type: "PRM",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.premium.extension"
                            }),
                            price: "₩ ".concat(Object(ua.a)(da(a, "PRM", e))),
                            priceDescription: e === ae.j.MONTHLY ? r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.contract.unit.monthly_kr"
                            }) : r.a.createElement(c.a, {
                                i18nKey: "pay.upgrade.contract.unit.annual_kr"
                            }),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.premium_kr",
                                components: [r.a.createElement("strong", {
                                    key: "0"
                                })]
                            }),
                            status: n.isPremium ? l : ma.UPGRADABLE,
                            specifications: sa.KR.Premium
                        }]
                    }(t, o.items, l) : function(e, a, t) {
                        var n = new m.c(t.productId),
                            l = "UPGRADING" === t.status ? ma.IN_PROGRESS_UPGRADE : ma.USING;
                        return [{
                            type: "FR",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.free.extension"
                            }),
                            price: "￥ ".concat(Object(ua.a)(da(a, "FR", e))),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.free_jp"
                            }),
                            status: n.isFree ? l : ma.NONE,
                            specifications: sa.JP.Free
                        }, {
                            type: "LT",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.lite.extension"
                            }),
                            price: "￥ ".concat(Object(ua.a)(da(a, "LT", e))),
                            priceDescription: e === ae.j.MONTHLY ? r.a.createElement(c.a, {
                                i18nKey: "pay.contract.unit.monthly_jp"
                            }) : r.a.createElement(c.a, {
                                i18nKey: "pay.contract.unit.annual_jp"
                            }),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.lite_jp"
                            }),
                            status: n.isLite ? l : n.isFree ? ma.UPGRADABLE : ma.NONE,
                            specifications: sa.JP.Lite
                        }, {
                            type: "BS",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.basic.extension"
                            }),
                            price: "￥ ".concat(Object(ua.a)(da(a, "BS", e))),
                            priceDescription: e === ae.j.MONTHLY ? r.a.createElement(c.a, {
                                i18nKey: "pay.contract.unit.monthly_jp"
                            }) : r.a.createElement(c.a, {
                                i18nKey: "pay.contract.unit.annual_jp"
                            }),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.basic_jp"
                            }),
                            status: n.isBasic ? l : n.isLite ? ma.UPGRADABLE : n.isFree ? ma.UPGRADABLE_ON_LITE : ma.NONE,
                            specifications: sa.JP.Basic
                        }, {
                            type: "PRM",
                            label: r.a.createElement(c.a, {
                                i18nKey: "pay.word.item.premium.extension"
                            }),
                            price: "￥ ".concat(Object(ua.a)(da(a, "PRM", e))),
                            priceDescription: e === ae.j.MONTHLY ? r.a.createElement(c.a, {
                                i18nKey: "pay.contract.unit.monthly_jp"
                            }) : r.a.createElement(c.a, {
                                i18nKey: "pay.contract.unit.annual_jp"
                            }),
                            description: r.a.createElement(c.a, {
                                i18nKey: "pay.product.premium_jp"
                            }),
                            status: n.isPremium ? l : n.isFree ? ma.UPGRADABLE_ON_LITE : ma.UPGRADABLE,
                            specifications: sa.JP.Premium
                        }]
                    }(t, o.items, l)
                }), [a, t, o, l])
            }

            function fa(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return ba(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? ba(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ba(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var _a = r.a.memo(va);

            function va(e) {
                var a = e.type,
                    t = e.label,
                    c = e.price,
                    i = e.priceDescription,
                    p = e.description,
                    s = e.specifications,
                    d = e.status,
                    y = e.onClickUpgrade,
                    E = Object(l.a)().t,
                    g = d === ma.USING,
                    f = d === ma.IN_PROGRESS_UPGRADE,
                    b = d === ma.UPGRADABLE,
                    _ = Object(o.e)().ui.view,
                    v = Object(o.e)().data.region,
                    h = Object(n.useMemo)((function() {
                        return _ === o.d.SMALL || u.isMobile
                    }), [_, u.isMobile]),
                    k = new m.c(a),
                    N = Object(n.useMemo)((function() {
                        return !!b && (!("jp" !== v || !k.isLite) || !h)
                    }), [b, h, v, a]),
                    O = Object(n.useMemo)((function() {
                        return g ? E("pay.upgrade.btn.using") : f ? E("pay.upgrade.inprogress") : b ? "kr" === v ? E(h ? "pay.upgrade.plan.compare.btn_mobile_kr" : "pay.upgrade.btn.upgrade") : h && (k.isBasic || k.isPremium) ? E("pay.upgrade.btn.mobile_pc_jp") : E("pay.upgrade.btn.upgrade") : E("pay.upgrade.plan.compare.btn_mobile_jp")
                    }), [g, f, b, h, v]);
                return r.a.createElement("div", {
                    className: j()("item", {
                        selected: g || f
                    }),
                    style: {
                        width: "100%"
                    }
                }, r.a.createElement("div", {
                    className: "summary"
                }, r.a.createElement("strong", {
                    className: "prod_name"
                }, t), r.a.createElement("div", {
                    className: "prod_price"
                }, r.a.createElement("span", {
                    className: "price"
                }, c), i && r.a.createElement("span", {
                    className: "plan"
                }, i)), r.a.createElement("p", {
                    className: "prod_description"
                }, p), d !== ma.NONE && r.a.createElement("button", {
                    type: "button",
                    className: j()("btn_upgrade", {
                        using: g || f,
                        available: N
                    }),
                    disabled: !N,
                    onClick: function() {
                        y(a)
                    }
                }, O)), r.a.createElement("div", {
                    className: "detail"
                }, s.map((function(e, a) {
                    var t = fa(e, 2),
                        n = t[0],
                        l = t[1];
                    return r.a.createElement(r.a.Fragment, {
                        key: a
                    }, n && r.a.createElement("strong", {
                        className: "sub_head"
                    }, n), r.a.createElement("ul", {
                        className: "specs"
                    }, l.map((function(e, a) {
                        return r.a.createElement("li", {
                            key: a
                        }, e)
                    }))))
                }))))
            }

            function ha() {
                return (ha = Object.assign ? Object.assign.bind() : function(e) {
                    for (var a = 1; a < arguments.length; a++) {
                        var t = arguments[a];
                        for (var n in t)({}).hasOwnProperty.call(t, n) && (e[n] = t[n])
                    }
                    return e
                }).apply(null, arguments)
            }
            va.propTypes = {
                type: ee.a.string.isRequired,
                label: ee.a.object.isRequired,
                price: ee.a.string.isRequired,
                priceDescription: ee.a.node,
                description: ee.a.node.isRequired,
                specifications: ee.a.array.isRequired,
                status: ee.a.oneOf(Object.values(ma)).isRequired,
                onClickUpgrade: ee.a.func.isRequired
            };
            var ka = r.a.memo(Na);

            function Na(e) {
                var a = e.model,
                    t = e.onClickUpgrade,
                    l = e.currentProduct,
                    c = Object(o.e)().ui.view,
                    i = a.map((function(e, a) {
                        return r.a.createElement(_a, ha({
                            key: a,
                            onClickUpgrade: t
                        }, e))
                    })),
                    p = Object(n.useMemo)((function() {
                        return l.isFree ? 0 : l.isLite ? 1 : l.isBasic ? 2 : l.isPremium ? 3 : 0
                    }), [l.code]);
                return c === o.d.SMALL ? r.a.createElement($.a, {
                    className: "product_cover",
                    arrows: !1,
                    centerMode: !0,
                    centerPadding: "30px",
                    dots: !0,
                    dotsClass: "slide_pagination",
                    infinite: !1,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: p
                }, i) : r.a.createElement("div", {
                    className: "product_cover"
                }, i)
            }

            function ja(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Oa(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Oa(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oa(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            Na.propTypes = {
                model: ee.a.array.isRequired,
                onClickUpgrade: ee.a.func.isRequired,
                currentProduct: ee.a.instanceOf(m.c).isRequired
            };
            var wa = r.a.memo(Ka);

            function Ka(e) {
                var a = e.plan,
                    t = e.onClickUpgrade,
                    n = Object(o.e)().data,
                    l = n.region,
                    c = n.product,
                    i = ja(Object(aa.d)([], {
                        method: "get",
                        url: "/pay/p/pay/v1/subscription",
                        default: {
                            status: "",
                            productId: c.code
                        }
                    }), 1),
                    p = ja(i[0], 1)[0];
                return r.a.createElement(ka, {
                    model: ga({
                        region: l,
                        plan: a,
                        subscription: p
                    }),
                    currentProduct: c,
                    onClickUpgrade: t
                })
            }

            function Sa(e, a, t, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void t(e)
                }
                i.done ? a(o) : Promise.resolve(o).then(n, r)
            }

            function Ra(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Aa(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Aa(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Aa(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            Ka.propTypes = {
                plan: ee.a.oneOf(Object.values(ae.j)),
                onClickUpgrade: ee.a.func.isRequired
            };
            var xa = i.a.GUIDE_DOCS_URL,
                qa = r.a.memo(Ca);

            function Ca() {
                var e = Object(l.a)().t,
                    a = Object(aa.c)(),
                    t = Object(A.b)(),
                    i = Object(p.f)(),
                    s = function(e) {
                        return Object(f.c)((function(a, t) {
                            return {
                                type: "alert",
                                title: e,
                                onConfirm: t
                            }
                        }))
                    },
                    d = Object(o.e)().data.product,
                    y = Ra(Object(n.useState)(ae.j.ANNUAL), 2),
                    E = y[0],
                    g = y[1],
                    b = Object(na.a)(),
                    _ = Ra(Object(aa.d)([], {
                        method: "get",
                        url: "/pay/p/pay/v1/subscription",
                        default: {}
                    }), 1),
                    v = Ra(_[0], 1)[0];
                Object(n.useLayoutEffect)((function() {
                    var e = v.plan,
                        a = v.productId;
                    e && a && new m.c(a).isChargeable && g(e.split("_")[0])
                }), [v]);
                var h = Object(n.useCallback)(function() {
                    var n, l = (n = regeneratorRuntime.mark((function n(l) {
                        var o, p, y;
                        return regeneratorRuntime.wrap((function(n) {
                            for (;;) switch (n.prev = n.next) {
                                case 0:
                                    if (!(o = new m.c(l)).isBasic && !o.isPremium) {
                                        n.next = 9;
                                        break
                                    }
                                    return n.next = 4, a({
                                        method: "get",
                                        url: "/pay/p/pay/v1/subscription/check-discount",
                                        params: {
                                            productId: o.code
                                        }
                                    });
                                case 4:
                                    if (n.sent.data) {
                                        n.next = 9;
                                        break
                                    }
                                    return n.next = 9, Object(f.c)((function(a, t) {
                                        return {
                                            title: e("pay.upgrade.discountplan.alert_tit"),
                                            description: r.a.createElement(c.a, {
                                                i18nKey: "pay.upgrade.discountplan.alert_desc",
                                                components: [r.a.createElement(A.a, {
                                                    key: "0",
                                                    className: "link",
                                                    href: "".concat(xa, "/adm-blupgrade-hc")
                                                })]
                                            }),
                                            onConfirm: a,
                                            onCancel: t
                                        }
                                    }));
                                case 9:
                                    if ("SUSPENDED_TRIALEND" !== v.status) {
                                        n.next = 12;
                                        break
                                    }
                                    return n.next = 12, s(r.a.createElement(c.a, {
                                        i18nKey: "pay.upgrade.common.alert.convert"
                                    }));
                                case 12:
                                    if ("SUSPENDED_OVERDUE" !== v.status) {
                                        n.next = 15;
                                        break
                                    }
                                    return n.next = 15, s(r.a.createElement(c.a, {
                                        i18nKey: "pay.upgrade.common.alert.latefee"
                                    }));
                                case 15:
                                    if ("ACTIVE" === v.status) {
                                        n.next = 18;
                                        break
                                    }
                                    return n.next = 18, s(r.a.createElement(c.a, {
                                        i18nKey: "pay.upgrade.common.alert.domainstatus"
                                    }));
                                case 18:
                                    return n.next = 20, a({
                                        method: "get",
                                        url: "/admin/check-in-progress/domain-change"
                                    });
                                case 20:
                                    if (!n.sent.data) {
                                        n.next = 25;
                                        break
                                    }
                                    return n.next = 25, s(r.a.createElement(c.a, {
                                        i18nKey: "pay.upgrade.common.alert.groupname"
                                    }));
                                case 25:
                                    p = d.isTrial ? o.toTrial() : o, u.isMobile ? (y = "?currentProduct=".concat(d.code, "&targetProduct=").concat(p.code), t.open("".concat("/upgrade/upgrade").concat(y).concat("#upgrade-product")), b()) : i.push("#upgrade-product", {
                                        currentProduct: d.code,
                                        targetProduct: p.code
                                    });
                                case 27:
                                case "end":
                                    return n.stop()
                            }
                        }), n)
                    })), function() {
                        var e = this,
                            a = arguments;
                        return new Promise((function(t, r) {
                            var l = n.apply(e, a);

                            function c(e) {
                                Sa(l, t, r, c, i, "next", e)
                            }

                            function i(e) {
                                Sa(l, t, r, c, i, "throw", e)
                            }
                            c(void 0)
                        }))
                    });
                    return function(e) {
                        return l.apply(this, arguments)
                    }
                }(), [v, d.code]);
                return r.a.createElement("div", {
                    className: "works_product"
                }, r.a.createElement("div", {
                    className: "product_head"
                }, r.a.createElement("div", {
                    className: "plan_selector"
                }, r.a.createElement(Pa, {
                    label: e("pay.upgrade.btn.viewmonthly"),
                    checked: E === ae.j.MONTHLY,
                    onChecked: function() {
                        return g(ae.j.MONTHLY)
                    }
                }), r.a.createElement(Pa, {
                    label: e("pay.upgrade.btn.viewannual"),
                    checked: E === ae.j.ANNUAL,
                    onChecked: function() {
                        return g(ae.j.ANNUAL)
                    }
                })), E !== ae.j.ANNUAL && r.a.createElement("p", {
                    className: "plan_tips"
                }, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.promo.annual",
                    components: [r.a.createElement("em", {
                        key: "0",
                        className: "point"
                    })]
                }))), r.a.createElement("div", {
                    className: "product_body"
                }, r.a.createElement(wa, {
                    plan: E,
                    onClickUpgrade: h
                }), r.a.createElement(oa, null)))
            }

            function Pa(e) {
                var a = e.label,
                    t = e.checked,
                    n = e.onChecked,
                    l = Object(ta.b)();
                return r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    name: "plan",
                    id: "plan_".concat(l),
                    checked: t,
                    onClick: n,
                    onChange: function() {}
                }), r.a.createElement("label", {
                    htmlFor: "plan_".concat(l)
                }, a))
            }

            function Ia() {
                var e = Object(l.a)().t,
                    a = Object(o.e)().ui.view,
                    t = Object(d.a)();
                return r.a.createElement(p.b, {
                    className: "upgrade",
                    title: e("lnb.purchase.product-upgrade"),
                    guide: t ? "/adm-blupgrade-qm" : void 0,
                    bodyClassName: a === o.d.SMALL ? "m_type" : "pc_type"
                }, r.a.createElement(qa, null), r.a.createElement(Ze, null), r.a.createElement(se, null))
            }
            Pa.propTypes = {
                label: ee.a.string.isRequired,
                checked: ee.a.bool.isRequired,
                onChecked: ee.a.func.isRequired
            };
            var Ta = t(1711),
                La = t(140);

            function Da(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Ua(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Ua(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ua(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var Va = Object(n.createContext)({});

            function Ma(e) {
                var a = e.children,
                    t = e.autoScrollOpenedStep,
                    c = void 0 === t || t,
                    i = e.scrollContainerElem,
                    p = void 0 === i ? null : i,
                    u = Object(l.a)().t,
                    m = Object(o.e)().ui.view,
                    s = Da(Object(n.useState)(0), 2),
                    d = s[0],
                    y = s[1],
                    E = Da(Object(n.useState)(0), 2),
                    g = E[0],
                    b = E[1],
                    _ = Object(n.useMemo)((function() {
                        return m !== o.d.SMALL ? y : function(e) {
                            return y((function(a) {
                                if (c) {
                                    var t = p || document.querySelectorAll(".contents")[document.querySelectorAll(".contents").length - 1];
                                    if (!t) return e;
                                    var n = G.a.isFunction(e) ? e(a) : e;
                                    return G.a.isNumber(n) ? (t.scrollTop = 46 + 60 * n, n) : e
                                }
                                return e
                            }))
                        }
                    }), [y, c, p, m]),
                    v = Object(n.useCallback)((function(e) {
                        return function() {
                            return d === e ? _(null) : e <= g ? _(e) : void Object(f.c)({
                                type: "alert",
                                title: u("domain.layer.msg.completeformerstep"),
                                onConfirm: f.c.close
                            })
                        }
                    }), [d, g]),
                    h = Object(n.useMemo)((function() {
                        return {
                            openedStep: d,
                            activeStep: g,
                            handleClickStep: v,
                            setOpenedStep: _,
                            setActiveStep: b
                        }
                    }), [d, g, v, _, b]),
                    k = 0,
                    N = a.map((function(e) {
                        var a;
                        return (null === (a = e.type) || void 0 === a ? void 0 : a.type) !== Wa ? e : Object.assign({}, e, {
                            props: Object.assign({}, e.props, {
                                __step: k++
                            })
                        })
                    }));
                return r.a.createElement(Va.Provider, {
                    value: h
                }, r.a.createElement("ol", {
                    className: "lw_step_box"
                }, N))
            }

            function Wa(e) {
                var a = e.title,
                    t = e.children,
                    c = e.__step,
                    i = Object(l.a)().t,
                    o = Object(n.useContext)(Va),
                    p = o.openedStep,
                    u = o.activeStep,
                    m = o.handleClickStep,
                    s = o.setOpenedStep,
                    d = o.setActiveStep;
                return r.a.createElement("li", {
                    className: j()("item", {
                        fold: p !== c,
                        disactive: u < c
                    })
                }, r.a.createElement("h4", {
                    className: "tit"
                }, a), r.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: m(c)
                }, r.a.createElement("i", null, i("common.opn.open"))), G.a.isFunction(t) ? t({
                    activateNextStep: function() {
                        var e = c + 1;
                        s(e), u < e && d(e)
                    },
                    deactivateNextStep: function() {
                        d(c)
                    },
                    openPrevStep: function() {
                        var e = Math.max(c - 1, 0);
                        s(e)
                    }
                }) : t)
            }
            Ma.propTypes = {
                children: ee.a.node.isRequired,
                autoScrollOpenedStep: ee.a.bool,
                scrollContainerElem: ee.a.object
            }, Ma.Step = r.a.memo(Wa), Wa.propTypes = {
                title: ee.a.node.isRequired,
                children: ee.a.oneOfType([ee.a.node, ee.a.func]).isRequired,
                __step: ee.a.number.isRequired
            };
            var Fa = t(1935),
                Ba = t(1964);

            function Ga(e) {
                var a = e.response.data,
                    t = a.code,
                    n = a.message;
                return "ALREADY_EXIST_DOMAIN" === t ? De.a.t("pay.upgrade.domaininput.alert_overlap") : "INVALID_DOMAIN" === t || "EMPTY_DOMAIN" === t ? De.a.t("pay.upgrade.domaininput.alert_invalidformat") : "SUB_DOMAIN_EXCEED" === t ? De.a.t("pay.upgrade.domaininput.alert_subdomainexd") : "PROHIBIT_WORD" === t ? De.a.t("domain.addalias.ertxt.ngword", {
                    message: n
                }) : "BLACK_DOMAIN" === t ? De.a.t("domain.addalias.ertxt.blacklist") : "EXISTS_OFFER_DOMAIN_RECORD" === t ? De.a.t("unavailable.domain.alert") : De.a.t("org.alert.error.unknown.tit")
            }

            function Ha(e, a, t, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void t(e)
                }
                i.done ? a(o) : Promise.resolve(o).then(n, r)
            }

            function Ya(e) {
                return function() {
                    var a = this,
                        t = arguments;
                    return new Promise((function(n, r) {
                        var l = e.apply(a, t);

                        function c(e) {
                            Ha(l, n, r, c, i, "next", e)
                        }

                        function i(e) {
                            Ha(l, n, r, c, i, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function $a(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Ja(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Ja(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ja(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var Xa = i.a.GUIDE_DOCS_URL,
                za = "DOMAIN_INPUT",
                Qa = "DOMAIN_OWNERSHIP_CHECK";

            function Za(e) {
                var a = e.currentProduct,
                    t = e.targetProduct,
                    i = e.onCancel,
                    p = e.onFinish;

                function u(e) {
                    h(e.domain), I({
                        host: e.txtHost,
                        value: e.txtValue
                    }), D({
                        host: e.cnameHost,
                        value: e.cnameValue
                    });
                    var a = e.mxRecordDTO,
                        t = a.mxRecordHost,
                        n = a.mxRecordValue,
                        r = Object.keys(n).map((function(e) {
                            return [t, n[e], e]
                        }));
                    x(r)
                }
                Object(n.useLayoutEffect)((function() {
                    s.get("/admin/domain/owner/check-for-upgrade").then((function(e) {
                        u(e.data)
                    }))
                }), []);
                var m = Object(l.a)().t,
                    s = Object(aa.c)(),
                    d = Object(A.b)(),
                    y = Object(o.e)().data.region,
                    E = $a(Object(n.useState)(za), 2),
                    g = E[0],
                    b = E[1],
                    _ = $a(Object(n.useState)(""), 2),
                    v = _[0],
                    h = _[1],
                    k = $a(Object(n.useState)(""), 2),
                    N = k[0],
                    O = k[1],
                    S = $a(Object(n.useState)([]), 2),
                    R = S[0],
                    x = S[1],
                    q = $a(Object(n.useState)({
                        host: "",
                        value: ""
                    }), 2),
                    P = q[0],
                    I = q[1],
                    T = $a(Object(n.useState)({
                        host: "",
                        value: ""
                    }), 2),
                    L = T[0],
                    D = T[1],
                    U = function() {
                        var e = Ya(regeneratorRuntime.mark((function e() {
                            var a, t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (v && !N) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (!/\?|%|#|\/|\[|\]|;/.test(v) && !v.includes("..") && "." !== v) {
                                            e.next = 5;
                                            break
                                        }
                                        return O(m("domain.addalias.ertxt.nonexistent")), e.abrupt("return", Promise.reject());
                                    case 5:
                                        if (!/line|naver|worksmobile|admin|hangame|nhn/.test(v)) {
                                            e.next = 8;
                                            break
                                        }
                                        return O(m("pay.upgrade.domaininput.alert_blacklist")), e.abrupt("return", Promise.reject());
                                    case 8:
                                        return z.a.show(), e.next = 11, s.get("/admin/domains/".concat(v, "/new/check-domain-validation")).catch((function(e) {
                                            var a = Ga(e);
                                            return O(a), Promise.reject(e)
                                        })).finally((function() {
                                            return z.a.hide()
                                        }));
                                    case 11:
                                        return e.next = 13, s({
                                            method: "post",
                                            url: "/admin/domain/owner/active-for-upgrade",
                                            data: {
                                                domain: v
                                            }
                                        });
                                    case 13:
                                        a = e.sent, (t = a.data).isValid ? p(v) : (u(t), b(Qa));
                                    case 16:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    V = function() {
                        var e = Ya(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, s({
                                            method: "post",
                                            url: "/admin/domain/owner/active-for-upgrade",
                                            data: {
                                                domain: v
                                            }
                                        }).then((function(e) {
                                            return e.data.isValid ? Promise.resolve() : Promise.reject()
                                        })).catch((function(e) {
                                            return Object(f.c)((function(e, a) {
                                                return {
                                                    type: "alert",
                                                    title: m("pay.upgrade.domainownership.alert_72hrs"),
                                                    onConfirm: a
                                                }
                                            })), Promise.reject(e)
                                        }));
                                    case 2:
                                        p(v);
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return r.a.createElement(K.a, null, r.a.createElement(w.a, {
                    className: j()("ly_common", {
                        ly_chk_domain: g === za,
                        ly_mxrecord: g === Qa
                    })
                }, r.a.createElement("h3", {
                    className: "tit"
                }, function(e) {
                    var a = Object(l.a)().t;
                    return Object(n.useMemo)((function() {
                        return e.isPremium ? a("pay.upgrade.domainownership.tit_premium") : e.isBasic ? a("pay.upgrade.domainownership.tit_basic") : void 0
                    }), [e])
                }(t)), g === za && r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement("strong", null, m("pay.upgrade.domaininput.subtit"))), r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.domaininput.notify"
                })), r.a.createElement("div", {
                    className: "fm_domain"
                }, r.a.createElement("p", null, m("pay.upgrade.domaininput.header")), r.a.createElement("div", {
                    className: "fm"
                }, r.a.createElement("input", {
                    type: "text",
                    className: j()({
                        invalid: !!N
                    }),
                    value: v,
                    onChange: function(e) {
                        var a = e.currentTarget;
                        O(""), h(a.value.trim())
                    },
                    onKeyDown: function(e) {
                        13 === e.keyCode && U()
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    disabled: !v || N,
                    onClick: U
                }, m("pay.upgrade.domaininput.btn"))), r.a.createElement("p", {
                    className: "msg_alert"
                }, N)), r.a.createElement("ul", {
                    className: "notice"
                }, r.a.createElement("li", null, m("pay.upgrade.domaininput.desc1"), r.a.createElement("a", {
                    href: "#",
                    className: "ico_help",
                    onClick: Object(C.a)((function() {
                        d.open("".concat(Xa, "/adm-blupgrade-mxqm"))
                    }))
                })), r.a.createElement("li", null, m("pay.upgrade.domaininput.desc2"), r.a.createElement("span", {
                    className: "infor"
                }, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.domaininput.desc_example",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    }), r.a.createElement("strong", {
                        key: "1",
                        className: "point"
                    })]
                })), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, m("pay.upgrade.domaininput.desc2_sub1")))), a.isLite && r.a.createElement("li", null, m("pay.upgrade.domaininput.desc3"), r.a.createElement("a", {
                    key: "0",
                    href: "#",
                    className: "ico_help",
                    onClick: Object(C.a)((function() {
                        d.open("".concat(Xa, "/adm-blupgrade-tplqm"))
                    }))
                })))), g === Qa && r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "inner"
                }, r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement("strong", null, m("pay.upgrade.domainownership.subtit"))), r.a.createElement("p", {
                    className: "txt"
                }, m("pay.upgrade.domainownership.subtit_desc")), r.a.createElement("div", {
                    className: "chk_domain"
                }, r.a.createElement("p", {
                    className: "status"
                }, r.a.createElement("em", null, m("pay.upgrade.domainownership.status"))), r.a.createElement("p", {
                    className: "desc"
                }, m("pay.upgrade.domainownership.status_desc")), r.a.createElement("button", {
                    type: "button",
                    onClick: V
                }, m("pay.upgrade.domainownership.btn_check"))), r.a.createElement("div", {
                    className: "infor_domain"
                }, r.a.createElement("h4", {
                    className: "hd"
                }, m("pay.upgrade.domainownership.step_tit")), r.a.createElement("p", null, m("pay.upgrade.domainownership.step_subtit")), r.a.createElement("p", {
                    className: "desc"
                }, m("pay.upgrade.domainownership.step_desc")), r.a.createElement("div", {
                    className: "links"
                }, ("kr" === y ? [
                    [m("pay.upgrade.domainownership.hosting_gabia_guide"), "".concat(Xa, "/adm-blupgrade-gabia")],
                    [m("pay.upgrade.domainownership.hosting_whois_guide"), "".concat(Xa, "/adm-blupgrade-whois")],
                    [m("pay.upgrade.domainownership.hosting_others_guide_kr"), "".concat(Xa, "/adm-blupgrade-kretc")]
                ] : [
                    [m("pay.upgrade.domainownership.hosting_onamae_guide"), "".concat(Xa, "/adm-blupgrade-onamae")],
                    [m("pay.upgrade.domainownership.hosting_muumuu_guide"), "".concat(Xa, "/adm-blupgrade-mumu")],
                    [m("pay.upgrade.domainownership.hosting_valued_guide"), "".concat(Xa, "/adm-blupgrade-value")],
                    [m("pay.upgrade.domainownership.hosting_others_guide_jp"), "".concat(Xa, "/adm-blupgrade-etc")]
                ]).map((function(e, a) {
                    var t = $a(e, 2),
                        n = t[0],
                        l = t[1];
                    return r.a.createElement("a", {
                        key: a,
                        href: "#",
                        onClick: Object(C.a)((function() {
                            return d.open(l)
                        }))
                    }, n)
                }))))), r.a.createElement("ol", {
                    className: "step_box"
                }, r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, m("pay.upgrade.domainownership.step1")), r.a.createElement("p", null, m("pay.upgrade.domainownership.step1_tit")), r.a.createElement("div", {
                    className: "btns"
                }, ("kr" === y ? [
                    [m("pay.upgrade.domainownership.hosting_gabia"), "https://domain.gabia.com/navermail/index.php"],
                    [m("pay.upgrade.domainownership.hosting_whois"), "https://works.whoisdomain.kr/"]
                ] : []).map((function(e, a) {
                    var t = $a(e, 2),
                        n = t[0],
                        l = t[1];
                    return r.a.createElement("button", {
                        key: a,
                        type: "button",
                        onClick: function() {
                            return d.open(l)
                        }
                    }, n)
                })))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, m("pay.upgrade.domainownership.step2")), r.a.createElement("p", null, m("pay.upgrade.domainownership.step2_tit")), r.a.createElement("p", {
                    className: "desc"
                }, m("pay.upgrade.domainownership.step2_subtit"))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, m("pay.upgrade.domainownership.step3")), r.a.createElement("p", null, m("pay.upgrade.domainownership.step3_tit")), r.a.createElement("p", {
                    className: "desc"
                }, m("pay.upgrade.domainownership.step3_subtit")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null), r.a.createElement("col", {
                    className: "last"
                })), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.hostname")), r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.mxrecord")), r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.priority")))), r.a.createElement("tbody", null, R.map((function(e, a) {
                    var t = $a(e, 3),
                        n = t[0],
                        l = t[1],
                        c = t[2];
                    return r.a.createElement("tr", {
                        key: a
                    }, r.a.createElement("td", null, n || m("pay.upgrade.domainownership.blank")), r.a.createElement("td", null, l), r.a.createElement("td", null, c))
                })))), r.a.createElement("p", {
                    className: "txt spacing"
                }, r.a.createElement("i", {
                    className: "ico_alert2"
                }), m("pay.upgrade.domainownership.caution")), r.a.createElement("p", {
                    className: "txt"
                }, m("pay.upgrade.domainownership.caution_desc")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.hostname")), r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.txtrecord")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", null, P.host || m("pay.upgrade.domainownership.blank")), r.a.createElement("td", null, r.a.createElement("p", null, P.value))))), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.hostname")), r.a.createElement("th", {
                    scope: "col"
                }, m("pay.upgrade.domainownership.cname")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", null, L.host || m("pay.upgrade.domainownership.blank")), r.a.createElement("td", null, r.a.createElement("p", null, L.value))))), r.a.createElement("ul", {
                    className: "desc"
                }, r.a.createElement("li", null, m("pay.upgrade.domainownership.desc0")), r.a.createElement("li", null, m("pay.upgrade.domainownership.desc1")), r.a.createElement("li", null, m("pay.upgrade.domainownership.desc2")))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, m("pay.upgrade.domainownership.step4")), r.a.createElement("p", null, m("pay.upgrade.domainownership.step4_tit")), r.a.createElement("p", {
                    className: "desc"
                }, m("pay.upgrade.domainownership.step4_subtit"))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, m("pay.upgrade.domainownership.step5")), r.a.createElement("p", null, m("pay.upgrade.domainownership.step5_tit")), r.a.createElement("p", {
                    className: "desc"
                }, m("pay.upgrade.domainownership.step5_subtit1"), r.a.createElement("br", null), m("pay.upgrade.domainownership.step5_subtit2")), r.a.createElement("p", {
                    className: "task"
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: V
                }, m("pay.upgrade.domainownership.btn_check")))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: i
                }, m("common.close"))))
            }
            Za.propTypes = {
                currentProduct: ee.a.instanceOf(m.c).isRequired,
                targetProduct: ee.a.instanceOf(m.c).isRequired,
                onCancel: ee.a.func.isRequired,
                onFinish: ee.a.func.isRequired
            };
            var et = t(2067);

            function at() {
                var e = Object(A.b)(),
                    a = Object(o.e)().data.region;
                return Object(n.useMemo)((function() {
                    return "kr" === a ? function(e) {
                        var a = e.popup;
                        return [r.a.createElement(r.a.Fragment, {
                            key: "0"
                        }, r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.trialtopaid.desc1",
                            components: [r.a.createElement("strong", {
                                key: "0"
                            })]
                        }), r.a.createElement(c.a, {
                            i18nKey: "pay.upgrade.trialtopaid.desc1_detail",
                            components: [r.a.createElement("a", {
                                key: "0",
                                href: "#",
                                className: "link",
                                onClick: Object(C.a)((function() {
                                    a.open(Object(et.d)())
                                }))
                            })]
                        })), r.a.createElement(c.a, {
                            key: "1",
                            i18nKey: "pay.upgrade.trialtopaid.desc2"
                        }), r.a.createElement(c.a, {
                            key: "2",
                            i18nKey: "pay.upgrade.freetopaid.desc4"
                        }), r.a.createElement(c.a, {
                            key: "3",
                            i18nKey: "pay.upgrade.trialtopaid.desc4"
                        }), r.a.createElement(c.a, {
                            key: "4",
                            i18nKey: "pay.upgrade.trialtopaid.desc5",
                            components: [r.a.createElement("strong", {
                                key: "0"
                            })]
                        }), r.a.createElement(c.a, {
                            key: "5",
                            i18nKey: "pay.upgrade.trialtopaid.desc6"
                        })]
                    }({
                        popup: e
                    }) : [r.a.createElement(c.a, {
                        key: "0",
                        i18nKey: "pay.upgrade.freetopaid.desc1"
                    }), r.a.createElement(c.a, {
                        key: "1",
                        i18nKey: "pay.upgrade.freetopaid.desc2",
                        components: [r.a.createElement(A.a, {
                            key: "0",
                            href: "https://line.worksmobile.com/jp/contactus/join/"
                        })]
                    }), r.a.createElement(c.a, {
                        key: "3",
                        i18nKey: "pay.upgrade.freetopaid.desc3",
                        components: [r.a.createElement("strong", {
                            key: "0"
                        })]
                    }), r.a.createElement(c.a, {
                        key: "4",
                        i18nKey: "pay.upgrade.freetopaid.desc4"
                    }), r.a.createElement(c.a, {
                        key: "5",
                        i18nKey: "pay.upgrade.freetopaid.desc5"
                    })]
                }), [a])
            }
            var tt = r.a.memo(nt);

            function nt() {
                return r.a.createElement("ul", {
                    className: "lw_note_list"
                }, at().map((function(e, a) {
                    return r.a.createElement("li", {
                        key: a
                    }, e)
                })))
            }
            var rt = i.a.GUIDE_DOCS_URL;

            function lt(e) {
                var a = e.checked,
                    t = e.onChange,
                    n = Object(l.a)().t;
                return r.a.createElement("div", {
                    className: "lw_table tb_rows_drop tb_sub"
                }, r.a.createElement("h4", {
                    className: "tb_tit"
                }, n("pay.upgrade.trialtopaid.companyinfo.service_subtit")), r.a.createElement("div", {
                    className: "txt_box"
                }, r.a.createElement("div", {
                    className: "terms_box_scroll"
                }, r.a.createElement("h5", null, "제1장 총 칙"), r.a.createElement("h6", null, "제1조 (목적)"), r.a.createElement("p", null, "이 약관은 네이버클라우드 주식회사 (이하 ‘회사’)가 제공하는 NAVER WORKS 서비스(이하 ‘NAVER WORKS’)의 이용과 관련하여 ‘회사’와 ‘회원’ 간 권리와 의무 및 기타 필요한 사항을 규정하는데 그 목적이 있습니다."), r.a.createElement("h6", null, "제2조 (용어의 정의)"), r.a.createElement("p", null, "이 약관에서 사용하는 용어의 정의는 아래와 같습니다："), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘NAVER WORKS’라 함은 ‘회사’가 ‘회원’에게 제공하는 메일(전자우편 관리 서비스), 캘린더(일정 관리 서비스), 주소록(주소록 관리 서비스), 드라이브(파일 관리 서비스), 홈(사내포털), 메시지, NAVER WORKS App 등 관련 제반 서비스를 의미합니다."), r.a.createElement("li", null, "② ‘회원’이라 함은 ‘NAVER WORKS’에 접속하여 본 약관에 따라 ‘회사’와 이용계약을 체결하고 ‘회사’가 제공하는 ‘NAVER WORKS’를 이용하는 자를 의미합니다."), r.a.createElement("li", null, "③ ‘구성원’이라 함은 ‘회원’으로부터 ‘NAVER WORKS’ 이용권한을 부여 받아 ‘회원’의 관리하에 ‘NAVER WORKS’를 이용하는 자를 의미하며, ‘회원’으로부터 부여받는 권한에 따라 ‘관리자’ 및 ‘일반 구성원’으로 구분됩니다."), r.a.createElement("li", null, "④ ‘관리자’라 함은 ‘NAVER WORKS’의 모든 관리 기능을 이용할 수 있고, ‘NAVER WORKS’ 이용계약을 해지할 수 있는 ‘회원’ 본인 또는 ‘회원’을 대표・대리하는 ‘구성원’을 의미합니다."), r.a.createElement("li", null, "⑤ ‘일반 구성원’이라 함은 별다른 관리 권한 없이 ‘NAVER WORKS’을 이용하는 ‘구성원’을 의미합니다."), r.a.createElement("li", null, "⑥ ‘그룹사’는 ‘회원’의 한 유형으로 본 서비스에서 ‘회원’의 동의 및 설정에 따라 허용되는 범위 내에서 ‘NAVER WORKS’의 관리 기능을 이용할 수 있는 다른 법인 또는 기타 단체들로 이루어진 그룹을 말합니다."), r.a.createElement("li", null, "⑦ ‘도메인(domain)’이라 함은 ‘NAVER WORKS’ 이용을 위하여 필요한 인터넷상의 주소를 말합니다."), r.a.createElement("li", null, "⑧ ‘외부 그룹’이라 함은 같은 ‘회원’에 포함되어 있지 아니한 개인 및 회사 사이에 메시지, 노트, 일정, 폴더 기능을 함께 사용할 수 있는 그룹을 의미합니다."), r.a.createElement("li", null, "⑨ ‘서비스 Admin 콘솔’이란 ‘회사’가 ‘NAVER WORKS’ 이용을 위하여 ‘회원’에게 제공하는 온라인 도구로서 ‘회원’은 ‘서비스 Admin 콘솔’을 사용하여 ‘구성원’의 구분 및 각 ‘구성원’의 ‘NAVER WORKS’ 이용범위 등 ‘NAVER WORKS’ 이용에 필요한 사항을 ‘회사’가 허락하는 범위 내에서 직접 설정합니다."), r.a.createElement("li", null, "⑩ ‘developer 콘솔’이란 ‘회사’가 ‘NAVER WORKS’와 ‘회원’이 보유한 자원의 연계를 위해 ‘회원’에게 제공하는 온라인 도구로서 ‘회원’의 판단과 책임하에 ‘회원’이 직접 설정하여 사용합니다."), r.a.createElement("li", null, "⑪ ‘아이디(ID)’라 함은 ‘구성원’의 식별 및 ‘NAVER WORKS’ 이용을 위해 필요한 특정 문자열과 ‘회원’이 정한 그룹명 또는 도메인의 조합을 의미합니다. ‘구성원’의 ‘아이디’는 ‘회원’이 승인합니다."), r.a.createElement("li", null, "⑫ ‘비밀번호’라 함은 ‘회원’이 설정한 ‘아이디’와 일치되는 ‘회원’임을 확인하고 비밀보호를 위해 ‘회원’ 자신이 정한 문자, 숫자 또는 부호의 조합을 의미합니다."), r.a.createElement("li", null, "⑬ ‘체험판 서비스’라 함은 ‘회원’이 ‘NAVER WORKS’의 ‘유료서비스’를 이용하기 앞서 별도의 비용을 ‘회사’에 지급하지 않고 ‘유료서비스’의 기능을 ‘체험판 서비스’ 가입 시 동의한 특정 기간 동안 체험해 보는 것을 의미합니다."), r.a.createElement("li", null, "⑭ ‘유료서비스’라 함은 ‘회원’이 ‘NAVER WORKS’의 서비스를 이용하는데 있어서 별도의 비용을 지급하고 사용하는 것을 의미합니다."), r.a.createElement("li", null, "⑮ ‘결제’라 함은 ‘회원’이 ‘NAVER WORKS’의 ‘유료서비스’를 이용하기 위하여 비용을 ‘회사’에 지급하는 것을 의미합니다."), r.a.createElement("li", null, "⑯ ‘월간 요금제’라 함은 ‘회원’이 본 서비스의 이용과 관련하여 회사가 상품과 월별 사용 구성원 수 기반해 해당하는 비용을 청구하는 요금제를 의미합니다."), r.a.createElement("li", null, "⑰ ‘연간 요금제’라 함은 ‘회원’이 본 서비스의 이용과 관련하여 ‘회원’이 년 단위의 사용을 약속하고 ‘회사’가 일정 할인율을 적용하여 월별로 청구하는 요금제를 의미합니다."), r.a.createElement("li", null, "⑱ ‘파트너’라 함은 ‘회사’로부터 ‘NAVER WORKS’에 대한 판매 및 재판매 권한을 위임 받아 수행할 수 있는 자 또는 ‘NAVER WORKS’와 다른 서비스를 결합하여 서비스를 제공할 수 있도록 ‘회사’로부터 허락을 받은 솔루션 개발사나 서비스 제공사를 의미합니다.")), r.a.createElement("h6", null, "제3조 (약관의 게시와 개정)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 이 약관의 내용을 ‘회원’이 쉽게 알 수 있도록 ‘NAVER WORKS’ 홈페이지(이하 ‘서비스 홈페이지’) 초기 화면에 게시합니다. 또한 ‘회사’는 이 약관을 ‘회원’이 그 전부를 쉽게 확인할 수 있도록 기술적 조치를 취합니다."), r.a.createElement("li", null, "② ‘회사’는 약관의 규제에 관한 법률, 정보통신망 이용촉진 및 정보보호 등에 관한 법률 등 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있습니다."), r.a.createElement("li", null, "③ ‘회사’가 이 약관을 개정하고자 할 경우에는 적용일자 및 개정사유를 명시하여 현행약관과 함께 제1항의 방식에 따라 그 개정약관의 적용일자 7일전부터 적용일자 전일까지 공지합니다. 다만, ‘회원’에게 불리한 약관 개정의 경우에는 30일 전부터 공지를 진행함과 아울러 일정기간 ‘아이디’로 등록된 전자우편주소, 회원가입신청 시 등록한 보조전자우편주소, ‘NAVER WORKS’ 내 전자우편, 로그인시 동의창 등 1개 이상의 전자적 수단을 통해 ‘회원’에게 따로 명확히 통지합니다."), r.a.createElement("li", null, "④ ‘회사’가 전항에 따라 개정약관을 공지 또는 통지하면서 ‘회원’에게 공지 기간 내에 거부의 의사표지를 하지 않으면 약관 개정에 동의한 것으로 본다는 뜻을 명확하게 공지 또는 통지하였음에도 ‘회원’이 명시적으로 거부의 의사표시를 하지 아니한 경우 ‘회원’이 개정약관에 동의한 것으로 봅니다."), r.a.createElement("li", null, "⑤ ‘회원’이 개정약관의 적용에 동의하지 않는 경우 ‘회사’는 개정약관의 내용을 적용할 수 없으며, 이 경우 ‘회원’은 이용계약을 해지할 수 있습니다. 다만, 기존약관을 적용할 수 없는 특별한 사정이 있는 경우에는 ‘회사’가 ‘회원’과의 이용계약을 해지할 수 있습니다.")), r.a.createElement("h6", null, "제4조(약관의 해석)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 ‘NAVER WORKS’를 위하여 별도의 정책을 둘 수 있으며, 이를 ‘회원’이 확인할 수 있도록 ‘서비스 홈페이지’ 등에 게시합니다. ‘회사’가 게시한 정책 내용이 이 약관과 상충될 경우 별도의 정책이 우선하여 적용됩니다."), r.a.createElement("li", null, "② 이 약관에서 정하지 아니한 사항이나 해석에 대해서는 전항의 정책, 관련 법령 또는 상관례에 따릅니다.")), r.a.createElement("h6", null, "제5조 (‘NAVER WORKS’ 이용계약 체결 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘NAVER WORKS’ 이용계약은 ‘회원’이 되고자 하는 자(이하 ‘가입신청자’)가 이 약관의 내용에 대하여 동의를 한 다음 회원가입신청을 하고 ‘회사’가 이러한 신청에 대하여 승낙함으로써 체결됩니다."), r.a.createElement("li", null, "② ‘회사’는 ‘가입신청자’의 신청에 대하여 ‘NAVER WORKS’ 이용을 승낙함을 원칙으로 합니다. 다만, ‘회사’는 아래 각 호에 해당하는 신청에 대하여는 승낙을 하지 않거나 사후에 이용계약을 해지할 수 있습니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. ‘가입신청자’가 이 약관에 의하여 이전에 ‘회원’ 자격을 상실한 적이 있는 경우. 단 ‘회사’의 ‘회원’ 재가입 승낙을 얻은 경우에는 예외로 함"), r.a.createElement("li", null, "2. 실명이 아니거나 타인의 명의를 이용한 경우"), r.a.createElement("li", null, "3. 허위의 정보를 기재하거나, ‘회사’가 요청하는 내용을 기재하지 않은 경우"), r.a.createElement("li", null, "4. 위법, 불법행위 등 부정한 용도로 ‘NAVER WORKS’를 이용하고자 하는 경우"), r.a.createElement("li", null, "5. ‘가입신청자’가 미성년자인 경우"), r.a.createElement("li", null, "6. ‘가입신청자’의 귀책사유로 인하여 승인이 불가능하거나 기타 규정한 제반 사항을 위반하여 신청하는 경우"))), r.a.createElement("li", null, "③ 제1항의 회원가입신청에 있어 ‘회사’는 전문기관을 통한 실명확인 및 본인인증을 요청할 수 있습니다."), r.a.createElement("li", null, "④ ‘회사’는 ‘NAVER WORKS’ 관련 설비의 여유가 없거나, 기술상 또는 업무상 문제가 있는 경우에는 승낙을 유보할 수 있습니다."), r.a.createElement("li", null, "⑤ 본 조에 따라 회원가입신청의 승낙을 하지 아니하거나 유보한 경우, ‘회사’는 원칙적으로 이를 ‘가입신청자’에게 알립니다."), r.a.createElement("li", null, "⑥ ‘NAVER WORKS’ 이용계약의 성립 시기는 ‘회사’가 회원가입신청에 대한 완료를 신청절차 상에서 표시한 시점으로 합니다."), r.a.createElement("li", null, "⑦ ‘회원’이 회원가입신청 시 제공한 개인정보는 관련 법령 및 ‘회사’의 개인정보취급방침의 적용을 받습니다."), r.a.createElement("li", null, "⑧ ‘서비스’의 유료 서비스는 Lite, Basic과 Premium 상품으로 구분되며, 상세한 사항은 홈페이지를 통해서 확인할 수 있습니다. ‘회원’의 상품 선택에 따라 ‘회사’가 ‘회원’에게 제공하는 서비스와 제공 수준이 결정됩니다."), r.a.createElement("li", null, "⑨ ‘회원’이 ‘유료서비스’의 이용을 위해서는 ‘관리자’ 등 ‘회원’을 대표하는 ‘구성원’이 ‘서비스 Admin 콘솔’에서 사업자의 경우 사업자등록증, 공공기관의 경우 공공기관등록증을 제출하고 유료결제를 위한 결제 정보를 입력하거나 ‘파트너’를 통해 ‘유료 서비스’이용에 대한 계약을 체결해야 합니다."), r.a.createElement("li", null, "⑩ ‘파트너’를 통해 ‘유료 서비스’ 이용에 대한 계약을 체결한 자에 대해서는 ‘파트너’와 체결한 별도의 ‘NAVER WORKS’ 이용계약(이하 ‘유료 이용계약’)과 이 약관이 적용이 됩니다. 단 ‘유료 이용계약’과 이 약관의 내용이 다를 경우 ‘유료 이용계약’의 내용이 우선하여 적용됩니다."), r.a.createElement("li", null, "⑪ ‘회원’이 ‘NAVER WORKS’ 중 아카이빙(Archiving)서비스를 사용하는 경우에 아래 각호가 적용됩니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. ‘회원’이 아카이빙(Archiving) 기능을 특정 ‘구성원’에 적용하는 경우 적용 시점 기준으로 보관기간이 적용됩니다. 단, ‘구성원’이 이미 삭제하여 확인할 수 없는 데이터는 소급되어 반영되지 않습니다."), r.a.createElement("li", null, "2. ‘회원’이 ‘NAVER WORKS’ 또는 아카이빙(Archiving) 서비스 이용을 갱신하지 않거나 법적으로 ‘회원’의 데이터 보관이 의무사항이 아닌 경우 ‘회사’는 (가)’NAVER WORKS’ 이용계약이 종료되거나, (나)’회원’이 아카이빙(Archiving) 서비스를 갱신하지 않거나 (다)’회원’이 지정한 보관 기간이 지난 경우 아카이빙(Archiving) 서비스 내 ‘회원’의 데이터를 보관할 의무가 없습니다."), r.a.createElement("li", null, "3. 아카이빙(Archiving) 대상 서비스는 메일과 메시지로 한정합니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term1")
                }, "아카이빙 관련 상세정보 바로가기"))))), r.a.createElement("h6", null, "제6조 (정보의 변경)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회원’은 개인정보관리 화면을 통하여 언제든지 본인의 정보를 열람하고 수정할 수 있습니다. 다만, ‘NAVER WORKS’ 관리를 위해 필요한 실명, ‘아이디’, ‘도메인’, ‘그룹명’ 등 ‘회사’가 수정을 불허하는 항목의 수정은 ‘회사’와 사전 합의가 필요합니다."), r.a.createElement("li", null, "② ‘구성원’은 ‘NAVER WORKS’ 내 개인정보관리 화면을 통하여 자신의 정보를 수정할 수 있습니다. 다만 ‘회사’ 또는 ‘회원’이 허용하지 않는 정보의 경우 수정할 수 없습니다."), r.a.createElement("li", null, "③ ‘회원’은 회원가입신청 시 기재한 사항이 변경되었을 경우 온라인으로 수정을 하거나 전자우편 기타 방법으로 ‘회사’에 대하여 그 변경사항을 알려야 합니다."), r.a.createElement("li", null, "④ ‘회원’ 또는 ‘구성원’이 자신의 정보에 대한 변경사항을 적절히 수정하지 않아 발생한 불이익에 대하여 ‘회사’는 책임을 부담하지 않습니다.")), r.a.createElement("h6", null, "제7조 (개인정보 보호 의무)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 정보통신망 이용촉진 및 정보보호 등에 관한 법률 등 관련 법령이 정하는 바에 따라 ‘회원’의 개인정보를 보호하기 위해 노력합니다."), r.a.createElement("li", null, "② 개인정보의 보호 및 사용에 대해서는 관련 법령 및 ‘회사’의 개인정보처리방침이 적용됩니다. 다만, ‘회사’의 공식 사이트 이외의 링크된 사이트에서는 ‘회사’의 개인정보처리방침이 적용되지 않습니다."), r.a.createElement("li", null, "③ ‘회원’은 ‘구성원’의 개인정보처리자로서 개인정보보호법 등 관련 법령이 정한 바에 따라 ‘구성원’의 개인정보를 보호하여야 합니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term2")
                }, "개인정보처리방침 바로가기"))), r.a.createElement("h6", null, "제8조 ( ‘아이디’ 및 ‘비밀번호’의 관리에 대한 의무)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회원’ 및 ‘구성원’의 ‘아이디’와 ‘비밀번호’에 관한 관리책임은 ‘회원’ 및 ‘구성원’에게 있으며, 이를 제3자가 이용하도록 하여서는 안 됩니다."), r.a.createElement("li", null, "② ‘회사’는 ‘회원’ 또는 ‘구성원’의 ‘아이디’ 또는 개인정보가 유출 우려가 있거나, 반사회적 또는 미풍양속에 어긋나거나 ‘회사’ 및 ‘회사’의 운영자로 오인될 우려가 있는 경우, 해당 ‘아이디’의 이용을 제한할 수 있습니다."), r.a.createElement("li", null, "③ ‘회원’은 ‘아이디’ 및 ‘비밀번호’가 도용되거나 제3자가 사용하고 있음을 인지한 경우에는 이를 즉시 ‘회사’에 통지하고 ‘회사’의 안내에 따라야 합니다."), r.a.createElement("li", null, "④ 제3항의 경우에 해당 ‘회원’이 ‘회사’에 그 사실을 통지하지 않거나, 통지 후 ‘회사’의 안내에 따르지 않아 발생한 불이익에 대하여 ‘회사’는 책임을 부담하지 않습니다.")), r.a.createElement("h6", null, "제9조 (‘회원’에 대한 통지)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’가 ‘회원’에 대한 통지를 하는 경우 이 약관에 별도 규정이 없는 한 ‘아이디’로 등록한 전자우편주소 또는 회원가입신청 시 등록한 보조전자우편주소로 할 수 있습니다."), r.a.createElement("li", null, "② ‘회사’가 ‘관리자’에게 통지한 경우 이는 ‘회원’에게 통지한 것으로 봅니다. ‘회원’은 ‘관리자’ 정보에 대한 관리 및 적절한 정보로의 변경 책임을 부담합니다."), r.a.createElement("li", null, "③ ‘회원’ 전체에 대한 통지의 경우 ‘회사’는 7일 이상 ‘서비스 홈페이지’ 게시판에 해당 내용을 게시함으로써 전항의 통지를 갈음할 수 있습니다."), r.a.createElement("li", null, "④ ‘회원’은 ‘회사’가 ‘회원’에게 통지한 사항에 대하여 ‘구성원’에게 통지할 책임을 부담합니다.")), r.a.createElement("h6", null, "제10조 (‘회사’의 의무)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 관련 법령과 이 약관이 금지하거나 미풍양속에 반하는 행위를 하지 않으며, 계속적이고 안정적으로 ‘NAVER WORKS’를 제공하기 위하여 최선을 다하여 노력합니다."), r.a.createElement("li", null, "② ‘회사’는 ‘회원’이 안전하게 ‘NAVER WORKS’를 이용할 수 있도록 개인정보 보호를 위해 보안시스템을 갖추어야 하며 개인정보취급방침을 공시하고 준수합니다."), r.a.createElement("li", null, "③ ‘회사’는 ‘NAVER WORKS’ 이용과 관련하여 발생하는 ‘회원’의 불만 또는 피해구제요청을 적절하게 처리할 수 있도록 필요한 인력 및 시스템을 구비합니다."), r.a.createElement("li", null, "④ ‘회사’는 ‘NAVER WORKS’ 이용과 관련하여 ‘회원’으로부터 제기된 의견이나 불만이 정당하다고 인정할 경우에는 이를 처리하여야 합니다. ‘회원’이 제기한 의견이나 불만사항에 대해서는 게시판을 활용하거나 전자우편 등을 통하여 ‘회원’에게 처리과정 및 결과를 전달할 수 있습니다."), r.a.createElement("li", null, "⑤ ‘회사’가 ‘회원’에 대한 ‘NAVER WORKS’의 제공이 불가능해지는 경우, ‘회사’는 ‘NAVER WORKS’의 제공 중지일자의 3개월 전까지 제9조에서 정한 방법으로 ‘회원’에게 통지합니다. 다만, ‘회사’가 3개월 전에 통지할 수 없는 부득이한 사유가 있는 경우 ‘회사’는 ‘NAVER WORKS’를 제공할 수 없게 된 날까지 ‘회원’에게 통지하는 것으로 3개월 전 통지의무를 갈음할 수 있습니다.")), r.a.createElement("h6", null, "제11조 (‘회원’의 의무)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회원’은 아래 각 호의 행위를 하여서는 안 됩니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. 회원가입신청 또는 기입정보의 변경 시 허위내용의 등록"), r.a.createElement("li", null, "2. 타인의 정보도용"), r.a.createElement("li", null, "3. ‘회사’가 게시한 정보의 변경"), r.a.createElement("li", null, "4. 불법소프트웨어 등 법령에서 금지하거나 ‘회사’가 공지사항 등을 통해 금지하는 소프트웨어 등 정보의 복제, 전송, 공유하는 행위"), r.a.createElement("li", null, "5. ‘회사’ 및 기타 제3자의 저작권 등 지적재산권에 대한 침해"), r.a.createElement("li", null, "6. ‘회사’ 및 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위"), r.a.createElement("li", null, "7. 외설 또는 폭력적인 메시지/화상/음성, 기타 공서양속에 반하는 정보, 위법행위에 해당하거나 위법행위를 조장하는 내용, 인종/국적/성별 등 차별로 이어지는 표현이나 기타 반사회적 내용, 면식이 없는 만남을 유도하거나 타인에 대한 비방을 목적으로 하는 등 타인에게 불쾌감을 주는 표현을 ‘NAVER WORKS’를 이용하여 복제, 전송, 방송, 공유하는 행위"), r.a.createElement("li", null, "8. ‘회사’의 동의 없이 영리를 목적으로 ‘NAVER WORKS’를 사용하는 행위"), r.a.createElement("li", null, "9. 기타 ‘회사’가 불법적이거나 부당하다고 판단한 행위"))), r.a.createElement("li", null, "② ‘회원’은 관련 법령, 이 약관, ‘NAVER WORKS’ 운영정책, ‘NAVER WORKS’ 고객센터 내 도움말, ‘NAVER WORKS’와 관련하여 ‘회사’가 공지한 주의사항 및 통지사항 등을 준수하여야 하며, 기타 ‘회사’의 업무에 방해되는 행위를 하여서는 안 됩니다."), r.a.createElement("li", null, "③ ‘회원’은 ‘구성원’이 전항의 의무를 준수하도록 조치하여야 합니다. ‘구성원’이 전항의 의무를 위반할 경우 ‘회사’는 해당 ‘구성원’에 대한 제재 등 ‘관리자’의 권한 일부를 직접 행사할 수 있으며, ‘구성원’의 위반행위는 ‘회원’의 위반행위로 봅니다."), r.a.createElement("li", null, "④ ‘회원’은 ‘유료서비스’를 신청하기 전에 반드시 ‘회사’가 서비스 홈페이지를 통해 제공하는 상품의 이용조건과 거래조건을 확인한 후 신청하여야 합니다. 이를 확인하지 않고 ‘유료서비스’를 신청하여 발생한 모든 손실, 손해에 대한 책임은 ‘회사’의 귀책사유가 인정되지 않는 한 ‘회원’이 부담합니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term3")
                }, "상품의 이용조건과 거래조건 관련 상세정보 바로가기"), r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term4")
                }, "메일 발송 제한 정책 관련 도움말 바로가기"))), r.a.createElement("h5", null, "제2장 ‘NAVER WORKS’ 이용 일반"), r.a.createElement("h6", null, "제12조 (‘NAVER WORKS’의 제공 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 ‘NAVER WORKS’의 연중무휴, 1일 24시간 제공함을 원칙으로 합니다."), r.a.createElement("li", null, "② ‘회사’는 컴퓨터 등 정보통신설비의 보수점검, 교체 및 고장, 통신두절 또는 운영상 상당한 이유가 있는 경우 ‘NAVER WORKS’의 제공을 일시적으로 중단할 수 있습니다. 이 경우 ‘회사’는 ‘NAVER WORKS’의 제공이 중단되기 7일전에 제9조에서 정한 방법으로 ‘회원’에게 통지합니다. 다만, ‘회사’가 사전에 통지할 수 없는 부득이한 사유가 있는 경우 사후에 통지할 수 있습니다."), r.a.createElement("li", null, "③ ‘회사’는 ‘NAVER WORKS’의 제공에 필요한 경우 정기점검을 실시할 수 있으며, 정기점검시간은 ‘서비스 홈페이지’에 공지한 바에 따릅니다.")), r.a.createElement("h6", null, "제13조 (‘NAVER WORKS’의 변경)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 상당한 이유가 있는 경우에 운영상, 기술상의 필요에 따라 ‘NAVER WORKS’의 전부 또는 일부를 변경할 수 있습니다."), r.a.createElement("li", null, "② ‘NAVER WORKS’의 내용, 이용방법, 이용시간, 이용금액에 대하여 변경이 있는 경우에는 변경사유, 변경될 내용 및 제공일자 등은 그 변경 전에 ‘서비스 홈페이지’에 게시하여야 합니다."), r.a.createElement("li", null, "③ ‘회원’은 본 조에 의한 ‘NAVER WORKS’의 변경에 동의하지 않을 경우 ‘NAVER WORKS’ 이용계약을 해지할 수 있습니다.")), r.a.createElement("h6", null, "제14조 (‘NAVER WORKS’ 정보 제공 및 안내)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 ‘회원’이 ‘NAVER WORKS’ 이용 중 필요하다고 인정되는 다양한 정보를 공지사항이나 전자우편 등의 방법으로 ‘회원’에게 제공할 수 있습니다."), r.a.createElement("li", null, "② 제1항의 정보를 전화 및 모사전송기기에 의하여 전송하려고 하는 경우에는 ‘회원’의 사전 동의를 받아서 전송합니다. 다만, ‘회원’의 거래관련 정보 및 고객문의 등에 대한 회신에 있어서는 제외됩니다."), r.a.createElement("li", null, "③ ‘회사’는 ‘NAVER WORKS’의 운영과 관련하여 ‘NAVER WORKS’ 화면, ‘서비스 홈페이지’, ‘구성원’의 전자우편 등에 서비스 이용과 관련된 안내 내용을 게재할 수 있습니다. 안내 내용이 게재된 전자우편을 수신한 ‘회원’은 ‘회사’에 대하여 그 수신을 거절할 수 있습니다."), r.a.createElement("li", null, "④ ‘회원’은 ‘NAVER WORKS’와 관련하여 ‘회사’가 게시・제공하는 게시물 또는 기타 정보를 변경, 수정, 제한하는 등의 조치를 취하지 않습니다.")), r.a.createElement("h6", null, "제15조 (‘NAVER WORKS’ 생성)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회원’은 ‘NAVER WORKS’ 생성 시 보유하고 있는 ‘도메인’을 입력해야 하며, ‘회사’는 ‘NAVER WORKS’에서 등록되어 사용 중인 ‘도메인’에 대한 소유권을 확인하기 위해 가입 후 TXT, CNAME입력을 통해 확인을 진행합니다."), r.a.createElement("li", null, "② ‘회원’은 ‘NAVER WORKS’ 생성 시 ‘그룹명’을 사용할 경우 ‘도메인’에 대한 소유권 확인을 별도로 진행하지 않습니다.")), r.a.createElement("h6", null, "제16조 (결제등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 ‘회원’이 이용 중인 ‘NAVER WORKS’의 ‘유료서비스’의 전월 요금을 매월 1일에 청구하고, 이때 청구된 금액의 유효일은 청구일이 속한 월 말일까지입니다."), r.a.createElement("li", null, "② ‘회원’은 ‘NAVER WORKS’의 ‘유료서비스’를 신청할 때 ‘월간 요금제’와 ‘연간 요금제’ 중 하나를 선택할 수 있습니다. 다음 각 호의 사항을 유의하여야 합니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. ‘월간요금제’는 ‘회원’ 또는 ‘관리자’가 ‘연간 요금제’로 전환할 수 있으며 ‘연간 요금제’에서 ‘월간 요금제’로도 전환할 수 있습니다. 단, 계약 기간 중에는 변경이 불가능합니다."), r.a.createElement("li", null, "2. ‘회원’ 또는 ‘관리자’가 ‘구성원’을 삭제하는 경우, 삭제한 ‘구성원’을 삭제일부터 ‘서비스 Admin콘솔’에서 안내되는 일정기간 내에 복직처리가 가능합니다. 복직처리 가능 기간 동안 해당 ‘구성원’의 비용은 비과금 처리됩니다."), r.a.createElement("li", null, "3. ‘회원’은 계약된 기간 종료 이후에 계약의 종료, 계약의 자동갱신, 계약의 조건변경, 요금제 전환 등을 직접 설정할 수 있으며, ‘회원’이 설정을 변경하지 않으면 계약의 자동갱신으로 처리됩니다."), r.a.createElement("li", null, "4. ‘유료서비스’를 사용 중인 경우 ‘체험판 서비스’로 전환할 수 없습니다."))), r.a.createElement("li", null, "③ ‘NAVER WORKS’의 ‘유료서비스’에 대한 ‘결제’는 신용카드를 통해 이루어집니다."), r.a.createElement("li", null, "④ ‘회원’은 ‘유료서비스’ 결제와 관련하여 ‘회원’이 입력한 정보가 정확한지 여부를 확인해야 하며, 그 정보와 관련하여 발생한 책임과 불이익을 전적으로 부담합니다."), r.a.createElement("li", null, "⑤ ‘회원’은 ‘NAVER WORKS’의 ‘유료서비스’에 대해 세금을 포함하여 지불해야 합니다. ‘세금’은 ‘회원’이 계약하는 ‘회사’의 주소지 국가 세법에 따라서 지정됩니다."), r.a.createElement("li", null, "⑥ ‘회원’이 청구요금을 미결제하여 발생한 ‘연체 정지’ 기간에도 데이터가 보관됩니다."), r.a.createElement("li", null, "⑦ ‘회원’의 ‘연체’기간에는 월 2%의 연체 가산금이 추가 부과됩니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term5")
                }, "결제 관련 상세정보 바로가기"))), r.a.createElement("h6", null, "제17조 (이용제한 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 ‘회원’ 또는 ‘구성원’이 이 약관을 위반하거나 ‘회원’ 또는 ‘구성원’이 ‘NAVER WORKS’의 정상적인 운영을 방해한 경우, 경고, 일시정지, 영구이용정지 등으로 ‘회원’의 ‘NAVER WORKS’ 이용을 단계적으로 제한할 수 있습니다."), r.a.createElement("li", null, "② ‘회사’는 전항에도 불구하고 명의도용 및 결제도용, 저작권법을 위반한 불법프로그램의 제공 및 운영방해, 정보통신망 이용촉진 및 정보보호 등에 관한 법률을 위반한 불법통신 및 해킹, 악성프로그램의 배포, 접속권한 초과행위 등과 같이 관련 법령을 위반한 경우에는 즉시 영구이용정지를 할 수 있습니다. 본 항에 따른 영구이용정지 시 ‘NAVER WORKS’ 이용을 통해 획득한 기타 혜택 등도 모두 소멸되며, ‘회사’는 이에 대해 별도로 보상하지 않습니다."), r.a.createElement("li", null, "③ ‘회사’는 본 조의 이용제한 범위 내에서 제한의 조건 및 세부내용을 개별 운영정책으로 정할 수 있습니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term6")
                }, "개별 운영정책 관련 상세정보 바로가기")), r.a.createElement("li", null, "④ 본 조에 따라 ‘NAVER WORKS’ 이용을 제한하거나 계약을 해지하는 경우에는 ‘회사’는 이의신청 방법과 함께 제9조에 따라 통지합니다."), r.a.createElement("li", null, "⑤ ‘회원’은 본 조에 따른 이용제한 등에 대해 ‘회사’가 정한 절차에 따라 이의신청을 할 수 있습니다. 이 때 이의가 정당하다고 ‘회사’가 인정하는 경우 ‘회사’는 즉시 ‘NAVER WORKS’의 이용을 재개합니다."), r.a.createElement("li", null, "⑥ ‘회원’이 ‘유료서비스’를 이용 중이고, ‘결제’가 정상적으로 이뤄지지 않을 때 ‘연체 정지’로 처리되는 사유와 관련 조치는 다음과 같습니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. ‘연체 정지’라 함은 ‘회원’이 ‘유료 서비스’를 이용하고 있고 이용한 요금을 납부 기한 내 납부하지 않은 경우 전환되는 상태를 말합니다. ‘연체 정지’가 되는 경우 서비스 이용이 제한될 수 있습니다. 관리자는 ‘서비스 Admin 콘솔’에 접근 가능하며 연체금액에 대한 납부를 통해 ‘연체 정지’ 상태의 해소가 가능합니다."), r.a.createElement("li", null, "2. ‘회원’이 이용중인 ‘유료서비스’에 대한 청구요금을 납부완료일 이내에 납부하지 않는 경우 요금 연체로 판단하고, 자동으로 ‘회사’는 ‘회원’의 ‘NAVER WORKS’를 ‘연체 정지’ 상태로 전환시킵니다. ‘연체 정지’ 상태는 ‘회원’이 2달 이내 결제 처리할 때까지 지속합니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term7")
                }, "’연체 정지’ 관련 상세정보 바로가기")))), r.a.createElement("li", null, "⑦ 체험판 서비스의 경우, 해당 기간 안에 유료 전환을 하지 않을 경우 이후 추가 30일 동안까지만 유예 기간을 주고 이후에는 데이터를 삭제합니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term8")
                }, "’체험판 서비스’ 종료 관련 상세정보 바로가기"))), r.a.createElement("h6", null, "제18조 (청약철회, 계약해지 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회원’은 ‘유료서비스’의 이용에 관한 계약을 체결한 날로부터 7일 이내에 청약의 철회를 할 수 있으며, ‘유료서비스’의 내용이 표시·광고의 내용과 다르거나 계약내용과 다르게 이행된 경우에는 ‘유료서비스’를 공급받은 날로부터 3개월 이내 또는 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내에 청약을 철회할 수 있습니다. 이 경우 ‘회원’은 청약철회를 위해 ‘유료서비스’의 이용으로부터 얻은 이익에 해당하는 금액을 ‘회사’에 지불하여야 합니다."), r.a.createElement("li", null, "② ‘회원’은 언제든지 ‘서비스 Admin 콘솔’ 등을 통하여 ‘NAVER WORKS’ 이용계약 해지 신청을 할 수 있으며, ‘회사’는 관련 법령 등이 정하는 바에 따라 이를 즉시 처리하여야 합니다.", r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term9")
                }, "NAVER WORKS 탈퇴 관련 상세정보 바로가기")), r.a.createElement("li", null, "③ ‘회원’이’ 유료서비스’를 ‘월간 요금제’로 이용하고 있고, 이를 계약 해지하는 경우 ‘회사’는 연체 금액 및 당월 사용금액을 계산하여 청구합니다."), r.a.createElement("li", null, "④ ‘회원’이 ‘유료서비스’를 ‘연간 요금제’로 이용하고 있고, 잔여 사용기간이 있음에도 불구하고 계약 해지하는 경우 ‘회사’는 미납 금액 및 당월 사용금액을 계산하여 청구하고, 추가적으로 해지 신청일까지 할인 적용 받은 금액과 잔여기간의 사용 금액의 10%를 위약금으로 청구합니다. 구체적인 위약금 산정방식은 위약금 관련 도움말에서 확인할 수 있습니다", r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term10")
                }, "(위약금 관련 상세정보 바로가기)."), r.a.createElement("br", null), r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-term11")
                }, "서비스 탈퇴 시 정산 관련 상세정보 바로가기")), r.a.createElement("li", null, "⑤ ‘회원’이 ‘NAVER WORKS’ 이용계약을 해지할 경우, 해지 후 ‘NAVER WORKS’를 계속 이용하고자 할 때, 또는 계정 도용 등 권한없는 타인에 의한 이용계약 해지가 발생했을 때에 회원의 요청에 따라 ‘회원’ 또는 ‘구성원’의 데이터를 복구하기 위해 ‘회원’을 포함한 ‘구성원’의 모든 데이터는 이용계약의 해지 후 7일간 보관되며, 7일이 지난 후 즉시 삭제됩니다. 다만, ‘회사’는 관련 법령 및 개인정보처리방침에 따라 ‘회원’을 포함한 ‘구성원’의 데이터를 관련 법령 및 개인정보처리방침에서 정한 기간 동안 보유할 수 있습니다."), r.a.createElement("li", null, "⑥ ‘회사’는 아래 각호의 경우에 ‘회원’과의 이용계약을 해지할 수 있습니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. ‘회원’이 회생절차 또는 파산을 신청하였거나, 신청한 경우"), r.a.createElement("li", null, "2. ‘회원’ 또는 ‘구성원’이 ‘NAVER WORKS’을 불법적인 용도로 사용하였거나, 불법정보를 유통한 경우"), r.a.createElement("li", null, "3. ‘회원’이 이 약관을 위반하고 ‘회사’의 시정요청을7영업일 이내에 이행하지 않은 경우"), r.a.createElement("li", null, "4. ‘회원’이 이용금액을 납부하지 않아 ‘연체 정지’ 상태로 전환된 이후 2달이 경과한 경우"))), r.a.createElement("li", null, "⑦ ‘회원’의 ‘NAVER WORKS’ 이용계약 해지 시 ‘구성원’의 ‘NAVER WORKS’ 관련 데이터는 제5항에서 정한 바에 따라 모두 삭제됩니다. ‘회원’은 ‘NAVER WORKS’ 이용계약 해지 전 ‘회원’ 및 ‘구성원’의 데이터를 스스로 백업하여야 하며, ‘회원’이 데이터를 백업하지 않아 발생한 문제에 대해 ‘회사’는 책임을 부담하지 않습니다.")), r.a.createElement("h6", null, "제19조 (외부 그룹 이용 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘관리자’는 ‘서비스 admin 콘솔’ 내 외부 메시지 연동 메뉴에서 ‘다른 회사의 NAVER WORKS 연동’을 사용으로 설정하거나, 조직연동시 ‘developer 콘솔’의 ‘외부 그룹 사용 허용’을 ON으로 설정함으로서 외부 그룹을 이용할 수 있습니다."), r.a.createElement("li", null, "② 외부 그룹은 이를 최초 생성한 멤버가 소속된 회사의 용량을 사용하며, 해당 회사가 NAVER WORKS를 탈퇴할 경우 자동으로 삭제됩니다."), r.a.createElement("li", null, "③ 외부 그룹을 함께 사용하는 개인 및 회사의 구성원은 누구나 외부 그룹을 관리할 수 있는 마스터가 될 수 있습니다. 마스터는 외부 그룹을 삭제할 수 있고, 그룹 내 멤버를 추가하거나 탈퇴시킬 수 있으며, 그룹 내 타인이 작성한 데이터를 수정하거나 삭제할 수 있습니다."), r.a.createElement("li", null, "④ 외부 그룹을 함께 사용 중인 회사는 서비스 Admin 콘솔의 감사 기능을 통해 외부 그룹의 전체 활동 내역을 확인할 수 있습니다.")), r.a.createElement("h6", null, "제20조 (책임제한)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 천재지변 또는 이에 준하는 불가항력으로 인하여 ‘NAVER WORKS’를 제공할 수 없는 경우에는 ‘NAVER WORKS’ 제공에 관한 책임이 면제됩니다."), r.a.createElement("li", null, "② ‘회사’는 ‘회원’ 및 ‘구성원’의 귀책사유로 인한 ‘NAVER WORKS’ 이용의 장애에 대하여는 책임을 지지 않습니다."), r.a.createElement("li", null, "③ ‘회사’는 ‘회원’과 ‘구성원’ 간, ‘구성원’ 상호간 또는 ‘구성원’과 제3자 간에 ‘NAVER WORKS’를 매개로 이루어진 거래 등에 관하여는 책임을 지지 않습니다."), r.a.createElement("li", null, "④ ‘회사’는 ‘체험판 서비스’나 무료로 제공되는 ‘NAVER WORKS’ 이용과 관련하여 관련 법령에 특별한 규정이 없는 한 보상 또는 배상 책임을 지지 않습니다."), r.a.createElement("li", null, "⑤ ‘파트너’를 통해 제5조의 ‘유료 서비스’ 이용에 대한 계약을 체결한 경우, ‘회사’는 ‘파트너’와 ‘회원’ 간, ‘파트너’와 ‘구성원’ 간에 발생한 분쟁에 대하여는 책임을 지지 않습니다."), r.a.createElement("li", null, "⑥ ‘NAVER WORKS’와 결합하여 제공되는 상품의 경우 ‘회사’가 제공하는 ‘NAVER WORKS’를 제외한 나머지 상품의 이용상 발생하는 문제에 대하여 ‘회사’는 책임을 부담하지 않습니다.")), r.a.createElement("h6", null, "제21조 (NAVER WORKS 중단 시 보상 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’는 유료로 제공되는 ‘NAVER WORKS’와 관련하여 ‘NAVER WORKS’ 중단 시 보상과 관련하여 아래 각 호와 관련된 사항을 참고하시길 바랍니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. ‘서비스 중단’은 ‘NAVER WORKS’를 이용하는 ‘회원’ 중 ‘도메인 혹은 그룹명’ 별 ‘구성원’ 오류율이 5% 초과한 경우이며, ‘오류율’은 당사 서버 시간에 기준하여 측정됩니다."), r.a.createElement("li", null, "2. ‘회사’는 ‘NAVER WORKS’의 월간 가동 시간 비율(해당월의 총 시간(분)에서 해당월에 발생한 중단시간(분)을 뺀 후 해당 월의 총 시간(분)으로 나눈 값, 이하 같습니다)을 매월 최소 99.9%로 유지합니다."), r.a.createElement("li", null, "3. 월간 가동 시간 비율 계산 시 ‘NAVER WORKS’ 중 ‘beta’가 표시된 기능이나 서비스는 중단 시 보상 또는 배상 청구를 할 수 없습니다."), r.a.createElement("li", null, "4. ‘회사’가 월간 가동 시간 비율을 99.9% 제공하지 못하였을 경우, ‘회원’은 아래에 명시된 기준에 따라 보상서비스를 받을 수 있습니다. ‘회사’는 ‘회원’과 합의하여 확정된 보상서비스에 해당하는 금액을 보상 관련 합의 일의 익월에 ‘회원’에게 제공합니다. 단, 매 1개월 기준 보상서비스 산정일수는 15일을 초과할 수 없습니다.구간: 99.0%초과 ~ 99.9%이하, 보상서비스: 3일구간: 95.0%초과 ~ 99.0%이하, 보상서비스: 7일구간: 95.0%이하, 보상서비스: 15일"), r.a.createElement("li", null, "5. 보상서비스에 해당하는 이용요금은 ‘서비스 홈페이지’ 상에 게시된 상품 가격으로 합니다. 단, 이용 기간 중 할인을 받은 경우에는 할인된 가격으로 보상합니다."), r.a.createElement("li", null, "6. 보상서비스 금액은 ‘회사’가 ‘파트너’ 또는 ‘회원’에게 청구하는 금액에서 공제하는 방식으로 지급하며, 보상서비스 금액은 ‘회원’이 지불한 이용금액을 초과할 수 없습니다."), r.a.createElement("li", null, "7. 이 약관 제19조에 명시된 요인에 의해 발생하거나, ‘회원’이 소유 또는 관리하는 장비의 장애(‘회사’의 주요 통제범위에 속하지 않는 문제)로 인해 발생 하는 ‘서비스 중단’에 대해서는 본 조의 보상이 적용되지 않습니다."), r.a.createElement("li", null, "8. 본 조에 따른 보상의 지급은 ‘회원’이 ‘서비스 중단’이 발생한 시점에서 30일 이내에 청구사유, 청구금액 및 산출근거를 기재하여 ‘서비스 홈페이지’ 상에 공지된 고객 문의 및 ‘파트너’를 통해 청구하여야 하며, 이를 이행하지 않은 경우 ‘회원’은 위와 같은 보상을 받을 권리를 상실하게 됩니다."), r.a.createElement("li", null, "9. 본 조에 따른 보상서비스의 지급은 ‘회사’의 ‘유료 서비스’를 이용하는 ‘회원’에 한하여 적용됩니다."))), r.a.createElement("li", null, "② ‘회사’는 유료 서비스 중단 발생 이후 보상 청구 기준 및 청구 방법을 ‘회사’의 공식 사이트에 게재합니다.")), r.a.createElement("h5", null, "제3장 기타"), r.a.createElement("h6", null, "제22조 (스팸메일 및 스팸메시지의 전송제한 등)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① 스팸이란 수신자의 의사와 상관없이 일방적으로 전송되는 불필요한 광고성 메일 또는 메시지를 말합니다."), r.a.createElement("li", null, "② NAVER WORKS는 개인 간의 커뮤니케이션을 위한 메일 또는 메시지, 수신 동의 후 받은 메일 또는 메시지, 기업의 기업활동을 위한 합법적인 커뮤니케이션 메일 또는 메시지 이외의 아래와 같은 경우의 메일 또는 메시지를 스팸으로 판단합니다. 스팸으로 판단되는 경우 해당 메일 또는 메시지를 차단하고, 스팸 발송자에 대해서는 메일 또는 메시지 서비스 이용을 제한할 수 있습니다.", r.a.createElement("ol", null, r.a.createElement("li", null, "1. 정보통신망 이용촉진 및 정보보호에 관한 법률 등 관계법령 및 한국인터넷진흥원의 스팸메일 방지 가이드라인을 준수하지 않은 경우"), r.a.createElement("li", null, "2. 수신자의 동의 없이 대량으로 발송한 경우"), r.a.createElement("li", null, "3. 관리자 사칭 또는 허위사실 유포한 경우"), r.a.createElement("li", null, "4. 불특정 다수를 대상으로 발송되는 ‘대출’ 광고 또는 선전을 포함하는 경우"), r.a.createElement("li", null, "5. 음란성 글, 음란/불법 CD 및 프로그램을 판매하는 경우"), r.a.createElement("li", null, "6. 공포심 또는 불안감을 유발하는 연속성 메일 또는 메시지, 사기성 메일 또는 메시지"), r.a.createElement("li", null, "7. 스팸 신고가 일정 수치 이상이며, 내용이 객관적으로도 스팸인 경우"))), r.a.createElement("li", null, "③ ‘회사’는 스팸차단시스템을 통해 스팸의 송수신에 대응하며, ‘서비스’에서 제공하는 스팸신고를 통해 수집된 메일 등의 정보를 향후 스팸 송수신 차단서비스의 개선 등을 위해 활용할 수 있습니다."), r.a.createElement("li", null, "④ ‘회사’는 ‘회원’의 스팸 전송이 확인된 경우, 방송통신위원회 또는 한국인터넷진흥원이 불법스팸 전송사실을 확인하여 요청한 경우, ‘회원’이 대량으로 스팸을 전송하여 시스템 장애를 야기했거나 야기할 우려가 있는 경우에는 제17조에 따라 이용제한 등의 조치를 취할 수 있습니다."), r.a.createElement("li", null, "⑤ ‘회사’가 스팸의 전송 등으로 ‘회원’의 ‘서비스’ 이용에 제한 등 조치를 취하는 경우 ‘회사’는 제9조에서 정한 방법으로 ‘회원’에게 통지하여야 합니다.")), r.a.createElement("h6", null, "제23조 (손해배상)"), r.a.createElement("p", null, r.a.createElement("span", null, "‘회사’ 또는 ‘회원’의 귀책사유로 인하여 상대방 또는 제3자에게 손해가 발생할 경우 귀책당사자는 해당 손해를 배상하여야 합니다. ‘구성원’의 귀책사유는 ‘회원’의 귀책사유로 봅니다.")), r.a.createElement("h6", null, "제24조 (사용자 동의)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회원’은 본 이용 약관, 개인 정보 보호 정책 적용에 대해 ‘구성원’의 동의를 얻고 있다는 것을 보장합니다."), r.a.createElement("li", null, "② ‘관리자’는 ‘서비스 Admin 콘솔’에서 ‘관리자’에게 허가된 권한의 범위 안에서 구성원의 데이터에 접근할 수 있습니다. 단, ‘회원’은 ‘구성원’이 ‘NAVER WORKS’ 이용을 시작하기 전에 ‘구성원’으로부터 ‘관리자’가 위의 ‘구성원’의 데이터에 접근할 수 있고 데이터를 모니터링, 이용 또는 공개 할 수 있다는 점에 대하여 동의를 받아야 합니다.", " "), r.a.createElement("li", null, "③ 제 2 항에 반하여 ‘구성원’의 일부 또는 전부가 동의를 하지 않는 경우에도 이로 인한 ‘회원’과 ‘구성원’간 분쟁 발생 시 ‘회사’는 책임을 지지 않습니다.")), r.a.createElement("h6", null, "제25조 (권리의 귀속)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘NAVER WORKS’에 대한 저작권 등 지적재산권은 ‘회사’에 귀속됩니다."), r.a.createElement("li", null, "② ‘회사’는 ‘회원’에게 이 약관을 포함하여 ‘회사’가 사전에 정하여 공지 또는 통지한 이용조건에 따라 ‘NAVER WORKS’를 이용할 수 있는 이용권만을 부여하며, ‘회원’은 이를 양도 또는 판매하거나, 담보로 제공하는 등 처분행위를 하여서는 안 됩니다.")), r.a.createElement("h6", null, "제26조 (준거법 및 재판관할)"), r.a.createElement("ol", null, r.a.createElement("li", null, "① ‘회사’와 ‘회원’ 간 제기된 소송은 대한민국법을 준거법으로 합니다."), r.a.createElement("li", null, "② ‘회사’와 ‘회원’간 발생한 분쟁의 경우 관할법원은 민사소송법이 정한 바에 따릅니다. 다만, 해외에 주소나 거소가 있는 ‘회원’의 경우 ‘회사’와 ‘회원’ 간 발생한 분쟁에 관한 소송은 본문에도 불구하고 서울중앙지방법원을 관할 법원으로 합니다")), r.a.createElement("h5", null, "부칙"), r.a.createElement("p", null, "본 약관은 2021년 2월 1일부터 적용됩니다."), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20201119")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2020년 11월 19일 - 2021년 1월 31일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20201015")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2020년 10월 15일 – 2020년 11월 18일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20200707")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2020년 7월 7일 – 2020년 10월 14일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20190711")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2019년 7월 11일 – 2020년 7월 6일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20190226")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2019년 2월 26일 – 2019년 7월 10일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20180419")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2018년 4월 19일 – 2019년 2월 25일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20170719")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2017년 7월 19일 – 2018년 4월 18일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20161027")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2016년 10월 27일 – 2017년 7월 18일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20160728")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2016년 7월 28일 – 2016년 10월 26일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20150714")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2015년 7월 14일 – 2016년 7월 27일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20150401")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2015년 4월 01일 – 2015년 7월 13일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20140613")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2014년 6월 23일 – 2015년 3월 31일 적용)")), r.a.createElement("p", null, r.a.createElement(A.a, {
                    href: "".concat(rt, "/adm-blupgrade-paid-20140515")
                }, "이전 이용약관 보기"), r.a.createElement("span", {
                    className: "desc"
                }, "(2014년 5월 15일 – 2014년 6월 22일 적용)")))), r.a.createElement("p", {
                    className: "agree_box"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_agree2",
                    checked: a,
                    onChange: t
                }), r.a.createElement("label", {
                    htmlFor: "chk_agree2"
                }, n("pay.upgrade.trialtopaid.companyinfo.service_agreement"))))
            }
            lt.propTypes = {
                checked: ee.a.bool.isRequired,
                onChange: ee.a.func.isRequired
            };
            var ct = t(2197);

            function it(e) {
                return (it = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ot(e, a, t, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void t(e)
                }
                i.done ? a(o) : Promise.resolve(o).then(n, r)
            }

            function pt(e) {
                return function() {
                    var a = this,
                        t = arguments;
                    return new Promise((function(n, r) {
                        var l = e.apply(a, t);

                        function c(e) {
                            ot(l, n, r, c, i, "next", e)
                        }

                        function i(e) {
                            ot(l, n, r, c, i, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function ut(e, a) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    a && (n = n.filter((function(a) {
                        return Object.getOwnPropertyDescriptor(e, a).enumerable
                    }))), t.push.apply(t, n)
                }
                return t
            }

            function mt(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? ut(Object(t), !0).forEach((function(a) {
                        st(e, a, t[a])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ut(Object(t)).forEach((function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a))
                    }))
                }
                return e
            }

            function st(e, a, t) {
                return (a = function(e) {
                    var a = function(e, a) {
                        if ("object" != it(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var n = t.call(e, a || "default");
                            if ("object" != it(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == it(a) ? a : a + ""
                }(a)) in e ? Object.defineProperty(e, a, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[a] = t, e
            }

            function dt(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return yt(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? yt(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function yt(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            var Et = i.a.ADMIN_URL,
                gt = i.a.PAY_URL,
                ft = i.a.GUIDE_DOCS_URL,
                bt = r.a.memo(vt),
                _t = ["naver.com", "daum.net", "gmail.com"];

            function vt(e) {
                var a = e.currentProduct,
                    t = e.targetProduct,
                    i = Object(l.a)().t,
                    s = new m.c(a),
                    d = new m.c(t),
                    y = Object(aa.c)(),
                    E = Object(A.b)(),
                    g = Object(p.g)().goToBack,
                    b = dt(Object(n.useState)(null), 2),
                    _ = b[0],
                    v = b[1],
                    h = dt(Object(n.useState)((function() {
                        return !s.isTrial && (d.isBasic || d.isPremium)
                    })), 2),
                    k = h[0],
                    N = h[1];
                Object(n.useLayoutEffect)((function() {
                    y.get("/pay/p/pay/v1/company").then((function(e) {
                        var a = e.data;
                        q((function(e) {
                            var t = a.businessDetail,
                                n = t.businessType || ct.a.ETC;
                            return mt(mt(mt({}, e), a), {}, {
                                businessDetail: mt(mt({}, t), {}, {
                                    businessType: n
                                })
                            })
                        })), U((function() {
                            var e, t, n = (null === (e = a.managerEmail) || void 0 === e ? void 0 : e.split("@")[1]) || "",
                                r = (null === (t = a.businessDetail.accountManagerEmail) || void 0 === t ? void 0 : t.split("@")[1]) || "";
                            return {
                                managerEmail: !_t.includes(n),
                                accountManagerEmail: !_t.includes(r)
                            }
                        }))
                    })), y.get("/pay/p/pay/v1/subscription").then((function(e) {
                        var a = e.data;
                        q((function(e) {
                            return mt(mt(mt({}, e), a), {}, {
                                plan: ae.j.ANNUAL
                            })
                        }))
                    })), y.get("/pay/p/pay/v1/products/".concat(d.code)).then((function(e) {
                        var a = e.data;
                        q((function(e) {
                            return mt(mt({}, e), {}, {
                                priceInfo: a.priceInfo
                            })
                        }))
                    }))
                }), [d.code]);
                var O = Object(o.e)().data,
                    w = O.domain,
                    K = O.region,
                    S = dt(Object(x.d)({
                        companyName: "",
                        companyPhone: "",
                        managerEmail: "",
                        businessDetail: {
                            businessType: ct.a.ETC,
                            customerTaxReference: "",
                            president: "",
                            postCode: "",
                            address: "",
                            businessClass: "",
                            businessCategory: "",
                            certifyFile: null,
                            accountManagerName: "",
                            accountManagerPhone: "",
                            accountManagerEmail: ""
                        },
                        agreeServiceTerms: !1,
                        agreePrivacyTerms: !1,
                        priceInfo: {
                            yearlyPrice: 0,
                            monthlyPrice: 0
                        },
                        license: "",
                        member: 0
                    }), 2),
                    R = S[0],
                    q = S[1],
                    P = dt(Object(x.d)({
                        companyName: !0,
                        companyPhone: !0,
                        managerEmail: !0,
                        businessDetail: {
                            president: !0,
                            postCode: !0,
                            address: !0,
                            businessClass: !0,
                            businessCategory: !0,
                            customerTaxReference: !0,
                            certifyFile: !0,
                            accountManagerName: !0,
                            accountManagerPhone: !0,
                            accountManagerEmail: !0
                        },
                        license: !0
                    }), 2),
                    I = P[0],
                    T = P[1],
                    L = dt(Object(x.d)({
                        managerEmail: !1,
                        accountManagerEmail: !1
                    }), 2),
                    D = L[0],
                    U = L[1],
                    V = dt(Object(x.d)({
                        agree1: !1,
                        agree2: !1
                    }), 2),
                    M = V[0],
                    W = V[1],
                    F = Object(n.useMemo)((function() {
                        var e;
                        return (null === (e = R.managerEmail) || void 0 === e ? void 0 : e.split("@")[0]) || ""
                    }), [R.managerEmail]),
                    B = Object(n.useMemo)((function() {
                        var e;
                        return (null === (e = R.managerEmail) || void 0 === e ? void 0 : e.split("@")[1]) || ""
                    }), [R.managerEmail]),
                    G = Object(n.useMemo)((function() {
                        var e = "en_US" === X.a ? "LL.dd.yyyy" : "ja_JP" === X.a ? "yyyy/LL/dd" : "yyyy.LL.dd",
                            a = La.DateTime.local(),
                            t = R.plan === ae.j.MONTHLY ? a.endOf("month") : a.plus({
                                year: 1
                            }).minus({
                                day: 1
                            });
                        return "".concat(a.toFormat(e), " ~ ").concat(t.toFormat(e))
                    }), [R.plan, X.a]),
                    H = function(e) {
                        var a = e.currentTarget.value;
                        a = Object(Ba.b)(a, 240), q({
                            companyName: a
                        }), T({
                            companyName: Object(et.f)(a)
                        })
                    },
                    Y = function(e) {
                        var a = e.currentTarget,
                            t = Object(Ba.b)(a.value, 400);
                        q({
                            businessDetail: {
                                address: t
                            }
                        }), T({
                            businessDetail: {
                                address: Object(et.h)(t)
                            }
                        })
                    },
                    $ = function(e) {
                        var a = e.currentTarget.value;
                        q({
                            companyPhone: a
                        }), T({
                            companyPhone: Object(et.i)(a)
                        })
                    },
                    J = function(e) {
                        q({
                            managerEmail: e
                        }), T({
                            managerEmail: Object(et.g)(e)
                        })
                    },
                    Q = function(e) {
                        var a = e.currentTarget.value;
                        J("".concat(a, "@").concat(B))
                    },
                    Z = function(e) {
                        var a = e.currentTarget.value;
                        J("".concat(F, "@").concat(a))
                    },
                    ee = function(e) {
                        var a = e.currentTarget,
                            t = a.value === ue;
                        U({
                            managerEmail: t
                        }), J("".concat(F, "@").concat(t ? "" : a.value))
                    },
                    te = function(e) {
                        var a = e.currentTarget.value;
                        q({
                            businessDetail: {
                                businessType: a
                            }
                        })
                    },
                    ne = function(e) {
                        var a = e.currentTarget,
                            t = Object(Ba.b)(a.value, 120);
                        q({
                            businessDetail: {
                                president: t
                            }
                        }), T({
                            businessDetail: {
                                president: Object(et.h)(t)
                            }
                        })
                    },
                    re = function(e) {
                        var a = e.currentTarget.checked;
                        q({
                            agreeServiceTerms: a
                        })
                    },
                    le = function(e) {
                        var a = e.currentTarget.checked;
                        q({
                            agreePrivacyTerms: a
                        })
                    },
                    ce = function(e) {
                        return function() {
                            q({
                                plan: e
                            })
                        }
                    },
                    ie = function() {
                        if (Object.values(M).some((function(e) {
                                return !e
                            }))) Object(f.c)({
                            type: "alert",
                            title: i("pay.upgrade.trialtopaid.purchaseconfirm.alert.agreement"),
                            onConfirm: f.c.close
                        });
                        else {
                            var e = Object(Fa.e)({
                                baseItemId: t,
                                pmntPlan: R.plan,
                                licenseCount: R.plan === ae.j.ANNUAL_LICENSE ? R.license : void 0,
                                domain: _
                            });
                            u.isMobile ? oe(e) : pe(e)
                        }
                    },
                    oe = function(e) {
                        if (ae.a) {
                            var a = "".concat(Et, "/assets/self-close.html");
                            e += encodeURI("&cancelUrl=".concat(a)), e += encodeURI("&returnUrl=".concat(a))
                        } else {
                            var t = s.isTrial;
                            e += encodeURI("&cancelUrl=".concat(Et)), e += encodeURI("&returnUrl=".concat(Et, "/public/upgrade-completed").concat(t ? "?trial=true" : ""))
                        }
                        window.location.href = "".concat(gt, "/payment/regular/register").concat(e)
                    },
                    pe = function(e) {
                        function a(e) {
                            if ("WORKS_PAY_PAYMENT" === e.data.from) {
                                var a = function() {
                                    window.location.href = window.location.pathname, f.c.close()
                                };
                                if (d.isBasic || d.isPremium) Object(f.c)({
                                    title: i("pay.upgrade.freetopaid.alert.complete_lt"),
                                    description: [i("pay.upgrade.freetopaid.alert.complete_bsprm_desc1"), i("pay.upgrade.freetopaid.alert.complete_bsprm_desc2"), i("pay.upgrade.freetopaid.alert.complete_bsprm_desc3")],
                                    onConfirm: a
                                });
                                else {
                                    var t = s.isTrial;
                                    Object(f.c)({
                                        className: "ly_upgraded",
                                        title: t ? r.a.createElement(c.a, {
                                            i18nKey: "pay.upgrade.trialtopaid.alert.complete",
                                            components: [r.a.createElement("br", {
                                                key: "0"
                                            })]
                                        }) : i("pay.upgrade.freetopaid.alert.complete_lt"),
                                        children: t ? r.a.createElement("span", {
                                            className: "img_paid"
                                        }) : r.a.createElement("span", {
                                            className: "img_upgrade"
                                        }),
                                        onConfirm: a
                                    })
                                }
                            }
                        }
                        E.open("".concat(gt, "/payment/regular/register").concat(e), "_system", "width=480,height=653").onClose((function() {
                            window.removeEventListener("message", a)
                        })), window.addEventListener("message", a)
                    },
                    ue = i("mmbr.mmbrinfo.personalemail.opn.input"),
                    me = R.businessDetail,
                    se = me.businessType;
                return r.a.createElement(p.d, {
                    className: "upgrade",
                    guide: "/adm-blupgrade-paid-qm",
                    title: ht({
                        currProduct: s,
                        targProduct: d
                    }),
                    goToBack: function() {
                        return history.back()
                    },
                    disableBackButton: ae.a
                }, k && r.a.createElement(Za, {
                    currentProduct: s,
                    targetProduct: d,
                    onCancel: function() {
                        g()
                    },
                    onFinish: function(e) {
                        v(e), N(!1)
                    }
                }), r.a.createElement(Ma, null, r.a.createElement(Ma.Step, {
                    title: i("pay.upgrade.freetopaid.companyinfo.step1header")
                }, (function(e) {
                    var a, t = e.activateNextStep;
                    return r.a.createElement("div", {
                        className: "box prd_form"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, r.a.createElement("h4", {
                        className: "tb_tit"
                    }, i("pay.upgrade.trialtopaid.companyinfo.domaininfo")), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.companyinfo.groupname")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", null, _ || w))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.freetopaid.companyinfo.telno")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: j()("lw_input half", {
                            invalid: !I.companyPhone
                        }),
                        value: R.companyPhone || "",
                        onChange: $,
                        onBlur: $
                    }), r.a.createElement("span", {
                        className: "msg"
                    }, i("pay.upgrade.freetopaid.companyinfo.commonalert_telno")))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.freetopaid.companyinfo.manageremail")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: j()("fm_email", {
                            custom_type: D.managerEmail
                        })
                    }, r.a.createElement("input", {
                        type: "text",
                        className: j()("lw_input email_id", {
                            invalid: !I.managerEmail
                        }),
                        value: F || "",
                        onChange: Q,
                        onBlur: Q
                    }), r.a.createElement("span", null, "@"), D.managerEmail && r.a.createElement("input", {
                        type: "text",
                        className: j()("lw_input email_pw", {
                            invalid: !I.managerEmail
                        }),
                        value: B || "",
                        onChange: Z,
                        onBlur: Z
                    }), r.a.createElement("div", {
                        className: "lw_selectbox"
                    }, r.a.createElement("label", {
                        htmlFor: "select_member_email",
                        className: "lw_selectbox_label"
                    }, D.managerEmail ? ue : B), r.a.createElement("select", {
                        id: "select_member_email",
                        className: "lw_selectbox_source",
                        value: (D.managerEmail ? ue : B) || "",
                        onChange: ee
                    }, _t.map((function(e, a) {
                        return r.a.createElement("option", {
                            key: a
                        }, e)
                    })), r.a.createElement("option", null, ue)))), r.a.createElement("p", {
                        className: "note"
                    }, i("pay.upgrade.freetopaid.companyinfo.manageremail_notify1")), r.a.createElement("p", {
                        className: "note"
                    }, i("pay.upgrade.freetopaid.companyinfo.manageremail_notify2"))))), r.a.createElement("div", {
                        className: "lw_table tb_rows_drop tb_sub"
                    }, r.a.createElement("h4", {
                        className: "tb_tit"
                    }, i("pay.upgrade.trialtopaid.companyinfo.taxinvoice")), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.companyinfo.type")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "lw_selectbox disabled"
                    }, r.a.createElement("label", {
                        htmlFor: "select_member_type",
                        className: "lw_selectbox_label"
                    }, Object(et.c)(se)), r.a.createElement("select", {
                        id: "selectbox_id01",
                        className: "lw_selectbox_source",
                        value: se || "",
                        onChange: te,
                        disabled: !0
                    }, [ct.a.ETC].map((function(e) {
                        return r.a.createElement("option", {
                            key: e,
                            value: e
                        }, Object(et.c)(e))
                    })))), r.a.createElement("p", {
                        className: "txt"
                    }, i("pay.upgrade.trialtopaid.companyinfo.type_notify")))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.companyinfo.orgname"
                    })), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: j()("lw_input half", {
                            invalid: !I.companyName
                        }),
                        value: R.companyName || "",
                        onChange: H,
                        onBlur: H
                    }), "" !== R.companyName.trim() && r.a.createElement("span", {
                        className: "msg"
                    }, i("pay.upgrade.freetopaid.companyinfo.commonalert_companyname")))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.companyinfo.ceo")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: j()("lw_input half", {
                            invalid: !I.businessDetail.president
                        }),
                        value: me.president || "",
                        onChange: ne,
                        onBlur: ne
                    }))), r.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.companyinfo.repaddress")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: j()("lw_input", {
                            invalid: !I.businessDetail.address
                        }),
                        value: me.address || "",
                        onChange: Y,
                        onBlur: Y
                    })))), s.isFree && r.a.createElement(lt, {
                        checked: R.agreeServiceTerms,
                        onChange: re
                    }), r.a.createElement("div", {
                        className: "lw_table tb_rows_drop tb_sub"
                    }, r.a.createElement("h4", {
                        className: "tb_tit"
                    }, i("pay.upgrade.trialtopaid.companyinfo.personalinfo_subtit")), r.a.createElement("div", {
                        className: "txt_box"
                    }, r.a.createElement("textarea", {
                        readOnly: !0,
                        defaultValue: ct.b
                    })), r.a.createElement("p", {
                        className: "agree_box"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "chk_agree",
                        checked: R.agreePrivacyTerms,
                        onChange: le
                    }), r.a.createElement("label", {
                        htmlFor: "chk_agree"
                    }, i("pay.upgrade.trialtopaid.companyinfo.personalinfo_agreement")))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, i("pay.upgrade.trialtopaid.companyinfo.desc4"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: (a = t, pt(regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (t = Object(et.a)(R), T(t), Object(et.e)(R, K)) {
                                            e.next = 5;
                                            break
                                        }
                                        return e.next = 5, Object(f.c)((function(e, a) {
                                            return {
                                                type: "alert",
                                                title: i("pay.upgrade.freetopaid.companyinfo.commonalert_info"),
                                                onConfirm: a
                                            }
                                        }));
                                    case 5:
                                        if (t.companyPhone) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 8, Object(f.c)((function(e, a) {
                                            return {
                                                type: "alert",
                                                title: i("pay.upgrade.freetopaid.companyinfo.commonalert_telno"),
                                                onConfirm: a
                                            }
                                        }));
                                    case 8:
                                        if (t.managerEmail) {
                                            e.next = 11;
                                            break
                                        }
                                        return e.next = 11, Object(f.c)((function(e, a) {
                                            return {
                                                type: "alert",
                                                title: i("pay.upgrade.freetopaid.companyinfo.commonalert_mailaddress"),
                                                onConfirm: a
                                            }
                                        }));
                                    case 11:
                                        if (R.agreePrivacyTerms && (!s.isFree || R.agreeServiceTerms)) {
                                            e.next = 14;
                                            break
                                        }
                                        return e.next = 14, Object(f.c)((function(e, a) {
                                            return {
                                                type: "alert",
                                                title: i("pay.upgrade.freetopaid.companyinfo.commonalert_agreement"),
                                                onConfirm: a
                                            }
                                        }));
                                    case 14:
                                        return e.next = 16, Object(f.c)((function(e, a) {
                                            return {
                                                type: "confirm",
                                                title: i("pay.upgrade.freetopaid.companyinfo.savealert.desc"),
                                                onConfirm: e,
                                                onCancel: a
                                            }
                                        }));
                                    case 16:
                                        return z.a.show(), e.next = 19, y({
                                            method: "post",
                                            url: "/pay/p/pay/v1/company",
                                            headers: {
                                                "Content-type": "multipart/form-data;charset=UTF-8",
                                                boundary: "$boundary"
                                            },
                                            data: Object(et.b)(R)
                                        }).finally((function() {
                                            z.a.hide()
                                        }));
                                    case 19:
                                        a();
                                    case 20:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        }))))
                    }, i("common.next"))))
                })), r.a.createElement(Ma.Step, {
                    title: i("pay.upgrade.freetopaid.chooseplan.step2header")
                }, (function(e) {
                    var a, t = e.activateNextStep;
                    return r.a.createElement("div", {
                        className: "box prd_check"
                    }, r.a.createElement("div", {
                        className: "option_box"
                    }, r.a.createElement("div", {
                        className: "option"
                    }, r.a.createElement("p", {
                        className: "headline"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "product_year",
                        name: "product",
                        checked: R.plan !== ae.j.MONTHLY,
                        onChange: ce(ae.j.ANNUAL)
                    }), r.a.createElement("label", {
                        htmlFor: "product_year"
                    }, r.a.createElement("strong", {
                        className: "point"
                    }, i("pay.upgrade.freetopaid.chooseplan.annualoption")), r.a.createElement("a", {
                        className: "ico_help",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            return E.open(Object(et.d)())
                        }))
                    }), r.a.createElement("strong", null, r.a.createElement(c.a, {
                        i18nKey: "pay.main.plan.cost.kr",
                        values: {
                            0: R.priceInfo.yearlyPrice
                        }
                    })), r.a.createElement("span", null, i("pay.upgrade.freetopaid.chooseplan.annualoptiondetail")))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, i("pay.upgrade.trialtopaid.chooseplan.annualoption_desc1")), r.a.createElement("li", null, i("pay.upgrade.trialtopaid.chooseplan.annualoption_desc2")), r.a.createElement("li", null, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.chooseplan.annualoption_desc3",
                        components: [r.a.createElement("strong", {
                            key: "0"
                        })]
                    }), r.a.createElement("a", {
                        className: "ico_help",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            E.open("".concat(ft, "/adm-blupgrade-plan-qm"))
                        }))
                    })))), r.a.createElement("div", {
                        className: "option"
                    }, r.a.createElement("p", {
                        className: "headline"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "product_month",
                        name: "product",
                        checked: R.plan === ae.j.MONTHLY,
                        onChange: ce(ae.j.MONTHLY)
                    }), r.a.createElement("label", {
                        htmlFor: "product_month"
                    }, r.a.createElement("strong", {
                        className: "point"
                    }, i("pay.upgrade.freetopaid.chooseplan.monthlyoption")), r.a.createElement("a", {
                        className: "ico_help",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            return E.open(Object(et.d)())
                        }))
                    }), r.a.createElement("strong", null, r.a.createElement(c.a, {
                        i18nKey: "pay.main.plan.cost.kr",
                        values: {
                            0: R.priceInfo.monthlyPrice
                        }
                    })))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, i("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc1")), r.a.createElement("li", null, i("pay.upgrade.trialtopaid.chooseplan.monthlyoption_desc2"))))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: (a = t, pt(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        a();
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        }))))
                    }, i("common.next"))))
                })), r.a.createElement(Ma.Step, {
                    title: i("pay.upgrade.trialtopaid.purchaseconfirm.step3header")
                }, (function(e) {
                    var a = e.openPrevStep;
                    return r.a.createElement("div", {
                        className: "box prd_result"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_rows"
                    }, r.a.createElement("div", {
                        className: "lw_tr prod_type"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.purchaseconfirm.plan")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", {
                        className: "product"
                    }, "".concat(d)))), r.a.createElement("div", {
                        className: "lw_tr prod_type"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.purchaseconfirm.contract")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", {
                        className: "product"
                    }, R.plan === ae.j.MONTHLY ? i("pay.upgrade.freetopaid.chooseplan.monthlyoption") : i("pay.upgrade.freetopaid.chooseplan.annualoption")), R.plan !== ae.j.MONTHLY && r.a.createElement("span", null, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.plan_desc",
                        components: [r.a.createElement("a", {
                            key: "0",
                            href: "#",
                            onClick: Object(C.a)((function() {
                                E.open("".concat(ft, "/adm-blupgrade-penalty"))
                            }))
                        })]
                    })))), r.a.createElement("div", {
                        className: "lw_tr date_type"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.freetopaid.purchaseconfirm.contractperiod")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", {
                        className: "product"
                    }, G), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.contractperiod_monthly_desc2",
                        components: [r.a.createElement("strong", {
                            key: "0"
                        })]
                    })), r.a.createElement("li", null, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.desc1",
                        components: [r.a.createElement("strong", {
                            key: "0"
                        })]
                    }))))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.purchaseconfirm.memberprice"
                    })), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", {
                        className: "product"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.purchaseconfirm.estimatedbill_unit",
                        values: {
                            n: R.plan === ae.j.MONTHLY ? R.priceInfo.monthlyPrice : R.priceInfo.yearlyPrice
                        }
                    })))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.purchaseconfirm.summember")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", {
                        className: "product"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.license_membercount",
                        values: {
                            0: R.member
                        }
                    })))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.trialtopaid.purchaseconfirm.estimatedbill")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", null, i("pay.upgrade.trialtopaid.purchaseconfirm.estimatedbill_desc")))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("pay.upgrade.freetopaid.purchaseconfirm.billingdate")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", {
                        className: "product"
                    }, i("pay.upgrade.freetopaid.purchaseconfirm.billingdate_firstday")))), r.a.createElement("div", {
                        className: "agree_box multi"
                    }, r.a.createElement("p", null, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "chk_pay_agree1",
                        checked: M.agree1,
                        onChange: function(e) {
                            var a = e.currentTarget;
                            return W({
                                agree1: a.checked
                            })
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "chk_pay_agree1"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.purchaseconfirm.agreement1"
                    }))), r.a.createElement("p", null, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "chk_pay_agree2",
                        checked: M.agree2,
                        onChange: function(e) {
                            var a = e.currentTarget;
                            return W({
                                agree2: a.checked
                            })
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "chk_pay_agree2"
                    }, r.a.createElement(c.a, {
                        i18nKey: "pay.upgrade.trialtopaid.purchaseconfirm.agreement2"
                    }))))), r.a.createElement("div", {
                        className: "btn_box line"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: a
                    }, i("pay.btn.modify")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: ie
                    }, s.isTrial ? i("pay.usagestatus.purchaseinfo.contstat.convertpaid") : i("pay.btn.upgrade"))))
                }))), r.a.createElement(tt, null))
            }

            function ht(e) {
                var a = e.currProduct,
                    t = e.targProduct,
                    r = Object(l.a)().t;
                return Object(n.useMemo)((function() {
                    return a.isTrial ? r("pay.upgrade.pgtit_trialtopaid") : t.isPremium ? r("pay.upgrade.pgtit_premium") : t.isBasic ? r("pay.upgrade.pgtit_basic") : r("pay.upgrade.pgtit_lite")
                }), [a, t])
            }

            function kt(e, a, t, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void t(e)
                }
                i.done ? a(o) : Promise.resolve(o).then(n, r)
            }

            function Nt(e) {
                return function() {
                    var a = this,
                        t = arguments;
                    return new Promise((function(n, r) {
                        var l = e.apply(a, t);

                        function c(e) {
                            kt(l, n, r, c, i, "next", e)
                        }

                        function i(e) {
                            kt(l, n, r, c, i, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function jt(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Ot(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Ot(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ot(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            vt.propTypes = {
                currentProduct: ee.a.string.isRequired,
                targetProduct: ee.a.string.isRequired
            };
            var wt = i.a.GUIDE_DOCS_URL,
                Kt = r.a.memo(St);

            function St(e) {
                var a = e.currentProduct,
                    t = e.targetProduct,
                    i = Object(l.a)().t,
                    s = new m.c(a),
                    d = new m.c(t),
                    y = Object(aa.c)(),
                    E = Object(A.b)(),
                    g = Object(o.e)(),
                    b = g.data,
                    _ = b.region,
                    v = b.isDomainUse,
                    h = g.ui.view,
                    k = jt(Object(n.useState)(!1), 2),
                    N = k[0],
                    O = k[1],
                    w = jt(Object(aa.d)([], {
                        method: "get",
                        url: "/pay/p/pay/v1/subscription"
                    }), 1),
                    K = jt(w[0], 1)[0],
                    S = jt(Object(aa.d)([], {
                        method: "get",
                        url: "/pay/p/pay/v1/subscription/trial-days"
                    }), 1),
                    R = jt(S[0], 1)[0],
                    x = jt(Object(aa.d)([a], {
                        method: "get",
                        url: "/pay/p/pay/v1/products/".concat(a.split("_")[0])
                    }), 1),
                    q = jt(x[0], 1)[0],
                    P = jt(Object(aa.d)([t], {
                        method: "get",
                        url: "/pay/p/pay/v1/products/".concat(t.split("_")[0])
                    }), 1),
                    I = jt(P[0], 1)[0],
                    T = Object(n.useMemo)((function() {
                        if (!K) return {};
                        var e = "en_US" === X.a ? "LL.dd.yyyy" : "ja_JP" === X.a ? "yyyy/LL/dd" : "yyyy.LL.dd",
                            a = La.DateTime.fromMillis(K.planStartYmd),
                            t = La.DateTime.local(),
                            n = new m.c(K.productId).isTrial ? t.plus({
                                day: R
                            }) : La.DateTime.fromMillis(K.planEndYmd),
                            r = t.minus({
                                day: 1
                            }) > a ? t.minus({
                                day: 1
                            }) : a;
                        return {
                            planStart: a.toFormat(e),
                            planEnd: n.toFormat(e),
                            now: t.toFormat(e),
                            prev: r.toFormat(e)
                        }
                    }), [K, R, X.a]),
                    L = Object(n.useMemo)((function() {
                        return s.isTrial ? i("kr" === _ ? "pay.usagestatus.dashboard.attr.trial_kr" : "pay.usagestatus.dashboard.attr.trial_jp") : ""
                    }), [s.code, _]),
                    D = "".concat(s, " ").concat(L),
                    U = "".concat(d, " ").concat(L),
                    V = Object(n.useMemo)((function() {
                        return h !== o.d.SMALL && !u.isMobile
                    }), [h, u.isMobile]),
                    M = function() {
                        var e = Nt(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (v) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", void O(!0));
                                    case 2:
                                        F();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    W = function() {
                        var e = Nt(regeneratorRuntime.mark((function e(a) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        F(a);
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(a) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    F = function() {
                        var e = Nt(regeneratorRuntime.mark((function e(a) {
                            var n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(f.c)((function(e, a) {
                                            return {
                                                title: i("pay.upgrade.domainownership.alert_confirm"),
                                                confirmLabel: i("pay.upgrade.btn.upgrade"),
                                                onCancel: a,
                                                onConfirm: function() {
                                                    O(!1), e()
                                                }
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, y({
                                            method: "post",
                                            url: "/pay/p/pay/v1/subscription/upgrade",
                                            data: {
                                                productId: t,
                                                domain: a
                                            }
                                        });
                                    case 4:
                                        n = s.isLite ? i("pay.upgrade.domainownership.alert_complete_tit") : i("pay.upgrade.freetopaid.alert.complete_bsprm_tit"), r = s.isLite ? [i("pay.upgrade.domainownership.alert_complete_desc1"), i("pay.upgrade.domainownership.alert_complete_desc2"), i("pay.upgrade.domainownership.alert_complete_desc3")] : i("pay.upgrade.domainownership.alert_complete_desc4"), Object(f.c)({
                                            title: n,
                                            description: r,
                                            onConfirm: function() {
                                                window.location.href = window.location.pathname
                                            }
                                        });
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(a) {
                            return e.apply(this, arguments)
                        }
                    }();
                return r.a.createElement(p.d, {
                    className: "upgrade",
                    title: qt({
                        targProduct: d
                    }),
                    guide: "/adm-blupgrade-qm",
                    bodyClassName: h === o.d.SMALL ? "m_type" : "pc_type"
                }, N && r.a.createElement(Za, {
                    currentProduct: s,
                    targetProduct: d,
                    onCancel: function() {
                        return O(!1)
                    },
                    onFinish: W
                }), r.a.createElement("div", {
                    className: "works_product change_plan"
                }, r.a.createElement("div", {
                    className: "product_body"
                }, r.a.createElement(Rt, null, r.a.createElement("div", {
                    className: "item"
                }, r.a.createElement("div", {
                    className: "summary"
                }, r.a.createElement("strong", {
                    className: "prod_name"
                }, D), r.a.createElement(At, {
                    priceInfo: null == q ? void 0 : q.priceInfo,
                    plan: null == K ? void 0 : K.plan,
                    trial: s.isTrial
                }), r.a.createElement("div", {
                    className: "prod_period"
                }, r.a.createElement("span", {
                    className: "title"
                }, i("pay.upgrade.plan.compare.term")), r.a.createElement("span", {
                    className: "period"
                }, T.planStart, " ~ ", T.prev), !s.isTrial && r.a.createElement("p", {
                    className: "msg"
                }, (null == K ? void 0 : K.plan) === ae.j.MONTHLY ? i("pay.upgrade.plan.compare.annual_notify") : i("pay.upgrade.plan.compare.monthly_notify"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_upgrade using",
                    disabled: !0
                }, i("pay.upgrade.btn.using"))), r.a.createElement("div", {
                    className: "detail"
                }, r.a.createElement(xt, {
                    product: s,
                    showArchiving: d.isPremium
                }))), r.a.createElement("div", {
                    className: "item selected"
                }, r.a.createElement("div", {
                    className: "summary"
                }, r.a.createElement("strong", {
                    className: "prod_name"
                }, U), r.a.createElement(At, {
                    priceInfo: null == I ? void 0 : I.priceInfo,
                    plan: null == K ? void 0 : K.plan,
                    trial: d.isTrial
                }), r.a.createElement("div", {
                    className: "prod_period"
                }, r.a.createElement("span", {
                    className: "title"
                }, i("pay.upgrade.plan.compare.term")), r.a.createElement("span", {
                    className: "period"
                }, T.now, " ~ ", T.planEnd, " ", d.isTrial && i("pay.upgrade.plan.compare.ndays", {
                    day: null != R ? R : 30
                }))), r.a.createElement("button", {
                    type: "button",
                    className: j()("btn_upgrade", {
                        available: V
                    }),
                    disabled: !V,
                    onClick: M
                }, i(V ? "pay.upgrade.btn.upgrade" : "pay.upgrade.plan.compare.btn_mobile_kr"))), r.a.createElement("div", {
                    className: "detail"
                }, r.a.createElement(xt, {
                    product: d,
                    showArchiving: d.isPremium
                }))))), r.a.createElement("div", {
                    className: "note_cover"
                }, r.a.createElement("p", {
                    className: "ico_warning"
                }, i("pay.upgrade.plan.compare.desc_tit")), s.isLite && (d.isBasic || d.isPremium) && r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.plan.compare.desc1",
                    components: [r.a.createElement("a", {
                        key: "0",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            E.open("".concat(wt, "/adm-blupgrade-domain"))
                        }))
                    })]
                })), r.a.createElement("li", null, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.plan.compare.desc2",
                    components: [r.a.createElement("a", {
                        key: "0",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            E.open("".concat(wt, "/adm-blupgrade-mx"))
                        }))
                    })]
                })), r.a.createElement("li", null, i("pay.upgrade.plan.compare.desc3"))), s.isBasic && d.isPremium && r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.plan.compare.desc4",
                    components: [r.a.createElement("a", {
                        key: "0",
                        href: "#",
                        onClick: Object(C.a)((function() {
                            E.open("".concat(wt, "/adm-blupgrade-help"))
                        }))
                    })]
                })), r.a.createElement("li", null, i("pay.upgrade.plan.compare.desc3"))))))
            }

            function Rt(e) {
                var a = e.children;
                return Object(o.e)().ui.view === o.d.SMALL ? r.a.createElement($.a, {
                    className: "product_cover",
                    arrows: !1,
                    centerMode: !0,
                    centerPadding: "30px",
                    dots: !0,
                    dotsClass: "slide_pagination",
                    infinite: !1,
                    slidesToShow: 1,
                    slidesToScroll: 1
                }, a) : r.a.createElement("div", {
                    className: "product_cover"
                }, a)
            }

            function At(e) {
                var a = e.priceInfo,
                    t = e.plan,
                    c = e.trial,
                    i = Object(l.a)().t,
                    p = Object(o.e)().data.region,
                    u = Object(n.useMemo)((function() {
                        if (a) {
                            var e = a.monthlyPrice,
                                n = a.yearlyPrice;
                            return t === ae.j.MONTHLY ? e : n
                        }
                    }), [a, t]);
                return a ? r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "prod_price"
                }, r.a.createElement("span", {
                    className: "price"
                }, "kr" === p && "₩ ".concat(Object(ua.a)(u)), "jp" === p && "¥ ".concat(u)), t === ae.j.MONTHLY ? r.a.createElement("span", {
                    className: "plan"
                }, i("pay.upgrade.plan.compare.billunit_monthly")) : r.a.createElement("span", {
                    className: "plan"
                }, i("pay.upgrade.plan.compare.billunit_annual"))), c && r.a.createElement("div", {
                    className: "prod_price"
                }, r.a.createElement("span", {
                    className: "price"
                }, "kr" === p && "₩ ".concat(Object(ua.a)(a.monthlyPrice)), "jp" === p && "¥ ".concat(a.monthlyPrice)), r.a.createElement("span", {
                    className: "plan"
                }, i("pay.upgrade.plan.compare.billunit_monthly")))) : null
            }

            function xt(e) {
                var a = e.product,
                    t = e.showArchiving,
                    n = Object(l.a)().t;
                return r.a.createElement("ul", {
                    className: "specs"
                }, a.isLite ? r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("pay.upgrade.plan.compare.mail"), " (", r.a.createElement("em", null, n("pay.upgrade.plan.compare.notinclude")), ")"), r.a.createElement("li", null, n("pay.upgrade.plan.compare.drive"), " (", r.a.createElement("em", null, n("pay.upgrade.plan.compare.notinclude")), ")"), r.a.createElement("li", null, n("pay.upgrade.plan.compare.sstrg"), " (", r.a.createElement("em", null, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.plan.compare.ngb",
                    values: {
                        0: 100
                    }
                })), ")"), t && r.a.createElement("li", null, n("pay.upgrade.plan.compare.archive"), " (", r.a.createElement("em", null, n("pay.upgrade.plan.compare.notinclude")), ")")) : a.isBasic ? r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("pay.upgrade.plan.compare.mail"), " (", r.a.createElement("em", null, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.plan.compare.ngbperuser",
                    values: {
                        0: 30
                    }
                })), ")"), r.a.createElement("li", null, n("pay.upgrade.plan.compare.drive"), " (", r.a.createElement("em", null, r.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.plan.compare.ngbperuser",
                    values: {
                        0: 30
                    }
                })), ")"), r.a.createElement("li", null, n("pay.upgrade.plan.compare.sstrg"), " (", r.a.createElement("em", null, r.a.createElement(c.a, {
                    i18nKey: "pay.usagestatus.option.sharedstorage.desc_2",
                    values: {
                        N: 1
                    }
                })), ")"), t && r.a.createElement("li", null, n("pay.upgrade.plan.compare.archive"), " (", r.a.createElement("em", null, n("pay.upgrade.plan.compare.notinclude")), ")")) : r.a.createElement(r.a.Fragment, null, r.a.createElement("li", null, n("pay.upgrade.plan.compare.mail"), " (", r.a.createElement("em", null, n("pay.upgrade.plan.compare.infinite")), ")"), r.a.createElement("li", null, n("pay.upgrade.plan.compare.drive"), " (", r.a.createElement("em", null, n("pay.upgrade.compare.attr.per1tb_jp")), ")"), r.a.createElement("li", null, n("pay.upgrade.plan.compare.sstrg"), " (", r.a.createElement("em", null, r.a.createElement(c.a, {
                    i18nKey: "pay.usagestatus.option.sharedstorage.desc_2",
                    values: {
                        N: 10
                    }
                })), ")"), t && r.a.createElement("li", null, n("pay.upgrade.plan.compare.archive"), " (", r.a.createElement("em", null, n("pay.upgrade.plan.compare.include")), ")")))
            }

            function qt(e) {
                var a = e.targProduct,
                    t = Object(l.a)().t;
                return a.isPremium ? t("pay.upgrade.domaininput.tit_premium") : a.isBasic ? t("pay.upgrade.domaininput.tit_basic") : t("pay.upgrade.pgtit_lite")
            }

            function Ct(e, a) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, a) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var n, r, l, c, i = [],
                            o = !0,
                            p = !1;
                        try {
                            if (l = (t = t.call(e)).next, 0 === a) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(t)).done) && (i.push(n.value), i.length !== a); o = !0);
                        } catch (e) {
                            p = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (c = t.return(), Object(c) !== c)) return
                            } finally {
                                if (p) throw r
                            }
                        }
                        return i
                    }
                }(e, a) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return Pt(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Pt(e, a) : void 0
                    }
                }(e, a) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pt(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, n = Array(a); t < a; t++) n[t] = e[t];
                return n
            }
            St.propTypes = {
                currentProduct: ee.a.string.isRequired,
                targetProduct: ee.a.string.isRequired
            }, Rt.propTypes = {
                children: ee.a.node.isRequired
            }, At.propTypes = {
                priceInfo: ee.a.object,
                plan: ee.a.oneOf(Object.values(ae.j)),
                trial: ee.a.bool.isRequired
            }, xt.propTypes = {
                product: ee.a.instanceOf(m.c).isRequired,
                showArchiving: ee.a.bool.isRequired
            };
            var It = r.a.memo(Tt);

            function Tt() {
                var e = Ct(Object(s.b)(), 1)[0],
                    a = Object(H.h)(),
                    t = Object(Ta.e)(),
                    l = Object(o.e)().data.product,
                    c = Object(p.g)(),
                    i = c.state,
                    u = void 0 === i ? {} : i,
                    m = c.goToBack,
                    d = Object(n.useRef)({
                        currentProduct: u.currentProduct || e.currentProduct,
                        targetProduct: u.targetProduct || e.targetProduct
                    });
                if (!d.current.currentProduct || !d.current.targetProduct) return m(), null;
                if (d.current.currentProduct !== l.code) {
                    var y = t.find((function(e) {
                        var a = e.id;
                        return [Ta.a.UPGRADE, Ta.a.PAY].includes(a)
                    }));
                    if (y) {
                        var E = y.lnbs.find((function(e) {
                            var a = e.id;
                            return [Ta.a.UPGRADE_UPGRADE, Ta.a.PAY_UPGRADE].includes(a)
                        }));
                        E ? a.push(E.path) : a.push("/")
                    } else a.push("/")
                }
                return l.isFree ? r.a.createElement(bt, d.current) : r.a.createElement(Kt, d.current)
            }

            function Lt() {
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(Ia, null), r.a.createElement(p.e, {
                    hash: "#upgrade-product"
                }, r.a.createElement(It, null)))
            }
            var Dt = i.a.NCP_CONSOLE_URL;

            function Ut() {
                return Object(o.e)().data.canUseRepackagingProduct ? r.a.createElement(Te, null) : r.a.createElement(Vt, null)
            }

            function Vt() {
                var e = Object(l.a)().t,
                    a = Object(o.e)().data.connectionInfos;
                return r.a.createElement(p.c, {
                    breadcrumbs: Mt()
                }, a.ncp.connected ? r.a.createElement(Le.a, {
                    pageTitle: e("lnb.purchase.product-upgrade"),
                    title: e("pay.move.ncp.notsupport"),
                    description: e("pay.move.ncp_console.msg"),
                    linkLabel: e("pay.move.ncp_console.btn"),
                    linkUrl: "".concat(Dt, "/naverWorks/myProduct"),
                    loadingContent: r.a.createElement(c.a, {
                        i18nKey: "pay.move.ncp_console.loading"
                    })
                }) : r.a.createElement(Lt, null))
            }

            function Mt() {
                var e = Object(l.a)().t,
                    a = Object(o.e)().data.product;
                return Object(n.useMemo)((function() {
                    return [{
                        label: a.isNonChargeable ? e("gnb.upgrade") : e("gnb.purchase")
                    }]
                }), [a.isNonChargeable])
            }
        }
    }
]);
//# sourceMappingURL=1207.4c5c825d5493bf249566.js.map