(window.webpackJsonp = window.webpackJsonp || []).push([
    [1255], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var r = n(0),
                o = n(7),
                a = n.n(o);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t, n) {
                var r = null;
                return "object" !== u(t) || null === t || Object.entries(t).forEach((function(o) {
                    var a = i(o, 2),
                        c = a[0],
                        f = a[1];
                    n(e[c], f) || (r = null != r ? r : {}, "object" === u(e[c]) && "object" === u(f) ? r[c] = l(e[c], t[c], n) : r[c] = f)
                })), r
            }

            function f(e) {
                return (f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = {
                added: null,
                removed: null
            };
            var y = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.a.isEqual,
                    n = Object(r.useState)(e),
                    o = s(n, 2),
                    i = o[0],
                    c = o[1],
                    u = Object(r.useState)(d),
                    m = s(u, 2),
                    y = m[0],
                    b = m[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== f(e) || "object" !== f(i) ? e === i ? void b(d) : void b({
                            added: e,
                            removed: i
                        }) : void b({
                            added: l(i, e, t),
                            removed: l(e, i, t)
                        });
                        c(e)
                    }
                }), [e]);
                var p = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), b(d)
                };
                return [y, p, i]
            }
        },
        1716: function(e, t, n) {
            "use strict";
            var r = n(1708),
                o = n(4),
                a = {
                    board: {
                        type: r.d.EXCLUDE_PAID,
                        products: [o.e.APPROVAL]
                    },
                    message: {
                        type: r.d.SOME_FREE
                    },
                    "message-folder": {
                        type: r.d.EXCLUDE_PAID,
                        products: [o.e.DRIVE]
                    },
                    calendar: {
                        type: r.d.SOME_FREE
                    },
                    contact: {
                        type: r.d.EXCLUDE_PAID,
                        products: [o.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: r.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: r.d.ALL_FREE
                    },
                    drive: {
                        type: r.d.ALL_FREE
                    },
                    form: {
                        type: r.d.SOME_FREE
                    },
                    bot: {
                        type: r.d.SOME_FREE
                    },
                    template: {
                        type: r.d.EXCLUDE_PAID,
                        products: [o.e.APPROVAL]
                    },
                    "video-conference": {
                        type: r.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(r.e)({
                    freePlanInfo: a
                })
            }
        },
        2627: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                o = n.n(r),
                a = n(21),
                i = n.n(a),
                c = n(139);

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function f(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, s(r.key), r)
                }
            }

            function s(e) {
                var t = function(e, t) {
                    if ("object" != u(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != u(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == u(t) ? t : t + ""
            }

            function m(e, t) {
                return (m = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function d(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = b(e);
                    if (t) {
                        var o = b(this).constructor;
                        n = Reflect.construct(r, arguments, o)
                    } else n = r.apply(this, arguments);
                    return y(this, n)
                }
            }

            function y(e, t) {
                if (t && ("object" == u(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function b(e) {
                return (b = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var p = function(e) {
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
                    }), t && m(e, t)
                }(a, e);
                var t, n, r, o = d(a);

                function a() {
                    return l(this, a), o.apply(this, arguments)
                }
                return t = a, (n = [{
                    key: "getVideoConferenceInfo",
                    value: function(e) {
                        return this.get("/admingw/v1/domain/".concat(e, "/policy"))
                    }
                }, {
                    key: "setVideoConferenceInfo",
                    value: function(e, t) {
                        return this.post("/admingw/v1/domain/".concat(e, "/policy"), t)
                    }
                }]) && f(t.prototype, n), r && f(t, r), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), a
            }(n(42).a);
            p.servicePath = "/voip";
            var v, h = p;
            ! function(e) {
                e.NORMAL = "0", e.LIMIT = "1"
            }(v || (v = {}));
            var E = new h,
                g = n(1699),
                O = n(44),
                j = n(1702),
                w = n(15),
                S = n(1693),
                A = n(216),
                I = n(1697),
                _ = n(1705),
                L = n(1698),
                P = n(1716),
                R = function(e) {
                    var t = e.editting,
                        n = e.onChangeEditting,
                        r = e.label,
                        a = e.children,
                        u = Object(c.a)().t;
                    return o.a.createElement("div", {
                        className: "svc_option single",
                        onClick: function() {
                            n(!t)
                        }
                    }, o.a.createElement("div", {
                        className: i()("option", {
                            being_setup: t
                        })
                    }, o.a.createElement("div", {
                        className: "hd"
                    }, o.a.createElement("em", null, r)), o.a.createElement("button", {
                        type: "button",
                        className: "btn_setup"
                    }, u("common.set.btn")), a))
                };
            R.View = function(e) {
                var t = e.children;
                return o.a.createElement("div", {
                    className: "set"
                }, t)
            }, R.Edit = function(e) {
                var t = e.children;
                return o.a.createElement("div", {
                    className: "setting"
                }, t)
            };
            var C = R;

            function N(e) {
                return function(e) {
                    if (Array.isArray(e)) return q(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || M(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, o, a, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (a = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = a.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, o = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw o
                            }
                        }
                        return c
                    }
                }(e, t) || M(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                if (e) {
                    if ("string" == typeof e) return q(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                }
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var x = function(e, t, n, r) {
                return new(n || (n = Promise))((function(o, a) {
                    function i(e) {
                        try {
                            u(r.next(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function c(e) {
                        try {
                            u(r.throw(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function u(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(i, c)
                    }
                    u((r = r.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(c.a)().t,
                    t = Object(P.a)().isFreePlan,
                    n = Object(w.e)().data.domainId,
                    a = k(Object(A.d)({
                        quality: !1
                    }), 3),
                    u = a[0],
                    l = a[1],
                    f = a[2],
                    s = k(Object(r.useState)(), 2),
                    m = s[0],
                    d = s[1];
                Object(r.useEffect)((function() {
                    E.getVideoConferenceInfo(n).then((function(e) {
                        var t = e.data.messagePolicyList.find((function(e) {
                            return "VOIP.QUALITY" === e.policyName
                        }));
                        d(t ? t.policyValue : v.NORMAL)
                    }))
                }), []);
                var y = k(Object(j.a)(m), 3),
                    b = y[0],
                    p = y[1],
                    h = y[2],
                    R = Object(r.useMemo)((function() {
                        return !(!b.added && !b.removed)
                    }), [b]);
                return o.a.createElement(S.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }],
                    banners: N(t("video-conference") ? [g.b.BLOCK_FREE_PLAN] : [])
                }, o.a.createElement(S.b, {
                    className: "sticky_box with_tab service",
                    bodyClassName: i()({
                        ui_freeplus: t("video-conference")
                    }),
                    title: e("lnb.service.video-conference"),
                    guide: "/adm-svcvc-qm",
                    task: o.a.createElement(o.a.Fragment, null, o.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return x(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(L.a)();
                                        case 2:
                                            f({
                                                quality: !1
                                            }), d(h);
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !R
                    }, e("common.cancel")), o.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            return x(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (void 0 !== m) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            return t.next = 4, Object(O.c)((function(t, n) {
                                                return {
                                                    title: e("common.alert.confirmsave.tit"),
                                                    description: e("common.alert.confirmsave.desc.five"),
                                                    onCancel: n,
                                                    onConfirm: t
                                                }
                                            }));
                                        case 4:
                                            return r = {
                                                policyNameValueList: [{
                                                    policyName: "VOIP.QUALITY",
                                                    policyValue: m
                                                }]
                                            }, t.next = 7, E.setVideoConferenceInfo(n, r).catch((function() {
                                                return Object(O.c)((function(t, n) {
                                                    return {
                                                        title: e("org.alert.error.unknown.tit"),
                                                        onConfirm: n
                                                    }
                                                }))
                                            }));
                                        case 7:
                                            p(), f({
                                                quality: !1
                                            }), Object(I.a)(e("common.toast.saved"));
                                        case 10:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: !R
                    }, e("common.save"))),
                    onLeave: function(e) {
                        return x(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!R) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(L.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, void 0 !== m && o.a.createElement(C, {
                    editting: u.quality,
                    onChangeEditting: function(e) {
                        return l({
                            quality: e
                        })
                    },
                    label: e("service.video-conference.quality.lbl")
                }, o.a.createElement(C.View, null, m === v.NORMAL && o.a.createElement(o.a.Fragment, null, e("service.video-conference.quality.normal.lbl"), o.a.createElement(_.a, null, e("service.video-conference.quality.normal.tip"))), m === v.LIMIT && o.a.createElement(o.a.Fragment, null, e("service.video-conference.quality.limit.lbl"), o.a.createElement(_.a, null, e("service.video-conference.quality.limit.tip")))), o.a.createElement(C.Edit, null, o.a.createElement("div", {
                    className: "fm_chk"
                }, o.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "normal",
                    checked: m === v.NORMAL,
                    onChange: function() {
                        return d(v.NORMAL)
                    }
                }), o.a.createElement("label", {
                    htmlFor: "normal"
                }, e("service.video-conference.quality.normal.lbl")), o.a.createElement(_.a, null, e("service.video-conference.quality.normal.tip"))), o.a.createElement("div", {
                    className: "fm_chk"
                }, o.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "limit",
                    checked: m === v.LIMIT,
                    onChange: function() {
                        return d(v.LIMIT)
                    }
                }), o.a.createElement("label", {
                    htmlFor: "limit"
                }, e("service.video-conference.quality.limit.lbl")), o.a.createElement(_.a, null, e("service.video-conference.quality.limit.tip")))))))
            }
        }
    }
]);
//# sourceMappingURL=1255.6f2071299b8fd088e62a.js.map