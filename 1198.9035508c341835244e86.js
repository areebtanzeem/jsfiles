(window.webpackJsonp = window.webpackJsonp || []).push([
    [1198], {
        1701: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return y
            }));
            var n = a(0),
                r = a.n(n),
                l = a(21),
                c = a.n(l),
                s = a(12),
                o = a.n(s),
                i = a(139),
                u = a(142),
                m = a(37);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, s = [],
                            o = !0,
                            i = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (s.push(n.value), s.length !== t); o = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function y(e) {
                var t = e.children,
                    a = e.direction,
                    l = e.useCloseButton,
                    s = void 0 !== l && l,
                    o = e.className,
                    d = void 0 === o ? "" : o,
                    y = e.isDisabled,
                    b = void 0 !== y && y,
                    f = e.initialOpened,
                    g = void 0 !== f && f,
                    E = e.onToggle,
                    h = void 0 === E ? function() {} : E,
                    v = Object(i.a)().t,
                    N = p(Object(n.useState)(g), 2),
                    _ = N[0],
                    O = N[1],
                    j = Object(n.useRef)(),
                    k = Object(u.d)((function(e) {
                        var t = e.target;
                        j.current.contains(t) || O(!1)
                    }));
                return Object(n.useEffect)((function() {
                    h(_)
                }), [_]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: c()("ico_help", {
                        on: _
                    }, d),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !b && O((function(e) {
                            return !e
                        }))
                    })),
                    style: b ? {
                        cursor: "default"
                    } : null,
                    ref: j
                }, r.a.createElement("i", {
                    className: "blind"
                }, v("common.help"))), _ && r.a.createElement("div", {
                    className: c()("ly_tooltip", {
                        direction_top: "top" === a,
                        arr_right_top: "right_top" === a,
                        arr_right_bottom: "right_bottom" === a,
                        arr_left_bottom: "bottom" === a
                    }),
                    ref: k,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, s && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return O(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, v("common.closetooltip.label.btn")))))
            }
            y.propTypes = {
                children: o.a.node.isRequired,
                direction: o.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: o.a.bool,
                className: o.a.any,
                isDisabled: o.a.bool,
                initialOpened: o.a.bool,
                onToggle: o.a.func
            }
        },
        1709: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return r
            })), a.d(t, "g", (function() {
                return l
            })), a.d(t, "c", (function() {
                return c
            })), a.d(t, "b", (function() {
                return o
            })), a.d(t, "d", (function() {
                return i
            })), a.d(t, "f", (function() {
                return u
            })), a.d(t, "e", (function() {
                return m
            }));
            var n = a(140),
                r = ["byte", "KB", "MB", "GB", "TB"];

            function l(e, t) {
                var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var l = r.findIndex((function(e) {
                        return e === a
                    })),
                    c = r.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, c - l)).toFixed(n)
            }

            function c(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : o(s(t, e), a)
            }

            function s(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function o(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(a)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(a)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(a)).concat(t, "MB") : "".concat((e / 1024).toFixed(a)).concat(t, "KB")
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    a = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var r = Object.assign({}, a ? {
                    zone: a
                } : {});
                return n.DateTime.fromMillis(e, r).toFormat(t)
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? n.DateTime.fromISO(e).toFormat(t) : ""
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1994: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return m
            }));
            var n = a(0),
                r = a.n(n),
                l = a(12),
                c = a.n(l),
                s = a(175),
                o = a(1693),
                i = a(84),
                u = a(37);

            function m(e) {
                var t = e.pageTitle,
                    a = e.title,
                    l = e.description,
                    c = e.linkLabel,
                    m = e.linkUrl,
                    p = e.loadingContent,
                    d = e.redirectOnMount,
                    y = void 0 === d || d,
                    b = Object(i.b)({
                        externalBrowser: !0
                    });
                Object(n.useEffect)((function() {
                    y && m && (s.a.show({
                        content: p
                    }), setTimeout((function() {
                        s.a.hide(), b.open(m, "_blank")
                    }), 2e3))
                }), []);
                return r.a.createElement(o.b, {
                    className: "member fix_layout",
                    bodyClassName: "ly_support",
                    title: t
                }, r.a.createElement("div", {
                    className: "error_wrap not_support"
                }, r.a.createElement("div", {
                    className: "inner_cover"
                }, r.a.createElement("div", {
                    className: "hero"
                }, a), r.a.createElement("p", {
                    className: "msg"
                }, l), r.a.createElement("div", {
                    className: "btn_cover"
                }, m && r.a.createElement("a", {
                    href: m,
                    className: "lw_btn",
                    onClick: Object(u.a)((function() {
                        b.open(m, "_blank")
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
        2011: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return c
            }));
            var n = a(6),
                r = a(15),
                l = n.a.REGION;

            function c() {
                var e = Object(r.e)().data.connectionInfos;
                return "jp" === l || !!(null == e ? void 0 : e.ncp.connected)
            }
        },
        2048: function(e, t, a) {
            "use strict";

            function n(e, t, a) {
                if (e) return Object.prototype.hasOwnProperty.call(t, e) ? t[e] : a
            }
            a.d(t, "a", (function() {
                return n
            }))
        },
        2171: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return h
            }));
            var n = a(0),
                r = a.n(n),
                l = a(21),
                c = a.n(l),
                s = a(45),
                o = a(139),
                i = a(1692),
                u = a(31),
                m = a(176),
                p = a(1733),
                d = a(15),
                y = a(32),
                b = a(216),
                f = a(2048),
                g = a(1771),
                E = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function s(e) {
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
                            }))).then(c, s)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                };

            function h() {
                var e, t, a = Object(o.a)().t,
                    l = Object(u.h)(),
                    c = Object(n.useContext)(g.a).state,
                    m = Object(d.e)(),
                    y = m.data,
                    b = m.reloadGlobalData,
                    f = Object(n.useRef)(y.product);
                Object(n.useEffect)((function() {
                    b()
                }), []);
                var E = f.current.isTrial && !(null === (e = c.product) || void 0 === e ? void 0 : e.isTrial);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "contents_body"
                }, r.a.createElement("div", {
                    className: "upgrade_complete"
                }, r.a.createElement("div", {
                    className: "hero"
                }, r.a.createElement("p", {
                    className: "msg"
                }, E ? r.a.createElement(i.a, {
                    i18nKey: "pay.upgrade.trialtopaid.alert.complete"
                }) : r.a.createElement(i.a, {
                    i18nKey: "pay.upgrade.step.complete.done",
                    components: [r.a.createElement("strong", {
                        className: "prod_name"
                    })],
                    values: {
                        product: "".concat((null === (t = c.product) || void 0 === t ? void 0 : t.isAdvanced) ? a("pay.word.item.advanced.extension") : a("pay.word.item.standard.extension"))
                    }
                })), !s.isMobile && r.a.createElement(p.a, {
                    className: "link_view_plan",
                    onClick: function() {
                        return l.push("/pay/usage-status")
                    }
                }, a("pay.upgrade.step.complete.myproduct")))), r.a.createElement("div", {
                    className: "other_option"
                }, r.a.createElement("div", {
                    className: "hero"
                }, r.a.createElement("strong", {
                    className: "title"
                }, a("pay.upgrade.step.complete.more.tit")), r.a.createElement("p", {
                    className: "desc"
                }, a("pay.upgrade.step.complete.more.desc")), s.isMobile ? r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("p", {
                    className: "desc"
                }, a("pay.upgrade.step.complete.more.desc2.mobile"))) : r.a.createElement(p.a, {
                    className: "link_view_plan",
                    onClick: function() {
                        return l.push("/pay/options")
                    }
                }, a("pay.upgrade.step.complete.more.options"))), r.a.createElement("div", {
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
                var t = this,
                    a = e.type,
                    n = Object(o.a)().t,
                    l = Object(u.h)(),
                    p = Object(f.a)(a, {
                        drive: "drive",
                        archive: "archive",
                        shared_storage: "shared_storage"
                    }),
                    d = Object(f.a)(a, {
                        drive: n("pay.upgrade.plan.compare.drive"),
                        archive: n("pay.upgrade.plan.compare.archive"),
                        shared_storage: n("pay.upgrade.plan.compare.sstrg")
                    }),
                    g = Object(f.a)(a, {
                        drive: n("pay.options.prod.drive.desc"),
                        archive: n("pay.options.prod.archive.desc"),
                        shared_storage: r.a.createElement(i.a, {
                            i18nKey: "pay.options.extend.storage.new.apply"
                        })
                    }),
                    h = Object(b.b)((function() {
                        return E(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("shared_storage" !== a) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", n("pay.plan.unit.range"));
                                    case 2:
                                        if ("drive" !== a) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", m.c.getOptionProductDetail(y.a.DRIVE, y.b.DRIVE).then((function(e) {
                                            var t = e.data;
                                            return "¥ ".concat(t.priceInfo.yearlyPrice, " / ").concat(n("pay.plan.unit.yearly"))
                                        })));
                                    case 4:
                                        if ("archive" !== a) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.abrupt("return", m.c.getOptionProductDetail(y.a.MAIL_ARCHIVING, y.b.MAIL_ARCHIVING).then((function(e) {
                                            var t = e.data;
                                            return "¥ ".concat(t.priceInfo.yearlyPrice, " / ").concat(n("pay.plan.unit.yearly"))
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
                    className: c()("summary", p),
                    role: "button",
                    tabIndex: -1,
                    onClick: s.isMobile ? void 0 : function() {
                        return l.push("/pay/options")
                    },
                    style: {
                        cursor: "pointer"
                    }
                }, r.a.createElement("strong", {
                    className: "prod_name"
                }, d), r.a.createElement("div", {
                    className: "prod_price"
                }, h), r.a.createElement("p", {
                    className: "prod_description"
                }, g)))
            }
        },
        2172: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return _
            }));
            var n = a(0),
                r = a.n(n),
                l = a(21),
                c = a.n(l),
                s = a(139),
                o = a(1692),
                i = a(1999),
                u = a.n(i),
                m = a(176),
                p = a(6),
                d = a(15),
                y = a(84),
                b = a(216),
                f = a(1965),
                g = a(1771);

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, s = [],
                            o = !0,
                            i = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (s.push(n.value), s.length !== t); o = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? h(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var v = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function s(e) {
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
                            }))).then(c, s)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                },
                N = p.a.GUIDE_DOCS_URL;

            function _() {
                var e, t, a = this,
                    l = Object(s.a)().t,
                    i = Object(n.useContext)(g.a),
                    p = i.goPrevStep,
                    h = i.goNextStep,
                    _ = i.state,
                    j = Object(d.e)().ui.view,
                    k = E(Object(n.useState)(null !== (e = _.plan) && void 0 !== e ? e : "yearly"), 2),
                    w = k[0],
                    S = k[1],
                    A = E(Object(n.useState)(null !== (t = _.license) && void 0 !== t ? t : 0), 2),
                    C = A[0],
                    x = A[1],
                    I = Object(b.b)((function() {
                        return m.c.getSubscription().then((function(e) {
                            var t = e.data;
                            return x(t.member), t
                        }))
                    })),
                    T = Object(b.b)((function() {
                        return v(a, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (_.product) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.abrupt("return", m.c.getProduct(_.product.code).then((function(e) {
                                            return e.data
                                        })));
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    })),
                    P = I && C >= I.member && C <= 1e6,
                    M = "monthly" === w || P,
                    R = [r.a.createElement("div", {
                        key: "0",
                        className: c()("option_box", {
                            selected: "yearly" === w
                        }),
                        onClick: function() {
                            return S("yearly")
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
                    }, "¥ ", null == T ? void 0 : T.priceInfo.yearlyPrice), r.a.createElement("span", {
                        className: "unit"
                    }, l("pay.plan.unit.monthly"))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.annualoption_desc1")), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.annualoption_desc2"), " ", l("pay.upgrade.freetopaid.chooseplan.annualoption_desc3")), r.a.createElement("li", null, r.a.createElement(o.a, {
                        i18nKey: "pay.upgrade.trialtopaid.chooseplan.annualoption_desc3",
                        components: [r.a.createElement(O, {
                            href: "".concat(N, "/adm-blupgrade-plan-qm2")
                        })]
                    })), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.annualoption_desc5"))), r.a.createElement("div", {
                        className: "license_count"
                    }, r.a.createElement("div", {
                        className: "label"
                    }, l("pay.upgrade.freetopaid.chooseplan.license"), r.a.createElement("div", {
                        className: "tooltip_cover"
                    }, r.a.createElement(y.a, {
                        href: "".concat(N, "/adm-blupgrade-plan-qm2"),
                        className: "ico_help"
                    }))), r.a.createElement("p", {
                        className: "fm_license"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: c()("lw_input", {
                            invalid: !P
                        }),
                        value: C,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            x(Number(t.value.replace(/[^0-9]/g, "").replace(/^0+/, "")))
                        }
                    }), r.a.createElement("strong", null, l("mail.general.attachment.common.count.lbl")), r.a.createElement("span", {
                        className: "infor"
                    }, l("pay.upgrade.freetopaid.chooseplan.currnetmember_count", {
                        0: null == I ? void 0 : I.member
                    })))))), r.a.createElement("div", {
                        key: "1",
                        className: c()("option_box", {
                            selected: "monthly" === w
                        }),
                        onClick: function() {
                            return S("monthly")
                        }
                    }, r.a.createElement("div", {
                        className: "option"
                    }, r.a.createElement("strong", {
                        className: "title"
                    }, l("pay.upgrade.step.select-payment.monthly")), r.a.createElement("div", {
                        className: "plan_price"
                    }, r.a.createElement("span", {
                        className: "price"
                    }, "¥ ", null == T ? void 0 : T.priceInfo.monthlyPrice), r.a.createElement("span", {
                        className: "unit"
                    }, l("pay.plan.unit.monthly"))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc1")), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc2")), r.a.createElement("li", null, l("pay.upgrade.freetopaid.chooseplan.monthlyoption_desc3")))))],
                    D = Object(n.useRef)();
                return Object(n.useEffect)((function() {
                    var e;
                    null === (e = D.current) || void 0 === e || e.slickGoTo("yearly" === w ? 0 : 1)
                }), [w]), r.a.createElement(r.a.Fragment, null, r.a.createElement(f.a, {
                    stepContext: g.a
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
                        return S("yearly")
                    }
                }, l("pay.upgrade.step.select-payment.yearly"))), r.a.createElement("li", {
                    className: c()({
                        selected: "monthly" === w
                    })
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return S("monthly")
                    }
                }, l("pay.upgrade.step.select-payment.monthly")))), r.a.createElement("p", {
                    className: "desc"
                }, r.a.createElement(o.a, {
                    i18nKey: "pay.upgrade.promo.annual",
                    components: [r.a.createElement("strong", {
                        key: "0"
                    })]
                }))), r.a.createElement(u.a, {
                    ref: D,
                    className: "plan_option item_count_2",
                    dots: !1,
                    arrows: !1,
                    infinite: !1,
                    centerMode: !0,
                    centerPadding: "16px",
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    beforeChange: function(e, t) {
                        return S(0 === t ? "yearly" : "monthly")
                    }
                }, R)) : r.a.createElement("div", {
                    className: "plan_option item_count_2"
                }, R), r.a.createElement("ul", {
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
                        return p()
                    }
                }, l("common.prev")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return h({
                            plan: w,
                            license: C
                        })
                    },
                    disabled: !M
                }, l("common.next"))))
            }

            function O(e) {
                return r.a.createElement("strong", null, r.a.createElement(y.a, Object.assign({}, e)))
            }
        },
        2194: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return g
            }));
            var n = a(0),
                r = a.n(n),
                l = a(45),
                c = a(139),
                s = a(1692),
                o = a(31),
                i = a(1696),
                u = a(44),
                m = a(6),
                p = a(32),
                d = a(15);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, s = [],
                            o = !0,
                            i = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (s.push(n.value), s.length !== t); o = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return s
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
            var f = m.a.ADMIN_URL;

            function g() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = e.limit,
                    a = void 0 === t ? 18e5 : t,
                    b = e.interval,
                    g = void 0 === b ? 1e3 : b,
                    E = Object(c.a)(),
                    h = E.t,
                    v = Object(o.i)(),
                    N = Object(n.useRef)(),
                    _ = Object(n.useRef)(),
                    O = Object(n.useRef)(),
                    j = Object(d.e)().data.product,
                    k = Object(i.d)([], {
                        method: "get",
                        url: m.g ? void 0 : "/pay/p/pay/v1/subscription",
                        default: {
                            productId: j.code
                        }
                    }),
                    w = y(k, 1),
                    S = y(w[0], 2),
                    A = S[0],
                    C = S[1];
                Object(n.useLayoutEffect)((function() {
                    return function() {
                        clearTimeout(N.current), clearInterval(_.current)
                    }
                }), [v]);
                var x = function() {
                    O.current = A, N.current = setTimeout((function() {
                        clearInterval(_.current)
                    }), a), _.current = setInterval((function() {
                        C().then((function(e) {
                            var t = O.current.productId;
                            if (t !== e.productId)
                                if (clearTimeout(N.current), clearInterval(_.current), l.isIOS) window.location.href = "".concat(f);
                                else {
                                    var a = new p.c(t).isTrial;
                                    Object(u.c)({
                                        className: "ly_upgraded",
                                        title: a ? r.a.createElement(s.a, {
                                            i18nKey: "pay.upgrade.trialtopaid.alert.complete",
                                            components: [r.a.createElement("br", {
                                                key: "0"
                                            })]
                                        }) : h("pay.upgrade.freetopaid.alert.complete_lt"),
                                        children: a ? r.a.createElement("span", {
                                            className: "img_paid"
                                        }) : r.a.createElement("span", {
                                            className: "img_upgrade"
                                        }),
                                        onConfirm: function() {
                                            u.c.close(), window.location.href = "".concat(f, "/upgrade/usage-status")
                                        }
                                    })
                                }
                        }))
                    }), g)
                };
                return x
            }
        },
        2589: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return ve
            }));
            var n, r = a(0),
                l = a.n(r),
                c = a(139),
                s = a(1692),
                o = a(6),
                i = a(15),
                u = a(1693),
                m = a(1994),
                p = a(1735),
                d = a(140),
                y = a(45),
                b = a(31),
                f = a(176),
                g = a(2189),
                E = a(44),
                h = a(84),
                v = a(2194),
                N = a(2011),
                _ = a(28),
                O = a(1704),
                j = a(1733),
                k = a(145),
                w = a(32),
                S = a(1930);

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, s = [],
                            o = !0,
                            i = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (s.push(n.value), s.length !== t); o = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }! function(e) {
                e.UPGRADING = "UPGRADING", e.DOMAIN_OWNERSHIP = "DOMAIN_OWNERSHIP", e.RECOVERY = "RECOVERY", e.UNKNOWN = "UNKNOWN"
            }(n || (n = {}));
            var x = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function s(e) {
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
                            }))).then(c, s)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                },
                I = o.a.REGION;

            function T() {
                return x(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                    var t, a, r, l;
                    return regeneratorRuntime.wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return e.next = 2, Promise.all([f.c.getDomain().then((function(e) {
                                    return e.data
                                })), f.c.getSubscription().then((function(e) {
                                    return e.data
                                }))]);
                            case 2:
                                if (t = e.sent, a = A(t, 2), r = a[0], l = a[1], r && l) {
                                    e.next = 8;
                                    break
                                }
                                throw Error(n.UNKNOWN);
                            case 8:
                                if (!r.domainInfo.recoveryDomain) {
                                    e.next = 10;
                                    break
                                }
                                throw Error(n.RECOVERY);
                            case 10:
                                if (r.domainInfo.activeDomain) {
                                    e.next = 12;
                                    break
                                }
                                throw Error(n.DOMAIN_OWNERSHIP);
                            case 12:
                                if ("UPGRADING" !== l.status) {
                                    e.next = 14;
                                    break
                                }
                                throw Error(n.UPGRADING);
                            case 14:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            }
            var P = ["", Object(k.b)("common.cal.mon"), Object(k.b)("common.cal.tue"), Object(k.b)("common.cal.wed"), Object(k.b)("common.cal.thu"), Object(k.b)("common.cal.fri"), Object(k.b)("common.cal.sat"), Object(k.b)("common.cal.sun")];

            function M(e, t) {
                try {
                    return Number(t) / Number(e) * 100 >= 80
                } catch (e) {
                    return !1
                }
            }

            function R(e) {
                return e === w.b.BUSINESS_CONTACT_5000K || e === w.b.SHARED_STORAGE_500TB
            }

            function D(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    a = arguments.length > 2 ? arguments[2] : void 0,
                    n = ["byte", "KB", "MB", "GB", "TB"],
                    r = n.findIndex((function(e) {
                        return e === t
                    }));
                r < 0 ? r = 0 : r > 0 && (e *= Math.pow(1024, r));
                var l = a && n.findIndex((function(e) {
                    return e === a
                }));
                do {
                    e /= 1024, r++
                } while (a && l ? r < l : e >= 1024 && r < n.length - 1);
                return {
                    size: e,
                    unit: n[r]
                }
            }
            var B = function(e) {
                    var t = e.data,
                        a = Object(c.a)().t,
                        n = Object(b.h)(),
                        o = Object(i.e)().data,
                        u = o.product,
                        m = o.region,
                        p = o.domainStatusCode !== _.e.WITHDRAW_STANDBY,
                        y = Object(r.useMemo)((function() {
                            return function(e) {
                                if (!e) return {
                                    isMonthly: !1,
                                    isAnnual: !1
                                };
                                var t = e.subscription.renewal,
                                    a = null == t ? void 0 : t.option;
                                return "STAY" === a ? e.plan : "CHANGE" === a ? {
                                    isMonthly: (null == t ? void 0 : t.plan) === f.b.MONTHLY,
                                    isAnnual: (null == t ? void 0 : t.plan) && [f.b.ANNUAL, f.b.ANNUAL_LICENSE, f.b.ANNUAL_PREPAY_LICENSE].includes(t.plan)
                                } : "REDUCE" === a ? {
                                    isMonthly: !1,
                                    isAnnual: !0
                                } : {
                                    isMonthly: !1,
                                    isAnnual: !1
                                }
                            }(t)
                        }), [t]);
                    if (!t || u.isFree) return null;
                    var g = d.DateTime.fromMillis(t.subscription.planEndYmd).endOf("day");
                    if (t.product.isTrial) return g > d.DateTime.local() ? l.a.createElement("span", {
                        className: "end_date"
                    }, l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.purchaseinfo.contstat.trial_jp",
                        values: {
                            datetime: g
                        },
                        components: [l.a.createElement("strong", {
                            key: "0"
                        }), l.a.createElement("span", {
                            key: "1"
                        })]
                    })) : l.a.createElement("span", {
                        className: "end_date"
                    }, l.a.createElement("strong", null, a("pay.usagestatus.purchaseinfo.contstat.expired_jp")), a("pay.usagestatus.purchaseinfo.contstat.grace", {
                        datetime: g.plus({
                            day: 30
                        }).endOf("day")
                    }));
                    if (t.plan.isAnnual && y.isAnnual) {
                        var E = a("pay.usagestatus.purchaseinfo.contstat.yr"),
                            h = a("pay.usagestatus.purchaseinfo.contstat.enddate", {
                                datetime: g
                            });
                        return t.isPartner ? l.a.createElement("span", {
                            className: "end_date"
                        }, l.a.createElement("strong", null, E), " ", h) : l.a.createElement("span", {
                            className: "end_date"
                        }, ("kr" === m || !p) && l.a.createElement("strong", null, E), "jp" === m && p && l.a.createElement(j.a, {
                            onClick: function() {
                                return n.push("/pay/settings#renewal")
                            }
                        }, E), " ", h)
                    }
                    if (t.plan.isAnnual && y.isMonthly) return l.a.createElement("span", {
                        className: "end_date"
                    }, l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.purchaseinfo.contstat.yr2mo",
                        values: {
                            datetime: g
                        },
                        components: [l.a.createElement("strong", {
                            key: "0"
                        }), l.a.createElement("span", {
                            key: "1"
                        })]
                    }));
                    if (t.plan.isMonthly && y.isMonthly) {
                        var v = a("pay.usagestatus.purchaseinfo.contstat.mo"),
                            N = a("pay.usagestatus.purchaseinfo.contstat.enddate", {
                                datetime: g
                            });
                        return t.isPartner ? l.a.createElement("span", {
                            className: "end_date"
                        }, l.a.createElement("strong", null, v), " ", N) : l.a.createElement("span", {
                            className: "end_date"
                        }, ("kr" === m || !p) && l.a.createElement("strong", null, v), "jp" === m && p && l.a.createElement(j.a, {
                            onClick: function() {
                                return n.push("/pay/settings#renewal")
                            }
                        }, v), " ", N)
                    }
                    return t.plan.isMonthly && y.isAnnual ? l.a.createElement("span", {
                        className: "end_date"
                    }, l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.purchaseinfo.contstat.mo2yr",
                        values: {
                            datetime: g
                        },
                        components: [l.a.createElement("strong", {
                            key: "0"
                        }), l.a.createElement("span", {
                            key: "1"
                        })]
                    })) : null
                },
                K = a(21),
                U = a.n(K),
                F = a(10),
                L = a(216),
                G = a(1709),
                Y = d.Interval.fromDateTimes,
                H = function(e) {
                    var t, a, n, r = e.data,
                        o = e.onClickSwitchPaidService,
                        u = e.onClickUpgrade,
                        m = e.onClickRenewalOptions,
                        p = e.onClickPay,
                        b = "number" == typeof r.tempNow ? d.DateTime.fromMillis(r.tempNow) : /^\d{4}-\d{2}-\d{2}$/.test(r.tempNow) ? d.DateTime.fromMillis(Number(new Date(r.tempNow))) : d.DateTime.local(),
                        g = Object(i.e)().data,
                        E = g.partnership,
                        h = g.region,
                        v = g.domainStatusCode,
                        N = Object(c.a)().t,
                        O = Object(L.c)((function() {
                            return f.c.getDiscountState()
                        })),
                        j = v === _.e.WITHDRAW_STANDBY,
                        k = Object(L.c)((function() {
                            return j ? f.c.getWithdrawalStandBy().then((function(e) {
                                var t = e.data;
                                return t ? Object(G.d)(t.registerYmd, F.a.t("partner.partnerjoin.timezone.format")) : ""
                            })).catch((function() {
                                return ""
                            })) : ""
                        }), []),
                        w = function() {
                            if (r) {
                                if (r.product.isFree) return l.a.createElement("ul", {
                                    className: "svc"
                                }, l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.message")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.calendar")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.contact")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.home")), l.a.createElement("li", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.attr.sstg_free",
                                    values: {
                                        size: 5
                                    },
                                    components: [l.a.createElement("i", {
                                        key: "0"
                                    })]
                                })));
                                if ("kr" === h) {
                                    if (r.product.isLite) return l.a.createElement("ul", {
                                        className: "svc"
                                    }, l.a.createElement("li", null, N("pay.pricing-page.table_15")), l.a.createElement("li", null, N("pay.upgrade.desc.storage100gb_kr")), l.a.createElement("li", null, N("pay.upgrade.compare.item.call_kr"), " (", N("pay.upgrade.compare.attr.max200_kr"), ")"), l.a.createElement("li", null, N("pay.pricing-page.table_19")), l.a.createElement("li", null, N("pay.pricing-page.table_20")));
                                    if (r.product.isBasic) return l.a.createElement("ul", {
                                        className: "svc"
                                    }, l.a.createElement("li", null, N("pay.pricing-page.table_15")), l.a.createElement("li", null, N("pay.upgrade.desc.storage1tb_kr")), l.a.createElement("li", null, N("pay.upgrade.compare.item.call_kr"), " (", N("pay.upgrade.compare.attr.max200_kr"), ")"), l.a.createElement("li", null, N("pay.pricing-page.table_19")), l.a.createElement("li", null, N("pay.pricing-page.table_20")));
                                    if (r.product.isPremium) return l.a.createElement("ul", {
                                        className: "svc"
                                    }, l.a.createElement("li", null, N("pay.pricing-page.table_15")), l.a.createElement("li", null, N("pay.upgrade.desc.storage10tb_kr")), l.a.createElement("li", null, N("pay.upgrade.compare.item.call_kr"), " (", N("pay.upgrade.compare.attr.max200_kr"), ")"), l.a.createElement("li", null, N("pay.pricing-page.table_19")), l.a.createElement("li", null, N("pay.pricing-page.table_20")))
                                }
                                return r.product.isLite ? l.a.createElement("ul", {
                                    className: "svc"
                                }, l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.message")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.contact")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.home")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.calendar")), l.a.createElement("li", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.attr.sstg_paid",
                                    values: {
                                        size: 100,
                                        sizeUnit: "GB",
                                        userSize: 1,
                                        userSizeUnit: "GB"
                                    },
                                    components: [l.a.createElement("i", {
                                        key: "0"
                                    })]
                                }))) : r.product.isBasic ? l.a.createElement("ul", {
                                    className: "svc"
                                }, l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.mail_gb", {
                                    size: 30
                                })), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.drive", {
                                    size: 30,
                                    sizeUnit: "GB"
                                })), l.a.createElement("li", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.attr.sstg_paid",
                                    values: {
                                        size: 1,
                                        sizeUnit: "TB",
                                        userSize: 1,
                                        userSizeUnit: "GB"
                                    },
                                    components: [l.a.createElement("i", {
                                        key: "0"
                                    })]
                                }))) : r.product.isPremium ? l.a.createElement("ul", {
                                    className: "svc"
                                }, l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.mail_infinite")), l.a.createElement("li", null, N("pay.usagestatus.dashboard.attr.drive", {
                                    size: 1,
                                    sizeUnit: "TB"
                                })), l.a.createElement("li", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.attr.sstg_paid",
                                    values: {
                                        size: 10,
                                        sizeUnit: "TB",
                                        userSize: 1,
                                        userSizeUnit: "GB"
                                    },
                                    components: [l.a.createElement("i", {
                                        key: "0"
                                    })]
                                }))) : r.product.isStandard ? l.a.createElement("ul", {
                                    className: "svc"
                                }, l.a.createElement("li", null, N("pay.pricing-page.table_15")), l.a.createElement("li", null, N("pay.upgrade.desc.storagentb", {
                                    default: "1TB",
                                    additional: "1GB"
                                })), l.a.createElement("li", null, N("pay.upgrade.compare.item.call_jp"), " ", N("pay.upgrade.lt.desc.callmax_jp")), l.a.createElement("li", null, N("pay.pricing-page.table_19")), l.a.createElement("li", null, N("pay.pricing-page.table_20"))) : r.product.isAdvanced ? l.a.createElement("ul", {
                                    className: "svc"
                                }, l.a.createElement("li", null, N("pay.pricing-page.table_15")), l.a.createElement("li", null, N("pay.upgrade.desc.storagentb", {
                                    default: "100TB",
                                    additional: "1GB"
                                })), l.a.createElement("li", null, N("common.service.drive")), l.a.createElement("li", null, N("common.service.mail"))) : void 0
                            }
                        };
                    return t = function() {
                        var e, t, a;
                        if (!r) return {};
                        var n = r.product,
                            c = r.subscription,
                            i = c.planStartYmd,
                            f = c.planEndYmd,
                            g = c.renewal,
                            v = d.DateTime.fromMillis(i),
                            _ = f ? d.DateTime.fromMillis(f).endOf("day") : b,
                            w = _.plus({
                                day: 30
                            }).endOf("day");
                        if (j) return {
                            text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.withdrawalpending.title"
                            })), " ", l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.withdrawalpending.requestdate",
                                values: {
                                    datetime: k
                                }
                            })), l.a.createElement("p", {
                                className: "txt"
                            }, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.withdrawalpending.desc1"
                            }), l.a.createElement("br", null), l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.withdrawalpending.desc2"
                            })))
                        };
                        if (n.isFree) {
                            if (E) return {
                                image: "free"
                            };
                            if ("kr" === h) return {
                                image: "free",
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.free.slogan.mail"))), l.a.createElement("p", {
                                    className: "txt"
                                }, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.free.suggest.basic",
                                    components: [l.a.createElement("strong", {
                                        key: "0"
                                    })]
                                })))
                            };
                            if ("jp" === h) return {
                                image: "free",
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.free.slogan.storage"))), l.a.createElement("p", {
                                    className: "txt"
                                }, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.free.suggest.standard",
                                    components: [l.a.createElement("strong", {
                                        key: "0"
                                    })]
                                })), l.a.createElement("button", {
                                    type: "button",
                                    className: "btn_link",
                                    onClick: u
                                }, N("pay.usagestatus.dashboard.btn.viewdetail")))
                            }
                        }
                        if (n.isTrial) return _ < b ? {
                            text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, N("kr" === h ? "pay.usagestatus.dashboard.trial.expiry_kr" : "pay.usagestatus.dashboard.trial.expiry_jp"))), l.a.createElement("p", {
                                className: "txt"
                            }, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.trial.expiry_desc",
                                values: {
                                    datetime: w
                                },
                                components: [l.a.createElement("strong", {
                                    key: "0"
                                })]
                            })), !E && !("kr" === h && y.isAndroid) && l.a.createElement("button", {
                                type: "button",
                                className: "btn_link",
                                onClick: o
                            }, N("pay.usagestatus.dashboard.btn.convert_2")))
                        } : _.minus({
                            day: 7
                        }) < b ? {
                            text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, N("kr" === h ? "pay.usagestatus.dashboard.trial.expirenotice_kr" : "pay.usagestatus.dashboard.trial.expirenotice_jp"))), l.a.createElement("p", {
                                className: "txt"
                            }, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.trial.expiry_desc",
                                values: {
                                    datetime: w
                                },
                                components: [l.a.createElement("strong", {
                                    key: "0"
                                })]
                            })), !E && !("kr" === h && y.isAndroid) && l.a.createElement("button", {
                                type: "button",
                                className: "btn_link",
                                onClick: o
                            }, N("pay.usagestatus.dashboard.btn.convert_2")))
                        } : {
                            image: "trial",
                            text: l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, N("kr" === h ? "pay.usagestatus.dashboard.trial.using_kr" : "pay.usagestatus.dashboard.trial.using_jp")))
                        };
                        if ("OVERDUE" === (null === (e = r.invoiceBefore3) || void 0 === e ? void 0 : e.paymentStatus) && !E) {
                            if (Y(b.plus({
                                    month: 1
                                }).startOf("month").minus({
                                    day: 7
                                }), b.endOf("month")).contains(b)) {
                                var S = b.endOf("month").day - b.day + 1;
                                return {
                                    text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                        className: "msg_tit"
                                    }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.overdue.termination_1", {
                                        n: S
                                    }), l.a.createElement("br", null), N("pay.usagestatus.dashboard.overdue.termination_2", {
                                        n: S
                                    }))), l.a.createElement("p", {
                                        className: "txt"
                                    }, N("pay.usagestatus.dashboard.overdue.suggest2ndlate")), l.a.createElement("button", {
                                        type: "button",
                                        className: "btn_link",
                                        onClick: p
                                    }, N("pay.usagestatus.dashboard.btn.pay")))
                                }
                            }
                            return {
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.overdue.deletenotice",
                                    values: {
                                        datetime: b.endOf("month")
                                    },
                                    components: [l.a.createElement("em", {
                                        key: "0"
                                    })]
                                }))), l.a.createElement("p", {
                                    className: "txt"
                                }, N("pay.usagestatus.dashboard.overdue.debtcollect")), l.a.createElement("button", {
                                    type: "button",
                                    className: "btn_link",
                                    onClick: p
                                }, N("pay.usagestatus.dashboard.btn.pay")))
                            }
                        }
                        if ("OVERDUE" === (null === (t = r.invoiceBefore2) || void 0 === t ? void 0 : t.paymentStatus) && !E) return {
                            text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.overdue.suspended"))), l.a.createElement("p", {
                                className: "txt"
                            }, N("pay.usagestatus.dashboard.overdue.suggest1stlate")), l.a.createElement("button", {
                                type: "button",
                                className: "btn_link",
                                onClick: p
                            }, N("pay.usagestatus.dashboard.btn.pay")))
                        };
                        if ("UNPAID" === (null === (a = r.invoiceBefore1) || void 0 === a ? void 0 : a.paymentStatus) && !E) {
                            if (Y(d.DateTime.local().set({
                                    day: 2
                                }), d.DateTime.local().plus({
                                    month: 1
                                }).startOf("month").minus({
                                    day: 7
                                })).contains(b)) return {
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.renew.bill", {
                                    N: b.minus({
                                        month: 1
                                    }).month
                                }))), l.a.createElement("button", {
                                    type: "button",
                                    className: "btn_link",
                                    onClick: p
                                }, N("pay.usagestatus.dashboard.btn.pay")))
                            };
                            if (Y(d.DateTime.local().plus({
                                    month: 1
                                }).startOf("month").minus({
                                    day: 7
                                }), d.DateTime.local().endOf("month")).contains(b)) return {
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.unpaid.alert"))), l.a.createElement("p", {
                                    className: "txt"
                                }, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.unpaid.overduenotice",
                                    components: [l.a.createElement("em", {
                                        key: "0"
                                    })]
                                })), l.a.createElement("button", {
                                    type: "button",
                                    className: "btn_link",
                                    onClick: p
                                }, N("pay.usagestatus.dashboard.btn.pay")))
                            }
                        }
                        if (b.day === b.endOf("month").day && !E) return {
                            image: "purchase_day",
                            text: l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.renew.tomorrow",
                                components: [l.a.createElement("em", {
                                    key: "0"
                                })]
                            })))
                        };
                        if (1 === b.day) return {
                            image: "purchase_day_today",
                            text: l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.renew.today",
                                components: [l.a.createElement("em", {
                                    key: "0"
                                })]
                            })))
                        };
                        if (g && Y(_.minus({
                                day: 7
                            }), _).contains(b)) {
                            if ("STAY" === g.option) return {
                                image: "change_plan",
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.renew.notice",
                                    values: {
                                        datetime: _.plus({
                                            days: 1
                                        })
                                    },
                                    components: [l.a.createElement("em", {
                                        key: "0"
                                    })]
                                }))), !E && l.a.createElement("button", {
                                    type: "button",
                                    className: "btn_link",
                                    onClick: m
                                }, N("pay.usagestatus.dashboard.btn.viewdetail")))
                            };
                            if ("CHANGE" === g.option) return {
                                image: "change_plan",
                                text: l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                                    className: "msg_tit"
                                }, l.a.createElement("strong", null, l.a.createElement(s.a, {
                                    i18nKey: "pay.usagestatus.dashboard.renew.notice_converted",
                                    values: {
                                        datetime: _.plus({
                                            days: 1
                                        })
                                    },
                                    components: [l.a.createElement("em", {
                                        key: "0"
                                    })]
                                }))), !E && l.a.createElement("button", {
                                    type: "button",
                                    className: "btn_link",
                                    onClick: m
                                }, N("pay.usagestatus.dashboard.btn.viewdetail")))
                            }
                        }
                        return "REPACKAGING" === (null == O ? void 0 : O.planType) ? {
                            text: l.a.createElement("div", {
                                className: "msg_upgrade"
                            }, l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.promotion.title"))), l.a.createElement("p", {
                                className: "txt"
                            }, l.a.createElement(s.a, {
                                i18nKey: "pay.usagestatus.dashboard.promotion.desc",
                                components: [l.a.createElement("em", {
                                    className: "point"
                                })],
                                values: {
                                    datetime: d.DateTime.fromMillis(O.planEndYmd)
                                }
                            }))),
                            image: "promotion"
                        } : Y(v, v.plus({
                            day: 7
                        })).contains(b) ? {
                            image: "welcome",
                            text: l.a.createElement("p", {
                                className: "msg_tit"
                            }, l.a.createElement("strong", null, N("pay.usagestatus.dashboard.welcome", {
                                planName: n.label
                            })))
                        } : {}
                    }(), a = t.image, n = t.text, l.a.createElement(l.a.Fragment, null, l.a.createElement("span", {
                        className: U()("product_img", a)
                    }, l.a.createElement("i", {
                        className: "blind"
                    }, "Lite")), n ? l.a.createElement("div", {
                        className: "msg_upgrade"
                    }, n) : w())
                },
                W = function(e) {
                    var t = e.data,
                        a = e.handleClickUpgrade,
                        n = e.handleClickSwitchToPaid,
                        r = Object(c.a)().t,
                        s = Object(i.e)().data,
                        o = s.region,
                        u = s.partnership;
                    return "kr" === o || u ? null : (null == t ? void 0 : t.product.isTrial) ? l.a.createElement("button", {
                        type: "button",
                        className: "btn_upgrade",
                        onClick: n
                    }, r("pay.usagestatus.dashboard.btn.convert_1")) : (null == t ? void 0 : t.product.isLite) || (null == t ? void 0 : t.product.isBasic) || (null == t ? void 0 : t.product.isFree) ? l.a.createElement("button", {
                        type: "button",
                        className: U()("btn_upgrade", {
                            point: t.product.isFree
                        }),
                        onClick: a
                    }, r("pay.usagestatus.dashboard.btn.upgrade")) : null
                };
            var z = function(e) {
                    var t, a, n = e.data,
                        o = e.handleClickUpgrade,
                        u = e.handleClickSwitchToPaid,
                        m = Object(c.a)().t,
                        p = Object(b.h)(),
                        y = Object(i.e)().data,
                        f = y.partnership,
                        g = y.region,
                        E = y.domainStatusCode !== _.e.WITHDRAW_STANDBY,
                        h = Object(i.e)().ui.view,
                        v = d.DateTime.local().plus({
                            month: 1
                        }).set({
                            day: 1
                        }),
                        N = Object(r.useMemo)((function() {
                            var e, t, a;
                            return n && null !== (a = n.plan.isAnnual ? null === (e = n.product.priceInfo) || void 0 === e ? void 0 : e.yearlyPrice : null === (t = n.product.priceInfo) || void 0 === t ? void 0 : t.monthlyPrice) && void 0 !== a ? a : 0
                        }), [n]),
                        j = !n.product.isTrial && !n.product.isFree && !f;
                    return l.a.createElement("div", {
                        className: "dashboard"
                    }, l.a.createElement("div", {
                        className: "headline"
                    }, l.a.createElement("h4", {
                        className: "prod"
                    }, n.product.label), l.a.createElement("p", {
                        className: "infor"
                    }, !f && function(e, t, a) {
                        if (!e) return null;
                        var n = e.product,
                            r = e.plan;
                        if (n.isTrial) return "kr" === t ? a("pay.usagestatus.dashboard.attr.trial_kr") : "jp" === t ? a("pay.usagestatus.dashboard.attr.trial_jp") : null;
                        return "kr" === t ? a("pay.usagestatus.dashboard.attr.unit_kr", {
                            N: Object(O.a)(l(n, r))
                        }) : "jp" === t ? a("pay.usagestatus.dashboard.attr.unit_jp", {
                            N: Object(O.a)(l(n, r))
                        }) : null;

                        function l(e, t) {
                            if (e.isFree) return 0;
                            if (null == e ? void 0 : e.priceInfo) {
                                var a = e.priceInfo,
                                    n = a.yearlyPrice,
                                    r = a.monthlyPrice;
                                if (t.isAnnual) return n;
                                if (t.isMonthly) return r
                            }
                            return 0
                        }
                    }(n, g, m)), l.a.createElement(B, {
                        data: n
                    }), h !== i.d.SMALL && l.a.createElement(W, {
                        data: n,
                        handleClickUpgrade: o,
                        handleClickSwitchToPaid: u
                    })), l.a.createElement("div", {
                        className: "product_box"
                    }, n && l.a.createElement(H, {
                        data: n,
                        onClickSwitchPaidService: u,
                        onClickUpgrade: o,
                        onClickRenewalOptions: function() {
                            return p.push("/pay/settings#renewal")
                        },
                        onClickPay: function() {
                            return p.push("/pay/billing-history")
                        }
                    }), l.a.createElement("div", {
                        className: "usage"
                    }, j && l.a.createElement("div", {
                        className: "item date"
                    }, l.a.createElement("span", {
                        className: "tit"
                    }, m("pay.usagestatus.purchaseinfo.lbl.nextbill")), l.a.createElement("span", {
                        className: "data"
                    }, l.a.createElement("strong", null, v.toFormat("MM.dd")), "(", P[v.weekday], ")", l.a.createElement("span", {
                        className: "year"
                    }, m("pay.billinghistory.view.yr", {
                        YYYY: v.year
                    })))), j && l.a.createElement("div", {
                        className: "item price"
                    }, l.a.createElement("span", {
                        className: "tit"
                    }, m("pay.usagestatus.purchaseinfo.lbl.estmo")), l.a.createElement("span", {
                        className: "data"
                    }, "jp" === g && "¥", l.a.createElement("strong", null, Object(O.a)(N * (null !== (a = null !== (t = null == n ? void 0 : n.subscription.license) && void 0 !== t ? t : null == n ? void 0 : n.subscription.member) && void 0 !== a ? a : 0))), " ", l.a.createElement("span", {
                        className: "tax"
                    }, m("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_unit_tax")))), l.a.createElement("div", {
                        className: "item user"
                    }, l.a.createElement("span", {
                        className: "tit"
                    }, m("pay.usagestatus.dashboard.lbl.user")), l.a.createElement("span", {
                        className: "data"
                    }, l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.dashboard.lbl.usercount",
                        values: {
                            N: Object(O.a)(n.subscription.member)
                        },
                        components: [l.a.createElement("strong", {
                            key: "0"
                        })]
                    }))), n.subscription.license ? l.a.createElement("div", {
                        className: "item license"
                    }, l.a.createElement("span", {
                        className: "tit"
                    }, m("pay.usagestatus.dashboard.lbl.license")), l.a.createElement("span", {
                        className: "data"
                    }, l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.dashboard.lbl.licensecount",
                        values: {
                            N: Object(O.a)(n.subscription.license)
                        },
                        components: [l.a.createElement("strong", {
                            key: "0"
                        })]
                    })), !f && E && l.a.createElement("button", {
                        type: "button",
                        className: "btn_add",
                        onClick: function() {
                            return p.push("/pay/settings#license")
                        }
                    }, l.a.createElement("i", null, m("pay.settingmanagement.license.page.add")))) : n.subscription.maxMember ? l.a.createElement("div", {
                        className: "item"
                    }, l.a.createElement("span", {
                        className: "tit"
                    }, m("pay.usagestatus.dashboard.lbl.maxuser")), l.a.createElement("span", {
                        className: "data"
                    }, l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.dashboard.lbl.usercount",
                        values: {
                            N: Object(O.a)(n.subscription.maxMember)
                        },
                        components: [l.a.createElement("strong", {
                            key: "0"
                        })]
                    }))) : null)))
                },
                q = function() {
                    var e = Object(c.a)().t,
                        t = Object(b.h)(),
                        a = Object(i.e)().data.domainStatusCode !== _.e.WITHDRAW_STANDBY;
                    return l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, l.a.createElement("div", {
                        className: "lw_tr"
                    }, l.a.createElement("div", {
                        className: "lw_td empty"
                    }, l.a.createElement("strong", {
                        className: "hero"
                    }, e("pay.usage-status.options.none.tit")), a && l.a.createElement(l.a.Fragment, null, l.a.createElement("p", {
                        className: "description"
                    }, e("pay.usage-status.options.none.desc")), l.a.createElement("span", {
                        className: "illust"
                    }), l.a.createElement(j.a, {
                        className: "link",
                        onClick: function() {
                            return t.push("/pay/options")
                        }
                    }, e("pay.usage-status.options.none.link"))))))
                },
                V = a(141),
                $ = a(1705),
                Q = a(1701);

            function J(e) {
                return (J = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function X(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != J(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != J(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == J(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var Z = function(e) {
                    var t = e.data,
                        a = e.detailOptions,
                        n = Object(c.a)().t,
                        r = Object(b.h)(),
                        s = Object(i.e)().data,
                        o = s.optionProducts,
                        u = s.region,
                        m = s.domainStatusCode,
                        p = _.e.WITHDRAW_STANDBY !== m,
                        y = Object(L.c)((function() {
                            return V.f.getSharedContactsCount()
                        }), [], {
                            default: 0
                        });
                    return l.a.createElement(l.a.Fragment, null, l.a.createElement("h4", {
                        className: "sub_title"
                    }, n("usagestatus.option.title")), "jp" === u && p && l.a.createElement("button", {
                        type: "button",
                        className: "btn_plan_order",
                        onClick: function() {
                            return r.push("/pay/options")
                        }
                    }, n("pay.usage-status.options.request")), l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, l.a.createElement("div", {
                        className: "lw_tr thead"
                    }, l.a.createElement("div", {
                        className: "lw_th plan_name"
                    }, n("pay.usage-status.options.name")), l.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.usage-status.options.detail")), "jp" === u && l.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.usage-status.options.price")), l.a.createElement("div", {
                        className: "lw_th"
                    }, n("pay.usage-status.options.request-date")), "jp" === u && p && l.a.createElement("div", {
                        className: "lw_th manage"
                    }, l.a.createElement("span", {
                        className: "blind"
                    }))), null == a ? void 0 : a.map((function(e, a) {
                        var c, s, i = S.d[e.optionProductId],
                            m = e.optionProductId === w.a.OLD_SHARED_STORAGE ? function(e, t) {
                                var a = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                                    n = D(e, "byte", t),
                                    r = n.size,
                                    l = n.unit,
                                    c = Number.isInteger(r) ? 0 : 1;
                                return r.toFixed(c) + (a ? l : "")
                            }(t.shareStorage.addItemQuota) : null !== (s = S.e[e.subOptionId]) && void 0 !== s ? s : "-",
                            b = (c = {}, X(c, w.a.SHARED_STORAGE, n("pay.usage-status.options.storage.tooltip")), X(c, w.a.BUSINESS_CONTACT, n("pay.usage-status.options.contacts.tooltip")), c)[e.optionProductId];
                        return l.a.createElement("div", {
                            className: "lw_tr",
                            key: a
                        }, l.a.createElement("div", {
                            className: "lw_td plan_name"
                        }, i, b && l.a.createElement($.a, null, b)), l.a.createElement("div", {
                            className: "lw_td"
                        }, m, e.optionProductId === w.a.BUSINESS_CONTACT && !R(e.subOptionId) && M(e.serviceInfo.contactMemberCount, y) && l.a.createElement(Q.a, {
                            className: "fail",
                            useCloseButton: !0
                        }, l.a.createElement("p", {
                            className: "msg"
                        }, n("pay.usage-status.option.contact.warning")), l.a.createElement(j.a, {
                            onClick: function() {
                                return r.push("/pay/options")
                            }
                        }, n("pay.usage-status.option.request-more"))), e.optionProductId === w.a.SHARED_STORAGE && !R(e.subOptionId) && M(t.shareStorage.totalQuota, t.shareStorage.usedQuota) && l.a.createElement(Q.a, {
                            className: "fail",
                            useCloseButton: !0
                        }, l.a.createElement("p", {
                            className: "msg"
                        }, n("pay.usage-status.option.shared-storage.warning")), l.a.createElement(j.a, {
                            onClick: function() {
                                return r.push("/pay/options")
                            }
                        }, n("pay.usage-status.option.request-more")))), "jp" === u && l.a.createElement("div", {
                            className: "lw_td"
                        }, "¥ ", t.product.isTrial ? 0 : Object(O.a)(t.plan.isAnnual ? e.priceInfo.yearlyPrice : e.priceInfo.monthlyPrice)), l.a.createElement("div", {
                            className: "lw_td"
                        }, n("pay.datetime.format", {
                            datetime: d.DateTime.fromMillis(o[a].startYmdt)
                        })), "jp" === u && p && l.a.createElement("div", {
                            className: "lw_td manage"
                        }, l.a.createElement("button", {
                            type: "button",
                            className: "btn_modify",
                            onClick: function() {
                                return r.push("/pay/options")
                            }
                        }, n("pay.usage-status.options.modify"))))
                    }))))
                },
                ee = function(e) {
                    var t = e.data,
                        a = Object(i.e)().data,
                        n = a.optionProducts,
                        c = a.region,
                        s = Object(L.c)((function() {
                            return Promise.all(n.map((function(e) {
                                var t = e.optionProductId,
                                    a = e.subOptionId;
                                return f.c.getOptionProductDetail(t, a).then((function(e) {
                                    return e.data
                                }))
                            })))
                        })),
                        o = Object(r.useMemo)((function() {
                            var e = [];
                            return s && s.length > 0 ? t && e.push(l.a.createElement(Z, {
                                data: t,
                                detailOptions: s
                            })) : "kr" !== c && e.push(l.a.createElement(q, null)), e
                        }), [s, t, c]);
                    return 0 === o.length ? null : l.a.createElement("div", {
                        className: "status_data"
                    }, o)
                },
                te = a(37),
                ae = o.a.GUIDE_DOCS_URL,
                ne = function(e) {
                    var t = e.i18nKey,
                        a = e.link,
                        n = e.linkToPopup,
                        r = Object(b.h)(),
                        c = Object(h.b)();
                    return l.a.createElement("p", {
                        className: "tx_infor tx_foot"
                    }, l.a.createElement(s.a, {
                        i18nKey: t,
                        components: [l.a.createElement(j.a, {
                            key: "0",
                            className: "link",
                            onClick: Object(te.a)((function() {
                                n ? c.open(a) : r.push(a)
                            }))
                        })]
                    }))
                },
                re = function() {
                    var e = Object(i.e)().data,
                        t = e.partnership,
                        a = e.region,
                        n = e.domainStatusCode,
                        r = _.e.WITHDRAW_STANDBY === n;
                    if (t) {
                        if ("kr" === a) return l.a.createElement(ne, {
                            i18nKey: "pay.usagestatus.purchaseinfo.bottomtxt.partner_kr",
                            link: "/partners"
                        });
                        if ("jp" === a && !r) return l.a.createElement(ne, {
                            i18nKey: "pay.usagestatus.purchaseinfo.bottomtxt.partner_jp",
                            link: "/partners"
                        })
                    } else if ("kr" === a) return l.a.createElement(ne, {
                        i18nKey: "pay.usagestatus.purchaseinfo.bottomtxt.od_kr",
                        link: "".concat(ae, "/adm-blstatus-detail"),
                        linkToPopup: !0
                    });
                    return null
                },
                le = a(2171),
                ce = a(2104),
                se = a(2172),
                oe = a(1771),
                ie = a(1996),
                ue = "switch-to-paid";

            function me() {
                var e = Object(c.a)().t,
                    t = Object(i.e)().ui.view,
                    a = Object(i.e)().data.product,
                    n = {
                        product: a.toPaid()
                    },
                    r = Object(ie.f)([{
                        render: l.a.createElement(se.a, null),
                        title: e("pay.upgrade.step.select_plan.tit")
                    }, {
                        render: l.a.createElement(ce.b, {
                            confirmLabel: a.isFree ? void 0 : e("pay.upgrade.pgtit_trialtopaid")
                        }),
                        title: e("pay.upgrade.step.confirm_info.tit")
                    }, {
                        render: l.a.createElement(le.a, null)
                    }], 0, n);
                return l.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: e("gnb.purchase")
                    }, {
                        label: e("pay.usagestatus.pgtit")
                    }]
                }, l.a.createElement(u.b, {
                    className: "upgrade",
                    bodyClassName: t === i.d.SMALL ? "m_type" : "",
                    title: e("pay.upgrade.pgtit_trialtopaid"),
                    guide: "/"
                }, l.a.createElement(oe.a.Provider, {
                    value: r
                }, r.current.render)))
            }

            function pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, s = [],
                            o = !0,
                            i = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (s.push(n.value), s.length !== t); o = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return de(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? de(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function de(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var ye = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function s(e) {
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
                            }))).then(c, s)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                },
                be = function(e) {
                    var t = d.DateTime.local().minus({
                        month: e
                    });
                    return {
                        year: t.year,
                        month: t.month
                    }
                };

            function fe() {
                var e = this,
                    t = Object(c.a)().t,
                    a = Object(b.h)(),
                    n = Object(h.b)(),
                    o = Object(v.a)(),
                    m = Object(i.e)(),
                    p = m.data.region,
                    _ = m.ui.view,
                    O = Object(N.a)(),
                    j = pe(Object(r.useState)(), 2),
                    k = j[0],
                    C = j[1],
                    x = pe(Object(r.useState)(!1), 2),
                    P = x[0],
                    M = x[1];
                Object(g.b)({
                    data: null == k ? void 0 : k.tempNow,
                    onApply: function(e) {
                        return e && C((function(t) {
                            return t ? Object.assign(Object.assign({}, t), {
                                tempNow: e
                            }) : t
                        }))
                    }
                });
                var R = {
                    UPGRADING: l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.dashboard.upgrade.alert.upgrade"
                    }),
                    DOMAIN_OWNERSHIP: l.a.createElement(s.a, {
                        i18nKey: "pay.usagestatus.dashboard.upgrade.alert.domain"
                    }),
                    RECOVERY: l.a.createElement(s.a, {
                        i18nKey: "kr" === I ? "pay.usagestatus.dashboard.upgrade.alert.withdrawal_new" : "pay.usagestatus.dashboard.upgrade.alert.withdrawal"
                    }),
                    UNKNOWN: l.a.createElement(s.a, {
                        i18nKey: "default.error.msg2"
                    })
                };
                Object(r.useEffect)((function() {
                    Promise.all([f.c.getSubscription(), f.c.getSharedStorage()]).then((function(e) {
                        C(function(e, t) {
                            var a = A(e, 2),
                                n = a[0].data,
                                r = a[1].data,
                                l = n.productId,
                                c = n.plan,
                                s = new w.c(l),
                                o = s.isFree,
                                i = s.isLite,
                                u = s.isBasic,
                                m = s.isPremium,
                                p = s.isTrial;
                            return {
                                product: {
                                    isFree: o,
                                    isLite: i,
                                    isBasic: u,
                                    isPremium: m,
                                    isStandard: s.isStandard,
                                    isAdvanced: s.isAdvanced,
                                    isTrial: p,
                                    isNonChargeable: s.isNonChargeable,
                                    label: Object(S.c)(t)[s.code]
                                },
                                plan: {
                                    isAnnual: [f.b.ANNUAL, f.b.ANNUAL_LICENSE, f.b.ANNUAL_PREPAY_LICENSE].includes(c),
                                    isMonthly: c === f.b.MONTHLY
                                },
                                subscription: n,
                                shareStorage: r,
                                isPartner: 0 !== n.partnerId,
                                tempNow: d.DateTime.local().toFormat("yyyy-MM-dd")
                            }
                        }(e, p))
                    }))
                }), []), Object(r.useEffect)((function() {
                    k && ye(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, f.c.getProduct(k.subscription.productId).then((function(e) {
                                        var t = e.data;
                                        C((function(e) {
                                            return e && Object.assign(Object.assign({}, e), {
                                                product: Object.assign(Object.assign({}, e.product), t)
                                            })
                                        }))
                                    }));
                                case 2:
                                    if (k.isPartner) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.next = 5, Promise.all([f.c.getInvoice(be(1)), f.c.getInvoice(be(2)), f.c.getInvoice(be(3))]).then((function(e) {
                                        var t = pe(e, 3),
                                            a = t[0].data,
                                            n = t[1].data,
                                            r = t[2].data;
                                        C((function(e) {
                                            return e && Object.assign(Object.assign({}, e), {
                                                invoiceBefore1: a,
                                                invoiceBefore2: n,
                                                invoiceBefore3: r
                                            })
                                        }))
                                    }));
                                case 5:
                                    M(!0);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }), [null == k ? void 0 : k.subscription.productId, null == k ? void 0 : k.isPartner]);
                var D = function() {
                        (null == k ? void 0 : k.product.isNonChargeable) ? a.push("/upgrade/upgrade"): a.push("/pay/upgrade")
                    },
                    B = function() {
                        return ye(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, T();
                                    case 3:
                                        y.isMobile ? (n.open("".concat(window.location.pathname, "#").concat(ue)), o()) : a.push("#".concat(ue)), e.next = 9;
                                        break;
                                    case 6:
                                        e.prev = 6, e.t0 = e.catch(0), Object(E.c)({
                                            title: null !== (t = R[e.t0.message]) && void 0 !== t ? t : R.UNKNOWN,
                                            onConfirm: E.c.close
                                        });
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 6]
                            ])
                        })))
                    };
                return l.a.createElement(u.b, {
                    className: "upgrade",
                    title: t("pay.usagestatus.pgtit"),
                    guide: O ? "/adm-blstatus-qm" : void 0,
                    titleTask: _ === i.d.SMALL && l.a.createElement(W, {
                        data: k,
                        handleClickSwitchToPaid: B,
                        handleClickUpgrade: D
                    })
                }, k && P && l.a.createElement(l.a.Fragment, null, l.a.createElement(z, {
                    data: k,
                    handleClickSwitchToPaid: B,
                    handleClickUpgrade: D
                }), l.a.createElement(ee, {
                    data: k
                }), l.a.createElement(re, null)))
            }

            function ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, s = [],
                            o = !0,
                            i = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (s.push(n.value), s.length !== t); o = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return s
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ee(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Ee(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function he() {
                var e = Object(c.a)().t,
                    t = Object(i.e)().data.product;
                return ge(Object(p.a)(), 1)[0].value === ue ? l.a.createElement(me, null) : l.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: t.isNonChargeable ? e("gnb.upgrade") : e("gnb.purchase")
                    }]
                }, l.a.createElement(fe, null))
            }

            function ve() {
                return Object(i.e)().data.canUseRepackagingProduct ? l.a.createElement(he, null) : l.a.createElement(Ne, null)
            }

            function Ne() {
                var e = Object(c.a)().t,
                    t = Object(i.e)().data,
                    a = t.product,
                    n = t.connectionInfos;
                return l.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: a.isNonChargeable ? e("gnb.upgrade") : e("gnb.purchase")
                    }]
                }, n.ncp.connected ? l.a.createElement(m.a, {
                    pageTitle: e("pay.usagestatus.pgtit"),
                    title: e("pay.move.ncp.notsupport"),
                    description: e("pay.move.ncp_console.msg"),
                    linkLabel: e("pay.move.ncp_console.btn"),
                    linkUrl: "".concat(o.a.NCP_CONSOLE_URL, "/naverWorks/myProduct"),
                    loadingContent: l.a.createElement(s.a, {
                        i18nKey: "pay.move.ncp_console.loading"
                    })
                }) : l.a.createElement(fe, null))
            }
        }
    }
]);
//# sourceMappingURL=1198.9035508c341835244e86.js.map