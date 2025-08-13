(window.webpackJsonp = window.webpackJsonp || []).push([
    [1244], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var a = n(0),
                r = n(7),
                o = n.n(r);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var a = null;
                return "object" !== c(t) || null === t || Object.entries(t).forEach((function(r) {
                    var o = i(r, 2),
                        l = o[0],
                        m = o[1];
                    n(e[l], m) || (a = null != a ? a : {}, "object" === c(e[l]) && "object" === c(m) ? a[l] = u(e[l], t[l], n) : a[l] = m)
                })), a
            }

            function m(e) {
                return (m = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var f = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(a.useState)(e),
                    r = s(n, 2),
                    i = r[0],
                    l = r[1],
                    c = Object(a.useState)(f),
                    d = s(c, 2),
                    b = d[0],
                    p = d[1];
                Object(a.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== m(e) || "object" !== m(i) ? e === i ? void p(f) : void p({
                            added: e,
                            removed: i
                        }) : void p({
                            added: u(i, e, t),
                            removed: u(e, i, t)
                        });
                        l(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), p(f)
                };
                return [b, v, i]
            }
        },
        1978: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return v
            })), n.d(t, "a", (function() {
                return y
            })), n.d(t, "d", (function() {
                return h
            })), n.d(t, "c", (function() {
                return g
            }));
            var a = n(0),
                r = n(10),
                o = n(7),
                i = n.n(o),
                l = n(140),
                c = n(141),
                u = n(110),
                m = n(44),
                s = n(15),
                d = n(175),
                f = n(84),
                b = n(1697),
                p = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function i(e) {
                            try {
                                c(a.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                c(a.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, l)
                        }
                        c((a = a.apply(e, t || [])).next())
                    }))
                };

            function v(e) {
                return i.a.isString(e) ? l.DateTime.fromFormat(e, "yyyyLLdd").toFormat("yyyy.LL.dd") : null
            }
            var y = function(e, t) {
                    return p(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                        return regeneratorRuntime.wrap((function(n) {
                            for (;;) switch (n.prev = n.next) {
                                case 0:
                                    return n.next = 2, Object(m.a)((function(e, t) {
                                        return {
                                            title: r.a.t("mmbr.permanently_deletemmbr.lyr.tit"),
                                            description: r.a.t("mmbr.permanently_deletemmbr.lyr.desc"),
                                            confirmLabel: r.a.t("common.yes"),
                                            cancelLabel: r.a.t("common.no"),
                                            onCancel: t,
                                            onConfirm: e
                                        }
                                    }));
                                case 2:
                                    return n.prev = 2, d.a.show(), n.next = 6, c.f.deleteUserInfo(e);
                                case 6:
                                    return null == t || t(), n.next = 9, Object(m.c)((function(e) {
                                        return {
                                            title: r.a.t("mmbr.permanently_deletemmbr.lyr2.tit"),
                                            description: r.a.t("mmbr.permanently_deletemmbr.lyr2.desc"),
                                            onConfirm: e
                                        }
                                    }));
                                case 9:
                                    Object(b.a)(r.a.t("mmbr.toast.permanentlydelete.complete"));
                                case 10:
                                    return n.prev = 10, d.a.hide(), n.finish(10);
                                case 13:
                                case "end":
                                    return n.stop()
                            }
                        }), n, null, [
                            [2, , 10, 13]
                        ])
                    })))
                },
                h = function() {
                    var e = Object(f.b)(),
                        t = Object(s.e)().data,
                        n = t.domainSyncConfig.ssoUse,
                        r = t.userIdNo,
                        o = t.tenantId,
                        i = t.domainId,
                        l = t.partnerDomainId,
                        c = "Y" === Object(s.e)().data["WORKS-partnerAccess"];
                    return Object(a.useMemo)((function() {
                        return {
                            open: function(t, a, m) {
                                var s = t.userId,
                                    d = void 0 === s ? r : s,
                                    f = Object(u.b)({
                                        ssoUse: n
                                    });
                                if (f) {
                                    var b = "".concat(window.location.origin, "/assets/self-close.html"),
                                        p = "".concat(f, "?usage=admin&targetUserTenantId=").concat(o, "&targetUserDomainId=").concat(i, "&targetUserIdNo=").concat(d).concat(c && l ? "&partnerDomainId=".concat(l) : "", "&accessUrl=").concat(encodeURI(b));
                                    return e.open(p, a, m)
                                }
                            },
                            close: e.close
                        }
                    }), [i, c, l, e, n, o, r])
                },
                g = function(e) {
                    switch (e) {
                        case "parent":
                            return r.a.t("mmbr.mmbrinfo.relation.opn.parent");
                        case "child":
                            return r.a.t("mmbr.mmbrinfo.relation.opn.child");
                        default:
                            return e
                    }
                }
        },
        2185: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                o = n(214),
                i = n(21),
                l = n.n(i),
                c = n(7),
                u = n(12),
                m = n.n(u),
                s = n(139),
                d = n(1692),
                f = n(1946),
                b = n(46),
                p = n(1731),
                v = n(141),
                y = n(215),
                h = n(1694),
                g = n(28),
                E = n(1757),
                N = n(1696),
                O = n(1703),
                I = n(44),
                j = n(1702),
                x = n(15),
                w = n(25),
                C = n(144),
                k = n(1963),
                S = n(1774),
                _ = n(175),
                A = n(216),
                U = n(1697),
                D = n(1698),
                R = n(1732),
                z = n(1730),
                P = n(1950),
                M = n(2e3),
                T = n(1978),
                F = n(140),
                q = n(1758);

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var K = function(e) {
                var t = e.data,
                    n = e.onClose,
                    i = Object(s.a)().t,
                    l = Object(x.e)().data.languageTimeZone,
                    c = L(Object(a.useState)("RESERVATION"), 2),
                    u = c[0],
                    m = c[1],
                    d = L(Object(a.useState)(t.activationDate), 2),
                    f = d[0],
                    b = d[1],
                    p = F.DateTime.local({
                        zone: l.timeZone
                    }).plus({
                        day: 1
                    }).toFormat("yyyy.MM.dd");
                return r.a.createElement(h.a, null, r.a.createElement(y.a, {
                    className: "ly_common ly_page ly_account_activation"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, i("mmbr.modify.activate.layer.title")), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return n()
                    }
                }, i("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        n("AUTO" === u ? {
                            activationDate: void 0
                        } : {
                            activationDate: f
                        })
                    }
                }, i("common.save"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("p", {
                    className: "txt"
                }, i("mmbr.modify.activate.layer.desc")), r.a.createElement("ul", {
                    className: "activation_option"
                }, r.a.createElement("li", null, r.a.createElement(o.m, {
                    label: i("mmbr.mmbrinfo.activatenow.title"),
                    name: "activation_type",
                    checked: "AUTO" === u,
                    onChange: function() {
                        return m("AUTO")
                    }
                })), r.a.createElement("li", null, r.a.createElement(o.m, {
                    label: i("mmbr.mmbrinfo.activatelater.title"),
                    name: "activation_type",
                    checked: "RESERVATION" === u,
                    onChange: function() {
                        return m("RESERVATION")
                    }
                }), r.a.createElement(q.a, {
                    style: {},
                    value: null != f ? f : "",
                    format: "yyyy.MM.dd",
                    onChange: function(e) {
                        return b(e)
                    },
                    placeholder: i("mmbr.mmbrinfo.plhd.since"),
                    minValue: p,
                    showTodayButton: !1,
                    timezone: l.timeZone
                })))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return n()
                    }
                }, i("common.close"))))
            };

            function Z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var V = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        i = Object(s.a)().t,
                        l = Object(x.e)().data.languageTimeZone,
                        c = Z(Object(a.useState)(!1), 2),
                        u = c[0],
                        m = c[1],
                        d = Object(a.useMemo)((function() {
                            return t ? function(e) {
                                var t = F.DateTime.fromFormat(e, "yyyy-MM-dd");
                                return t.isValid ? t : F.DateTime.local()
                            }(t) : F.DateTime.local({
                                zone: l.timeZone
                            })
                        }), [t, l.timeZone]);
                    return r.a.createElement(r.a.Fragment, null, u && r.a.createElement(K, {
                        data: {
                            activationDate: d.toFormat("yyyy.MM.dd")
                        },
                        onClose: function(e) {
                            if (e) {
                                var t = e.activationDate;
                                t ? n(function(e) {
                                    return F.DateTime.fromFormat(e, "yyyy.MM.dd").toFormat("yyyy-MM-dd")
                                }(t)) : n()
                            }
                            m(!1)
                        }
                    }), r.a.createElement("div", {
                        className: "field txtbox"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, i("mmbr.mmbrinfo.activate.title")), r.a.createElement("div", {
                        className: "box justify"
                    }, r.a.createElement("span", {
                        className: "value_text none_ellipsis"
                    }, r.a.createElement("span", {
                        className: "point"
                    }, i("mmbr.modify.activate.desc", {
                        datetime: d
                    }))), r.a.createElement("div", {
                        className: "aside"
                    }, r.a.createElement(o.d, {
                        label: i("mmbr.modify.change"),
                        onClick: function() {
                            return m(!0)
                        },
                        size: "small",
                        color: "blue"
                    })))))
                },
                W = n(2024),
                Y = n(2025),
                H = n(2064),
                J = n(2026);

            function G(e) {
                var t = e.value,
                    n = e.disabled,
                    a = e.onChange,
                    o = Object(s.a)().t;
                return r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, o("mmbr.mmbrinfo.required")), o("mmbr.mmbrinfo.lbl.extkey")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: o("mmbr.mmbrinfo.lbl.extkey"),
                    value: t,
                    disabled: n,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        a(t.value)
                    }
                })))
            }
            G.propTypes = {
                value: m.a.string,
                disabled: m.a.bool,
                onChange: m.a.func
            }, G.defaultProps = {
                disabled: !1
            };
            var Q = n(2027),
                X = n(2028),
                ee = n(2029),
                te = n(2030),
                ne = n(2031),
                ae = n(2061),
                re = n(2065),
                oe = n(2032),
                ie = n(2062),
                le = n(2033),
                ce = n(1764);

            function ue(e) {
                return (ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var me = ["key"];

            function se(e, t) {
                if (null == e) return {};
                var n, a, r = function(e, t) {
                    if (null == e) return {};
                    var n = {};
                    for (var a in e)
                        if ({}.hasOwnProperty.call(e, a)) {
                            if (-1 !== t.indexOf(a)) continue;
                            n[a] = e[a]
                        } return n
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    for (a = 0; a < o.length; a++) n = o[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                }
                return r
            }

            function de(e, t, n, a, r, o, i) {
                try {
                    var l = e[o](i),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(a, r)
            }

            function fe(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function i(e) {
                            de(o, a, r, i, l, "next", e)
                        }

                        function l(e) {
                            de(o, a, r, i, l, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function be(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function pe(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? be(Object(n), !0).forEach((function(t) {
                        ve(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : be(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ve(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ue(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != ue(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ue(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ye(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return he(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? he(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ge(e) {
                var t, n, i = e.user,
                    u = e.needsAlertEditBanner,
                    m = void 0 !== u && u,
                    q = e.onClose,
                    L = e.onClickChangeId,
                    B = e.onNeedReloadUser,
                    K = Object(s.a)().t,
                    Z = Object(z.b)().isBlocked,
                    $ = Object(x.e)().data,
                    ue = $.isMultiDomain,
                    de = $.tenantDomainList,
                    be = $.services,
                    ve = $.domain,
                    he = $.domainId,
                    ge = $.domainSyncConfig.ssoUse,
                    Ee = $.verticalCode,
                    Ne = Object(P.a)().isRequired,
                    Oe = Object(A.c)((function() {
                        return v.f.getCustomFieldConfigs().then((function(e) {
                            return e.data.customInfo
                        }))
                    }), []),
                    Ie = Object(N.c)(),
                    je = Object(T.d)(),
                    xe = ye(Object(a.useState)(), 2),
                    we = xe[0],
                    Ce = xe[1],
                    ke = ye(Object(a.useState)(), 2),
                    Se = ke[0],
                    _e = ke[1],
                    Ae = Object(a.useRef)(!1),
                    Ue = function(e, t) {
                        return Object(I.c)((function(n, a) {
                            return {
                                type: "alert",
                                title: e,
                                description: t,
                                onConfirm: a
                            }
                        }))
                    },
                    De = Object(E.a)(pe(pe({
                        nickName: "",
                        workPhone: "",
                        messenger: {
                            content: "",
                            customType: "",
                            type: ""
                        },
                        birthday: {
                            calendarType: "S",
                            content: ""
                        },
                        mobilePhone: "",
                        mobilePhoneCountryCode: "ko_KR" === w.a ? "+82" : "+81",
                        hiredDate: "",
                        location: "",
                        task: "",
                        activationDate: "",
                        employeeNumber: ""
                    }, Object(c.omit)(i, "levelId")), {}, {
                        organizations: i.organizations.map((function(e) {
                            return pe(pe({}, e), {}, {
                                accountId: e.accountId || "",
                                temporal: !e.accountId
                            })
                        })),
                        custom: {}
                    })),
                    Re = ye(Object(j.a)(De.value), 2),
                    ze = Re[0],
                    Pe = Re[1],
                    Me = !(!ze.added && !ze.removed);
                Object(a.useEffect)((function() {
                    De.update({
                        aliasEmails: i.aliasEmails
                    }), Pe(pe(pe({}, De.value), {}, {
                        aliasEmails: i.aliasEmails
                    }))
                }), [i.aliasEmails]), Object(a.useEffect)((function() {
                    var e = Object(J.a)(i.custom, Oe);
                    De.update(pe(pe({}, Object(c.omit)(i, "levelId")), {}, {
                        custom: e
                    })), Pe(pe(pe(pe({}, De.value), i), {}, {
                        custom: e
                    }))
                }), [i, Oe]), Object(a.useEffect)((function() {
                    we || Te()
                }), [we]), Object(a.useEffect)((function() {
                    void 0 === Se && b.h.getHasAdminAuth(i.id).then((function(e) {
                        return _e(e)
                    }))
                }), [we]);
                var Te = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, p.b.getModifyingPasswordDate(i.id);
                                    case 2:
                                        t = e.sent, Ce(t);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Fe = Object(a.useRef)(null),
                    qe = Object(a.useMemo)((function() {
                        return i.organizations.find((function(e) {
                            return e.represent
                        })).accountId
                    }), [i]),
                    Le = Object(a.useMemo)((function() {
                        return de.filter((function(e) {
                            return e.domainId !== he
                        }))
                    }), [de, he]),
                    Be = Object(a.useMemo)((function() {
                        return Le.filter((function(e) {
                            var t = e.domainId;
                            return De.value.organizations.every((function(e) {
                                return "".concat(e.domainId) !== t
                            }))
                        }))
                    }), [De.value.organizations, Le]),
                    Ke = Object(a.useMemo)((function() {
                        return function(e) {
                            var t = de.find((function(t) {
                                return t.domainId === "".concat(e)
                            }));
                            return null == t ? void 0 : t.companyName
                        }
                    }), [de]),
                    Ze = Object(a.useMemo)((function() {
                        return De.value.organizations.find((function(e) {
                            return e.represent
                        }))
                    }), [De.value.organizations]),
                    $e = (null == Ze ? void 0 : Ze.domainId) && "".concat(Ze.domainId, "/positions"),
                    Ve = Object(f.a)($e, (function() {
                        return v.f.getPositions({
                            domainId: Ze.domainId
                        }).then((function(e) {
                            return e.data
                        }))
                    })).data,
                    We = Object(a.useMemo)((function() {
                        return De.value.organizations.filter((function(e) {
                            return !e.represent
                        }))
                    }), [De.value.organizations]),
                    Ye = We.map((function(e) {
                        return e.domainId
                    })).join("&"),
                    He = null != Ye ? Ye : "".concat(Ye, "/positions"),
                    Je = Object(f.a)(He, (function() {
                        return Promise.all(We.map((function(e) {
                            var t = e.domainId;
                            return v.f.getPositions({
                                domainId: t
                            }).then((function(e) {
                                return e.data
                            }))
                        })))
                    })).data,
                    Ge = Object(a.useRef)(Je);
                Object(a.useEffect)((function() {
                    Je && (Ge.current = Je)
                }), [Je]);
                var Qe = Object(a.useMemo)((function() {
                        return function(e) {
                            var t;
                            return null === (t = de.find((function(t) {
                                return Number(t.domainId) === Number(e)
                            }))) || void 0 === t ? void 0 : t.domain
                        }
                    }), [de]),
                    Xe = Object(a.useMemo)((function() {
                        return !!i.activationDate && (e = i.activationDate, F.DateTime.fromFormat(e, "yyyy-MM-dd").startOf("day").diffNow().as("day") > 0);
                        var e
                    }), [i.activationDate]),
                    et = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!Me) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(D.a)();
                                    case 3:
                                        q(Ae.current);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    tt = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            var t, n, a, r, o, l, c, u, m, s;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ((De.value.name.lastName || "").trim() || (De.value.name.firstName || "").trim()) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Ue(K("mmbr.mmbrinfo.ertxt.name.nofirstlast"));
                                    case 3:
                                        if (!((null === (t = De.value.privateEmail) || void 0 === t ? void 0 : t.length) > 255)) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 6, Ue(K("mmbr.mmbrinfo.ertxt.personalemail.invalid"));
                                    case 6:
                                        return n = It(De.value.custom), a = n.valid, r = n.errorData, e.prev = 7, _.a.show(), delete(o = pe(pe({}, De.value), {}, {
                                            organizations: De.value.organizations.map((function(e) {
                                                return pe(pe({}, e), {}, {
                                                    orgUnits: e.orgUnits.filter((function(e, t, n) {
                                                        var a = e.id;
                                                        return n.findIndex((function(e) {
                                                            return e.id === a
                                                        })) === t
                                                    }))
                                                })
                                            })),
                                            aliasEmails: De.value.aliasEmails.filter((function(e) {
                                                return e.split("@")[0].length > 0
                                            })),
                                            relations: De.value.relations.filter((function(e) {
                                                var t = e.name,
                                                    n = e.userId;
                                                return !!t && !!n
                                            })).map((function(e) {
                                                e.key;
                                                return se(e, me)
                                            })),
                                            custom: Object(J.b)(De.value.custom, Oe)
                                        })).photoUrl, e.next = 13, Ie({
                                            method: "put",
                                            url: "/contact/adminapi/v1/users/".concat(i.id),
                                            data: o
                                        });
                                    case 13:
                                        Object(U.a)(K("mmbr.edit.toast.success")), q(!0), e.next = 24;
                                        break;
                                    case 17:
                                        if (e.prev = 17, e.t0 = e.catch(7), u = null !== (l = null === e.t0 || void 0 === e.t0 || null === (c = e.t0.response) || void 0 === c ? void 0 : c.data) && void 0 !== l ? l : {}, m = u.code, null == (s = u.message) || !s.includes("custom") || a) {
                                            e.next = 23;
                                            break
                                        }
                                        return Ue(Object(J.d)(r)), e.abrupt("return");
                                    case 23:
                                        Object(I.c)(Object(ce.c)({
                                            code: m,
                                            message: s
                                        }, K, De.value));
                                    case 24:
                                        return e.prev = 24, _.a.hide(), e.finish(24);
                                    case 27:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [7, 17, 24, 27]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    nt = function() {
                        var e = fe(regeneratorRuntime.mark((function e(t, n) {
                            var a, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Ie({
                                            method: "post",
                                            url: "/contact/adminapi/v1/users/photo-upload",
                                            data: Object(R.a)(t)
                                        });
                                    case 2:
                                        a = e.sent, r = a.data, De.update({
                                            photoUrl: n,
                                            photoPath: r.path,
                                            photoExistence: !0,
                                            deletedPhoto: !1
                                        });
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    at = function() {
                        return Object(I.c)((function(e, t) {
                            return {
                                type: "alert",
                                title: K("mmbr.modify.alert.idPwOperationadmin"),
                                onConfirm: e,
                                onCancel: t
                            }
                        }))
                    },
                    rt = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, at();
                                    case 2:
                                        je.open({
                                            userId: i.id
                                        }, "_blank", "width=500,height=750").onClose((function() {
                                            return Te()
                                        })), Ae.current = !0;
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ot = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, at();
                                    case 2:
                                        if (Ae.current = !0, e.prev = 3, _.a.show(), !Se) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 8, b.h.setHasAdminAuth(i.id, !1);
                                    case 8:
                                        _e(!1), Object(U.a)(K("mmbr.modify.operationAdmin.toast.remove")), e.next = 16;
                                        break;
                                    case 12:
                                        return e.next = 14, b.h.setHasAdminAuth(i.id, !0);
                                    case 14:
                                        _e(!0), Object(U.a)(K("mmbr.modify.operationAdmin.toast.set"));
                                    case 16:
                                        return e.prev = 16, _.a.hide(), e.finish(16);
                                    case 19:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [3, , 16, 19]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    it = function(e, t) {
                        return function(n) {
                            var a = De.value.organizations.map((function(a) {
                                if (a.domainId !== e) return a;
                                var r = a.orgUnits.map((function(e, a) {
                                    return t !== a ? e : n
                                }));
                                return pe(pe({}, a), {}, {
                                    orgUnits: r
                                })
                            }));
                            De.update({
                                organizations: a
                            })
                        }
                    },
                    lt = function(e, t) {
                        return function() {
                            var n = De.value.organizations.map((function(n) {
                                if (n.domainId !== e) return n;
                                var a = n.orgUnits.map((function(e, n) {
                                    return pe(pe({}, e), {}, {
                                        represent: t === n
                                    })
                                }));
                                return pe(pe({}, n), {}, {
                                    orgUnits: a
                                })
                            }));
                            De.update({
                                organizations: n
                            })
                        }
                    },
                    ct = function(e) {
                        var t = e.domainId,
                            n = e.orgUnits,
                            a = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                        return function() {
                            Fe.current = t;
                            var e = n.map((function(e) {
                                return e.id
                            }));
                            gt.open({
                                domainId: t,
                                disabledIds: e,
                                supportRename: a
                            })
                        }
                    },
                    ut = function(e, t) {
                        return function() {
                            var n = De.value.organizations.map((function(n) {
                                if (n.domainId !== e) return n;
                                var a = n.orgUnits.filter((function(e, n) {
                                    return n !== t
                                }));
                                return pe(pe({}, n), {}, {
                                    orgUnits: a
                                })
                            }));
                            De.update({
                                organizations: n
                            })
                        }
                    },
                    mt = function(e) {
                        return function() {
                            var t = De.value.organizations.filter((function(t) {
                                return t.domainId !== e
                            }));
                            De.update({
                                organizations: t
                            })
                        }
                    },
                    st = function(e) {
                        return function(t) {
                            var n = De.value.organizations.map((function(n) {
                                return n.domainId !== e ? n : pe(pe({}, n), {}, {
                                    levelId: t
                                })
                            }));
                            De.update({
                                organizations: n
                            })
                        }
                    },
                    dt = function(e) {
                        return function(t) {
                            var n = t.currentTarget,
                                a = De.value.organizations.map((function(t) {
                                    return t.domainId !== e ? t : pe(pe({}, t), {}, {
                                        accountId: n.value
                                    })
                                }));
                            De.update({
                                organizations: a
                            })
                        }
                    },
                    ft = function(e) {
                        return function(t) {
                            var n = De.value.aliasEmails.map((function(n, a) {
                                return e !== a ? n : t
                            }));
                            De.update({
                                aliasEmails: n
                            })
                        }
                    },
                    bt = function() {
                        var e = De.value.aliasEmails.concat("@".concat(ve));
                        De.update({
                            aliasEmails: e
                        })
                    },
                    pt = function(e) {
                        return function() {
                            var t = De.value.aliasEmails.filter((function(t, n) {
                                return e !== n
                            }));
                            De.update({
                                aliasEmails: t
                            })
                        }
                    },
                    vt = function() {
                        var e = Object(C.a)(),
                            t = De.value.relations.concat({
                                key: e,
                                name: "",
                                relation: Ee.isEdu ? "parent" : "",
                                userId: ""
                            });
                        De.update({
                            relations: t
                        })
                    },
                    yt = function(e) {
                        return function(t) {
                            var n = De.value.relations.map((function(n, a) {
                                return a !== e ? n : t
                            }));
                            De.update({
                                relations: n
                            })
                        }
                    },
                    ht = function(e) {
                        return function() {
                            var t = De.value.relations.filter((function(t, n) {
                                return e !== n
                            }));
                            De.update({
                                relations: t
                            })
                        }
                    },
                    gt = Object(O.f)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                gt.close()
                            }
                        }, K("common.close")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: (t = e.selectedItems[0], function() {
                                var e = De.value.organizations.map((function(e) {
                                    if (e.domainId !== Fe.current) return e;
                                    var n = e.orgUnits.concat({
                                        represent: 0 === e.orgUnits.length,
                                        id: t.id,
                                        name: t.name
                                    });
                                    return pe(pe({}, e), {}, {
                                        orgUnits: n
                                    })
                                }));
                                De.update({
                                    organizations: e
                                }), gt.close()
                            })
                        }, K("common.confirm")));
                        var t
                    }), {
                        supportRename: !0,
                        onRename: B
                    }),
                    Et = ye(Object(a.useState)({}), 2),
                    Nt = Et[0],
                    Ot = Et[1],
                    It = function(e) {
                        var t = Object(J.c)(Oe, e),
                            n = t.errorData,
                            a = t.hasError;
                        return Ot(n), a ? {
                            valid: !1,
                            errorData: n
                        } : {
                            valid: !0,
                            errorData: null
                        }
                    };
                return r.a.createElement(h.a, null, r.a.createElement(y.a, {
                    className: "ly_common ly_page ly_fadein ly_member_add"
                }, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, K("mmbr.modify.lyrtit"))), m && r.a.createElement("div", {
                    className: "ribbon undelible mobile_only"
                }, r.a.createElement("p", {
                    className: "msg"
                }, K("mmbr.modify.banner"))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: et
                }, K("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: tt
                }, K("common.save"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("p", {
                    className: "noti"
                }, r.a.createElement("em", {
                    className: "emp"
                }, K("cal_admin_resource_mandatory"))), r.a.createElement("div", {
                    className: "fm_members"
                }, r.a.createElement("div", {
                    className: "member"
                }, r.a.createElement(k.a, {
                    src: De.value.photoExistence ? De.value.photoUrl : g.d,
                    fileExist: i.photoExistence,
                    onChangeThumbFile: nt,
                    onDeleteThumbFile: function() {
                        De.update({
                            photoUrl: "",
                            photoPath: void 0,
                            photoExistence: !1,
                            deletedPhoto: !0
                        })
                    },
                    maxFileByte: 10485760,
                    maxFileByteLabel: "10MB"
                }), r.a.createElement(ae.a, {
                    name: De.value.name,
                    onChangeName: De.handleChange.name,
                    i18nNames: De.value.i18nNames,
                    onChangeI18nNames: function(e) {
                        De.update({
                            i18nNames: e
                        })
                    }
                })), r.a.createElement("div", {
                    className: "body"
                }, r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("mmbr.mmbrinfo.lbl.nickname")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input w_limit",
                    placeholder: K("mmbr.mmbrinfo.lbl.nickname"),
                    value: De.value.nickName,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        De.update({
                            nickName: t.value.slice(0, 100)
                        })
                    }
                }), r.a.createElement("p", {
                    className: "msg_alert",
                    style: {
                        display: "none"
                    }
                }, r.a.createElement("em", null, K("mmbr.bulk.file.ertxt.spchar"))))), r.a.createElement("div", {
                    className: "field txtbox"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, K("org.noti.requireditem.lbl")), K("common.id")), r.a.createElement("div", {
                    className: "box justify"
                }, r.a.createElement("span", {
                    className: "value_text"
                }, qe), !Ee.isEdu && r.a.createElement("div", {
                    className: "aside"
                }, r.a.createElement(o.d, {
                    label: K("mmbr.modify.change"),
                    size: "small",
                    color: "blue",
                    onClick: fe(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, at();
                                case 2:
                                    L();
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                })))), !ge && r.a.createElement("div", {
                    className: "field txtbox"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("common.pw")), r.a.createElement("div", {
                    className: "box justify"
                }, r.a.createElement("span", {
                    className: "value_text"
                }, !g.a && r.a.createElement("span", {
                    className: "point"
                }, null != we && we.requestsChangePassword ? K("mmbr.dash.security.pw.request") : "" === (null == we ? void 0 : we.passwordModifyDate) ? K("mmbr.dash.security.pw.unregistered") : null !== (t = i.statusDetail) && void 0 !== t && t.expired ? K("mmbr.statusdetail.inuse.pwexpired") : K("mmbr.dash.security.pw.age", {
                    N: null == we ? void 0 : we.passwordModifyElapsedDays
                }))), r.a.createElement("div", {
                    className: "aside"
                }, ![v.e.AWAITING, v.e.STANDBY].includes(i.status) && r.a.createElement(o.d, {
                    label: K("mmbr.modify.change"),
                    size: "small",
                    color: "blue",
                    onClick: rt
                })))), v.e.AWAITING !== i.status && r.a.createElement("div", {
                    className: "field txtbox"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement(d.a, {
                    i18nKey: "mmbr.modify.operationAdmin.lbl"
                }), r.a.createElement(o.c, null, r.a.createElement(o.c.Message, null, K("mmbr.modify.operationAdmin.tooltip")))), r.a.createElement("div", {
                    className: "box justify"
                }, r.a.createElement("span", {
                    className: "value_text none_ellipsis"
                }, r.a.createElement("span", {
                    className: "point"
                }, K(Se ? "mmbr.modify.operationAdmin.status.use" : "mmbr.modify.operationAdmin.status.notuse"))), r.a.createElement("div", {
                    className: "aside"
                }, r.a.createElement(o.d, {
                    label: K(Se ? "mmbr.modify.operationAdmin.btn.remove" : "mmbr.modify.operationAdmin.btn.set"),
                    size: "small",
                    color: "blue",
                    onClick: ot
                })))), Xe && r.a.createElement(V, {
                    value: De.value.activationDate,
                    onChange: function(e) {
                        De.update({
                            activationDate: e
                        })
                    }
                }), r.a.createElement("div", {
                    className: l()("field_box", {
                        disabled: Z("user.modify")
                    })
                }, ue && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                    type: "button",
                    className: "add_field",
                    disabled: 0 === Be.length || Z("user.modify.organization"),
                    onClick: function() {
                        var e = Be[0],
                            t = De.value.organizations.concat({
                                temporal: !0,
                                accountId: "",
                                domain: e.domain,
                                domainId: e.domainId,
                                name: e.companyName,
                                orgUnits: []
                            });
                        De.update({
                            organizations: t
                        })
                    }
                }, K("mmbr.modify.addconcurrent")), r.a.createElement("div", {
                    className: "field txtbox"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("mmbr.dash.header.primaryposition")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("strong", null, Ze.name)))), ge && r.a.createElement(G, {
                    value: De.value.externalKey,
                    disabled: Z("user.modify.organization"),
                    onChange: function(e) {
                        return De.update({
                            externalKey: e
                        })
                    }
                }), r.a.createElement(le.a, {
                    value: De.value.employmentTypeId,
                    disabled: Z("user.modify.employmenttype"),
                    onChange: function(e) {
                        De.update({
                            employmentTypeId: e
                        })
                    }
                }), r.a.createElement(ee.a, {
                    value: null !== (n = null == Ze ? void 0 : Ze.levelId) && void 0 !== n ? n : 0,
                    disabled: Z("user.modify.level"),
                    required: Ne("level"),
                    onChange: st(Ze.domainId)
                }), r.a.createElement("div", {
                    className: "field set_position"
                }, r.a.createElement("i", {
                    className: "hd"
                }, Ne("position") && r.a.createElement("em", {
                    className: "emp"
                }, K("mmbr.mmbrinfo.required")), (null == Ve ? void 0 : Ve.length) > 0 ? K("mmbr.mmbrinfo.header.orgposition") : K("common.org")), r.a.createElement("div", {
                    className: "box"
                }, Ze.orgUnits.length > 0 ? r.a.createElement(r.a.Fragment, null, Ze.orgUnits.map((function(e, t) {
                    return r.a.createElement(re.a, {
                        domainId: Ze.domainId,
                        key: e.id || t,
                        orgUnit: e,
                        disabled: Z("user.modify.organization"),
                        onChangeOrgUnit: it(Ze.domainId, t),
                        onChangeRepresent: lt(Ze.domainId, t),
                        onClickDelete: ut(Ze.domainId, t)
                    })
                })), Ze.orgUnits.length < M.g && r.a.createElement("button", {
                    type: "button",
                    className: "add",
                    disabled: Z("user.modify.organization"),
                    onClick: ct(Ze)
                }, K("common.add"))) : r.a.createElement("button", {
                    type: "button",
                    className: "generate",
                    disabled: Z("user.modify.organization"),
                    onClick: ct(Ze)
                }, K("mmbr.mmbrinfo.btn.addaffiliation"))))), We.map((function(e, t) {
                    var n, a, o, i;
                    return r.a.createElement("div", {
                        key: e.domainId,
                        className: l()("field_box", {
                            disabled: Z("user.modify")
                        })
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "remove_field",
                        disabled: Z("user.modify.organization"),
                        onClick: mt(e.domainId)
                    }, K("mmbr.modify.removeconcurrent")), e.temporal && Be.length > 0 ? r.a.createElement("div", {
                        className: "field txtbox"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, K("mmbr.dash.header.concurrentposition")), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "lw_selectbox"
                    }, r.a.createElement("label", {
                        htmlFor: "member_type_".concat(e.id),
                        className: "lw_selectbox_label"
                    }, e.name), r.a.createElement(S.a, {
                        id: "member_type_".concat(e.id),
                        className: "lw_selectbox_source",
                        options: Le.map((function(e) {
                            return e.domainId
                        })),
                        value: e.domainId,
                        disabled: Z("user.modify.organization"),
                        getLabel: Ke,
                        onChange: (i = e.domainId, function() {
                            var e = fe(regeneratorRuntime.mark((function e(t) {
                                var n, a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!Be.every((function(e) {
                                                    return e.domainId !== t
                                                }))) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(I.c)((function(e, t) {
                                                return {
                                                    title: K("mmbr.modify.alert.concurrent.exist.tit"),
                                                    description: K("mmbr.modify.alert.concurrent.exist.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            n = Le.find((function(e) {
                                                return e.domainId === t
                                            })), a = De.value.organizations.map((function(e) {
                                                return e.domainId !== i ? e : pe(pe({}, e), {}, {
                                                    domain: n.domain,
                                                    domainId: n.domainId,
                                                    name: n.companyName,
                                                    orgUnits: []
                                                })
                                            })), De.update({
                                                organizations: a
                                            });
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })));
                            return function(t) {
                                return e.apply(this, arguments)
                            }
                        }())
                    })))) : r.a.createElement("div", {
                        className: "field txtbox"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, K("mmbr.dash.header.concurrentposition")), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("strong", null, e.name))), e.temporal ? r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, K("common.id")), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input w_limit",
                        placeholder: "ID",
                        value: e.accountId,
                        disabled: Z("user.modify.organization"),
                        onChange: dt(e.domainId)
                    }), r.a.createElement("strong", {
                        className: "domain"
                    }, "@", Qe(e.domainId)))) : r.a.createElement("div", {
                        className: "field txtbox"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, K("common.id")), r.a.createElement("div", {
                        className: "box"
                    }, e.accountId)), r.a.createElement(ee.a, {
                        value: null !== (n = e.levelId) && void 0 !== n ? n : 0,
                        domainId: e.domainId,
                        disabled: Z("user.modify.level"),
                        required: Ne("level"),
                        onChange: st(e.domainId)
                    }), r.a.createElement("div", {
                        className: "field set_position"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, Ne("position") && r.a.createElement("em", {
                        className: "emp"
                    }, K("mmbr.mmbrinfo.required")), (null === (a = null != Je ? Je : Ge.current) || void 0 === a || null === (o = a[t]) || void 0 === o ? void 0 : o.length) > 0 ? K("mmbr.mmbrinfo.header.orgposition") : K("common.org")), r.a.createElement("div", {
                        className: "box"
                    }, e.orgUnits.length > 0 ? r.a.createElement(r.a.Fragment, null, e.orgUnits.map((function(t, n) {
                        return r.a.createElement(re.a, {
                            domainId: e.domainId,
                            key: t.id || n,
                            orgUnit: t,
                            disabled: Z("user.modify.organization"),
                            onChangeOrgUnit: it(e.domainId, n),
                            onChangeRepresent: lt(e.domainId, n),
                            onClickDelete: ut(e.domainId, n)
                        })
                    })), e.orgUnits.length < M.g && r.a.createElement("button", {
                        type: "button",
                        className: "add",
                        disabled: Z("user.modify.organization"),
                        onClick: ct(e)
                    }, K("common.add"))) : r.a.createElement("button", {
                        type: "button",
                        className: "generate",
                        disabled: Z("user.modify.organization"),
                        onClick: ct(e, !1)
                    }, K("mmbr.mmbrinfo.btn.addaffiliation")))))
                })), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, Ne("telephone") && r.a.createElement("em", {
                    className: "emp"
                }, K("mmbr.mmbrinfo.required")), K("mmbr.dash.lbl.phone")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: K("mmbr.dash.lbl.phone"),
                    value: De.value.workPhone,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        De.update({
                            workPhone: t.value.slice(0, 100)
                        })
                    }
                }), r.a.createElement("p", {
                    className: "msg_alert",
                    style: {
                        display: "none"
                    }
                }, r.a.createElement("em", null, K("mmbr.mmbrinfo.ertxt.phone.spchar"))))), r.a.createElement(ne.a, {
                    mobilePhone: De.value.mobilePhone,
                    mobilePhoneCountryCode: De.value.mobilePhoneCountryCode,
                    required: Ne("cellPhone"),
                    onChangeMobilePhone: De.handleChange.mobilePhone,
                    onChangeMobilePhoneCountryCode: function(e) {
                        De.update({
                            mobilePhoneCountryCode: e
                        })
                    }
                }), be.has("mail") && r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("mmbr.mmbrinfo.lbl.emailalias")), De.value.messageId || De.value.aliasEmails.length > 0 ? r.a.createElement("div", {
                    className: "box set_item fm_email"
                }, De.value.messageId && r.a.createElement(W.a, {
                    value: De.value.messageId,
                    isMessageId: !0
                }), De.value.aliasEmails.filter((function(e) {
                    return e !== De.value.messageId
                })).map((function(e, t) {
                    return r.a.createElement(W.a, {
                        key: t,
                        value: e,
                        onChange: ft(t),
                        onClickDelete: pt(t)
                    })
                })), De.value.aliasEmails.length < 10 && r.a.createElement("button", {
                    type: "button",
                    className: "add",
                    onClick: bt
                }, K("common.add"))) : r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "generate",
                    onClick: bt
                }, K("security.extmsg.account.btn.addalias")))), r.a.createElement(oe.a, {
                    value: De.value.privateEmail,
                    required: Ne("privateEmail"),
                    onChange: function(e) {
                        return De.update({
                            privateEmail: e
                        })
                    }
                }), r.a.createElement(X.a, {
                    value: De.value.language,
                    onChange: function(e) {
                        return De.update({
                            language: e
                        })
                    }
                }), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("audit.log.admin.detail.mmbr.workPlace")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: K("audit.log.admin.detail.mmbr.workPlace"),
                    maxLength: 100,
                    value: De.value.location,
                    onChange: De.handleChange.location
                }))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("mmbr.mmbrinfo.lbl.jobdesc")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: K("mmbr.mmbrinfo.lbl.jobdesc"),
                    maxLength: 100,
                    value: De.value.task,
                    onChange: De.handleChange.task
                }))), r.a.createElement(te.a, {
                    messenger: De.value.messenger,
                    onChangeMessenger: function(e) {
                        return De.update({
                            messenger: e
                        })
                    }
                }), r.a.createElement(Y.a, {
                    birthday: De.value.birthday,
                    onChangeBirthday: function(e) {
                        return De.update({
                            birthday: e
                        })
                    }
                }), r.a.createElement(Q.a, {
                    value: De.value.hiredDate,
                    required: Ne("hiredDate"),
                    onChange: De.handleChange.hiredDate
                }), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, Ne("employeeNumber") && r.a.createElement("em", {
                    className: "emp"
                }, K("mmbr.mmbrinfo.required")), K("mmbr.mmbrinfo.empno")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    maxLength: 20,
                    value: De.value.employeeNumber,
                    onChange: De.handleChange.employeeNumber,
                    placeholder: K("mmbr.mmbrinfo.empno")
                }))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, K("mmbr.mmbrinfo.lbl.emergcontact")), De.value.relations.length > 0 ? r.a.createElement("div", {
                    className: "box set_item fm_contact"
                }, De.value.relations.map((function(e, t) {
                    return r.a.createElement(ie.a, {
                        key: e.key,
                        relation: e,
                        relations: De.value.relations,
                        onChangeRelation: yt(t),
                        onClickDelete: ht(t),
                        myInfo: {
                            domainId: he,
                            userId: String(i.id)
                        }
                    })
                })), De.value.relations.length < 10 && r.a.createElement("button", {
                    type: "button",
                    className: "add",
                    onClick: vt
                }, K("common.add"))) : r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "generate",
                    onClick: vt
                }, K("mmbr.mmbrinfo.btn.emergcontact")))), Oe && r.a.createElement(H.a, {
                    customInfo: Oe,
                    data: De.value.custom,
                    onChange: function(e) {
                        return De.update({
                            custom: e
                        })
                    },
                    errorData: Nt,
                    onBlurInput: function(e) {
                        It(e)
                    }
                })))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: et
                }, K("common.close"))))
            }
            ge.propTypes = {
                user: m.a.object.isRequired,
                needsAlertEditBanner: m.a.bool,
                onClose: m.a.func.isRequired,
                onClickChangeId: m.a.func.isRequired,
                onNeedReloadUser: m.a.func.isRequired
            };
            t.a = function(e) {
                return r.a.createElement(z.a, null, r.a.createElement(ge, e))
            }
        },
        2484: function(e, t, n) {
            "use strict";
            n.r(t);
            var a = n(0),
                r = n.n(a),
                o = n(139),
                i = n(31),
                l = n(141),
                c = n(110),
                u = n(44),
                m = n(15),
                s = n(1693),
                d = n(84),
                f = n(108),
                b = n(2185);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var y = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, o) {
                    function i(e) {
                        try {
                            c(a.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        try {
                            c(a.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(i, l)
                    }
                    c((a = a.apply(e, t || [])).next())
                }))
            };

            function h(e) {
                var t, n, a, r;
                return e ? Object.assign(Object.assign({}, e), {
                    name: {
                        firstName: (null === (t = e.name) || void 0 === t ? void 0 : t.firstName) || "",
                        lastName: (null === (n = e.name) || void 0 === n ? void 0 : n.lastName) || "",
                        phoneticFirstName: (null === (a = e.name) || void 0 === a ? void 0 : a.phoneticFirstName) || "",
                        phoneticLastName: (null === (r = e.name) || void 0 === r ? void 0 : r.phoneticLastName) || ""
                    }
                }) : e
            }
            t.default = function() {
                var e = Object(m.e)().data,
                    t = e.tenantId,
                    n = e.domainId,
                    v = e.partnerDomainId,
                    g = e.domainSyncConfig,
                    E = g.userSync,
                    N = g.ssoUse,
                    O = "Y" === Object(m.e)().data["WORKS-partnerAccess"],
                    I = Object(o.a)().t,
                    j = Object(d.b)(),
                    x = Object(i.j)().userId,
                    w = p(Object(a.useState)(), 2),
                    C = w[0],
                    k = w[1],
                    S = Object(a.useRef)(!1),
                    _ = p(Object(a.useState)(!1), 2),
                    A = _[0],
                    U = _[1],
                    D = function() {
                        window.location.href = "".concat(window.location.origin, "/assets/self-close.html")
                    },
                    R = function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (x) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.prev = 2, e.next = 5, l.f.getUserInfo(x);
                                    case 5:
                                        t = e.sent, n = t.data, k(h(n)), e.next = 13;
                                        break;
                                    case 10:
                                        e.prev = 10, e.t0 = e.catch(2), U(!0);
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [2, 10]
                            ])
                        })))
                    };
                Object(a.useEffect)((function() {
                    R()
                }), [x]), Object(a.useEffect)((function() {
                    E && Object(u.a)({
                        title: I("default.error.msg"),
                        onConfirm: D
                    })
                }), [E]);
                var z = function() {
                    return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    S.current = !0, R();
                                case 2:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };
                return A ? r.a.createElement(f.c, null) : C ? r.a.createElement(s.c, {
                    breadcrumbs: [{
                        label: I("mmbr.pgtit")
                    }]
                }, r.a.createElement(b.a, {
                    user: C,
                    needsAlertEditBanner: !0,
                    onClose: function(e) {
                        (e || S.current) && function() {
                            var e, t;
                            if (C) {
                                var a = {
                                    type: "DOMAIN_USER",
                                    action: "MODIFY",
                                    uuid: C.id,
                                    domain_id: parseInt(n, 10)
                                };
                                null === (t = null === (e = window.oneapp) || void 0 === e ? void 0 : e.onChangeContactsInfo) || void 0 === t || t.call(e, JSON.stringify(a))
                            }
                        }(), D()
                    },
                    onClickChangeId: function() {
                        var e, a = Object(c.a)({
                            userSync: E,
                            tempId: null == C ? void 0 : C.tempId,
                            ssoUse: N
                        });
                        if (a) {
                            var r = "".concat(window.location.origin, "/assets/self-close.html"),
                                o = "".concat(a, "?usage=admin&targetUserTenantId=").concat(t, "&targetUserDomainId=").concat(n, "&targetUserIdNo=").concat(x).concat(O && v ? "&partnerDomainId=".concat(v) : "", "&accessUrl=").concat(encodeURI(r));
                            null === (e = j.open(o, "_blank", "width=500,height=750")) || void 0 === e || e.onClose(z)
                        }
                    },
                    onNeedReloadUser: z
                })) : null
            }
        }
    }
]);
//# sourceMappingURL=1244.55484b9767ed789a74a2.js.map