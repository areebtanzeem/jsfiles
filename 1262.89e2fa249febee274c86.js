(window.webpackJsonp = window.webpackJsonp || []).push([
    [1262], {
        1697: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return f
            }));
            var r = n(169),
                a = n(0),
                o = n.n(a),
                i = n(21),
                c = n.n(i),
                u = n(7),
                l = n.n(u),
                s = n(25),
                m = function(e) {
                    var t = e.value,
                        n = e.onExpired,
                        r = e.expirationTime,
                        i = void 0 === r ? 3e3 : r;
                    return Object(a.useEffect)((function() {
                        setTimeout(n, i)
                    }), []), o.a.createElement("div", {
                        className: c()("toast_container", s.a)
                    }, o.a.createElement("div", {
                        className: "layer_toast",
                        style: {
                            overflowWrap: "break-word"
                        }
                    }, o.a.createElement("div", {
                        className: "toast_cont"
                    }, o.a.createElement("span", {
                        className: "txt_box"
                    }, function(e) {
                        var t = "".concat(Date.now());
                        return l.a.isString(e) ? e.replace(/<[^>.]*>/gi, (function(e) {
                            return "".concat(t).concat(e).concat(t)
                        })).split(t).map((function(e, t) {
                            return /<.*>/.test(e) ? o.a.createElement("em", {
                                key: t,
                                className: "point"
                            }, e.slice(1, -1)) : o.a.createElement(a.Fragment, {
                                key: t
                            }, e)
                        })) : e
                    }(t)))))
                };
            var f = function() {
                var e = document.getElementById("toast-root");
                if (!e) throw Error("[toast] root element is not exist");
                var t = Object(r.a)(m),
                    n = t.mount,
                    a = t.unmount,
                    o = [];
                return function(t) {
                    var r = document.createElement("div"),
                        i = Date.now(),
                        c = {
                            id: i,
                            rootElement: r
                        };
                    o.push(c);
                    n({
                        value: t,
                        onExpired: function() {
                            var t = o.findIndex((function(e) {
                                return e.id === i
                            }));
                            if (!(t < 0)) {
                                var n = o[t].rootElement;
                                o.splice(t, 1), e.removeChild(n), a(n)
                            }
                        }
                    }, r), e.appendChild(r)
                }
            }()
        },
        1757: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return f
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function u(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? c(Object(n), !0).forEach((function(t) {
                        l(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function l(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != i(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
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

            function f(e, t) {
                var n = Object(r.useMemo)((function() {
                        return o.a.isFunction(e) ? e() : e
                    }), []),
                    a = s(Object(r.useState)(n), 2),
                    i = a[0],
                    c = a[1],
                    l = function(e) {
                        c((function(n) {
                            return d(m(n, e, t), n)
                        }))
                    },
                    m = function e(t, n, r) {
                        if (o.a.isPlainObject(n)) {
                            if (o.a.isFunction(r)) return r(d(n, t)) ? n : t;
                            if (!o.a.isPlainObject(r)) return n;
                            var a = u({}, n);
                            return Object.keys(n).forEach((function(o) {
                                a[o] = e(t[o], n[o], r[o])
                            })), a
                        }
                        return o.a.isFunction(r) ? r(d(n, t)) ? n : t : n
                    },
                    f = Object(r.useMemo)((function() {
                        return function e(t, n) {
                            if (o.a.isString(n)) return function(e) {
                                var n = e.currentTarget;
                                l(p(t, n.value))
                            };
                            if (o.a.isBoolean(n)) return function(e) {
                                var n = e.currentTarget;
                                l(p(t, n.checked))
                            };
                            if (o.a.isPlainObject(n)) {
                                var r = {};
                                return Object.keys(n).forEach((function(a) {
                                    r[a] = e(t.concat(a), n[a])
                                })), r
                            }
                        }([], i)
                    }), [i]);
                return {
                    value: i,
                    update: l,
                    set: c,
                    handleChange: f,
                    every: o.a.isPlainObject(i) ? function(e) {
                        return Object.entries(i).every((function(t) {
                            var n = s(t, 2),
                                r = n[0],
                                a = n[1];
                            return e(a, r)
                        }))
                    } : function(e) {
                        return e(i)
                    },
                    some: o.a.isPlainObject(i) ? function(e) {
                        return Object.entries(i).some((function(t) {
                            var n = s(t, 2),
                                r = n[0],
                                a = n[1];
                            return e(a, r)
                        }))
                    } : function(e) {
                        return e(i)
                    },
                    reset: function() {
                        return c(n)
                    }
                }
            }

            function d(e, t) {
                if (!o.a.isPlainObject(e) || !o.a.isPlainObject(t)) return e;
                var n = u({}, e);
                for (var r in t) n[r] = Object.prototype.hasOwnProperty.call(e, r) ? d(e[r], t[r]) : t[r];
                return n
            }

            function p(e, t) {
                if (0 === e.length) return t;
                var n = {},
                    r = n;
                return e.slice(0, -1).forEach((function(e) {
                    r[e] = {}, r = r[e]
                })), r[e[e.length - 1]] = t, n
            }
        },
        2650: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return k
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(139),
                u = n(1971),
                l = n(215),
                s = n(1694),
                m = n(1757),
                f = n(1696),
                d = n(110),
                p = n(44),
                y = n(142),
                b = n(25),
                v = n(1697),
                h = n(1735),
                g = n(37),
                E = n(10);

            function O(e) {
                var t = e.response.data,
                    n = t.code,
                    r = t.message;
                return "USER_SMS_EXCEED_DAILY_MAX_COUNT" === n ? function(e, t) {
                    return {
                        title: E.a.t("adminauth.supremedelegate.alert.oneday.tit"),
                        description: E.a.t("adminauth.supremedelegate.alert.oneday.desc"),
                        onConfirm: t
                    }
                } : "SMS_EXCEED_15M_COUNT_ERROR_CODE" === n ? function(e, t) {
                    return {
                        title: E.a.t("adminauth.supremedelegate.alert.fifteenmin.tit"),
                        description: E.a.t("adminauth.supremedelegate.alert.fifteenmin.desc"),
                        onConfirm: t
                    }
                } : function(e, t) {
                    return {
                        title: E.a.t("default.error.msg2"),
                        description: "code: ".concat(n, ", message: ").concat(r),
                        onConfirm: t
                    }
                }
            }

            function j(e) {
                var t = e.response.data,
                    n = t.code,
                    r = t.message;
                return "EXPIRE_SMS_AUTH_SESSION" === n || "NOT_FOUND_SMS_AUTH_SESSION" === n ? function(e, t) {
                    return {
                        title: E.a.t("adminauth.supremedelegate.alert.verificationexpired"),
                        onConfirm: t
                    }
                } : "INVALID_SMS_AUTH_NO" === n ? function(e, t) {
                    return {
                        title: E.a.t("adminauth.supremedelegate.alert.wrongcode.tit"),
                        description: E.a.t("adminauth.supremedelegate.alert.wrongcode.desc"),
                        onConfirm: t
                    }
                } : "SMS_AUTH_SESSION_RESET" === n ? function(e, t) {
                    return {
                        title: E.a.t("adminauth.supremedelegate.alert.verifyexceed"),
                        description: E.a.t("adminauth.supremedelegate.alert.recode"),
                        onConfirm: t
                    }
                } : function(e, t) {
                    return {
                        title: E.a.t("default.error.msg2"),
                        description: "code: ".concat(n, ", message: ").concat(r),
                        onConfirm: t
                    }
                }
            }

            function N(e) {
                return (N = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function S(e, t, n, r, a, o, i) {
                try {
                    var c = e[o](i),
                        u = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function w(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            S(o, r, a, i, c, "next", e)
                        }

                        function c(e) {
                            S(o, r, a, i, c, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function _(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function C(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? _(Object(n), !0).forEach((function(t) {
                        P(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function P(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != N(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != N(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == N(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function T(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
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
            var A = /^[\w~\-.]+@[\w~-]+(\.[\w~-]+)+$/;

            function k() {
                var e = Object(c.a)().t,
                    t = Object(f.c)(),
                    n = T(Object(h.b)(), 1)[0],
                    o = T(Object(r.useState)(!1), 2),
                    E = o[0],
                    N = o[1],
                    S = T(Object(r.useState)(!1), 2),
                    _ = S[0],
                    P = S[1],
                    x = T(Object(r.useState)((function() {
                        return "ja_JP" === b.a ? u.defaultCountryList[2] : "ko_KR" === b.a ? u.defaultCountryList[3] : "zh_CN" === b.a ? u.defaultCountryList[1] : "zh_TW" === b.a ? u.defaultCountryList[4] : u.defaultCountryList[0]
                    })), 1)[0],
                    k = T(Object(r.useState)(!1), 2),
                    I = k[0],
                    D = k[1],
                    M = Object(y.d)((function() {
                        D(!1)
                    })),
                    R = Object(m.a)(C(C({}, x), {}, {
                        countryCode: x.countryCodeView,
                        authNo: "",
                        authNoKey: "",
                        phoneNo: "",
                        privateEmail: ""
                    }), {
                        phoneNo: function(e) {
                            return /^[\d]*$/.test(e)
                        }
                    }),
                    U = T(Object(r.useState)(!0), 2),
                    L = U[0],
                    F = U[1],
                    V = Object(r.useMemo)((function() {
                        return L && !!R.value.authNo && _
                    }), [L, !!R.value.authNo, _]),
                    X = T(Object(f.d)([], {
                        method: "get",
                        url: "/admin/public/user/delegate/auth/info",
                        params: {
                            delegateType: n.delegateType
                        }
                    }), 2),
                    H = T(X[0], 1)[0],
                    K = X[1].error,
                    $ = Object(r.useRef)();
                Object(r.useEffect)((function() {
                    if (K) {
                        var t = K.response.data.code;
                        return "FORBIDDEN" === t ? Object(p.c)({
                            type: "alert",
                            title: e("adminauth.supremedelegate.alert.account.tit"),
                            description: e("adminauth.supremedelegate.alert.account.desc")
                        }) : "EXPIRATION_DELEGATE" === t ? Object(p.c)({
                            type: "alert",
                            title: e("adminauth.supremedelegate.alert.expired")
                        }) : void 0
                    }
                }), [K]), Object(r.useEffect)((function() {
                    H && R.update({
                        privateEmail: H.privateEmail
                    })
                }), [H]);
                var B = function(e) {
                        return function() {
                            R.update(C(C({}, e), {}, {
                                countryCode: e.countryCodeView
                            })), D(!1)
                        }
                    },
                    J = function() {
                        var r = w(regeneratorRuntime.mark((function r() {
                            var a, o;
                            return regeneratorRuntime.wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                    case 0:
                                        return r.next = 2, t({
                                            method: "post",
                                            url: "/admin/public/user/delegate/auth/sms",
                                            data: {
                                                delegateType: n.delegateType,
                                                countryCode: R.value.countryCode,
                                                phoneNo: R.value.phoneNo
                                            }
                                        }).catch((function(e) {
                                            return Object(p.c)(O(e))
                                        }));
                                    case 2:
                                        a = r.sent, o = a.data, Object(v.a)(e("adminauth.supremedelegate.alert.codesent")), P(!0), R.update({
                                            authNoKey: o.authNoKey
                                        }), $.current.focus();
                                    case 8:
                                    case "end":
                                        return r.stop()
                                }
                            }), r)
                        })));
                        return function() {
                            return r.apply(this, arguments)
                        }
                    }(),
                    z = function() {
                        var e = w(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (A.test(R.value.privateEmail)) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", F(!1));
                                    case 2:
                                        return e.next = 4, t({
                                            method: "patch",
                                            url: "/admin/public/user/delegate/auth/accept",
                                            data: C(C({}, R.value), {}, {
                                                delegateType: n.delegateType
                                            })
                                        }).catch((function(e) {
                                            return Object(p.c)(j(e))
                                        }));
                                    case 4:
                                        N(!0);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return H && a.a.createElement(s.a, null, E ? a.a.createElement("div", {
                    className: "ly_common ly_delegate ly_page"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, e("adminauth.supremedelegate.lyrtit")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return Object(d.d)()
                    }
                }, e("adminauth.supremedelegate.complete.btn"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("p", {
                    className: "desc"
                }, "DOMAIN_MANAGER" === n.delegateType ? e("adminauth.domainsupremedelegate.success.desc") : e("adminauth.supremedelegate.success.desc")), a.a.createElement("p", {
                    className: "desc point"
                }, e("adminauth.supremedelegate.complete.desc")))) : a.a.createElement(l.a, {
                    className: "ly_common ly_delegate ly_page"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, e("adminauth.supremedelegate.lyrtit")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !V,
                    onClick: z
                }, e("adminauth.supremedelegate.complete.lyrtit"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("p", {
                    className: "desc"
                }, e("adminauth.supremedelegate.verify.desc")), a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("label", {
                    htmlFor: "verify_email"
                }, e("adminauth.supremedelegate.personalemail.lbl")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("input", {
                    type: "text",
                    id: "verify_email",
                    className: i()("lw_input", {
                        invalid: !L
                    }),
                    value: R.value.privateEmail,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        R.update({
                            privateEmail: t.value
                        }), F(!0)
                    }
                }), a.a.createElement("span", {
                    className: "msg"
                }, e("adminauth.supremedelegate.alert.invalidmail")))), a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("label", {
                    htmlFor: "verify_phone"
                }, e("adminauth.supremedelegate.mobile.lbl")), a.a.createElement("div", {
                    className: "box wrap_phone"
                }, a.a.createElement("div", {
                    className: "inp_phone invalid",
                    ref: M
                }, a.a.createElement("button", {
                    type: "button",
                    className: i()("country", {
                        on: I
                    }),
                    onClick: function() {
                        return D((function(e) {
                            return !e
                        }))
                    }
                }, a.a.createElement("img", {
                    src: R.value.countryIconUrl,
                    alt: R.value.countryNameEng
                })), a.a.createElement("input", {
                    type: "text",
                    placeholder: e("adminauth.supremedelegate.phone.plhd"),
                    value: R.value.phoneNo,
                    onChange: R.handleChange.phoneNo
                }), a.a.createElement("ul", {
                    className: "ly_codelist"
                }, u.defaultCountryList.map((function(e, t) {
                    return a.a.createElement("li", {
                        key: t
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: Object(g.a)(B(e))
                    }, a.a.createElement("img", {
                        src: e.countryIconUrl,
                        alt: e.countryNameEng
                    }), a.a.createElement("span", null, e.countryNameEng), a.a.createElement("span", null, e.countryCodeView)))
                })), a.a.createElement("li", {
                    className: "line"
                }, e("profile.blind.line")), u.otherCountryList.map((function(e, t) {
                    return a.a.createElement("li", {
                        key: t
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: Object(g.a)(B(e))
                    }, a.a.createElement("img", {
                        src: e.countryIconUrl,
                        alt: e.countryNameEng
                    }), a.a.createElement("span", null, e.countryNameEng), a.a.createElement("span", null, e.countryCodeView)))
                })))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_verify",
                    disabled: !R.value.phoneNo,
                    onClick: J
                }, e("adminauth.supremedelegate.verifycode.btn")))), a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("label", {
                    htmlFor: "verify_code"
                }, e("adminauth.supremedelegate.verifycode.lbl")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("input", {
                    type: "text",
                    id: "verify_code",
                    className: "lw_input",
                    value: R.value.authNo,
                    onChange: R.handleChange.authNo,
                    ref: $
                }))), a.a.createElement("p", {
                    className: "lw_note"
                }, e("adminauth.supremedelegate.verify.notice")))))
            }
            k.propTypes = {}
        }
    }
]);
//# sourceMappingURL=1262.89e2fa249febee274c86.js.map