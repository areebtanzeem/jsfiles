(window.webpackJsonp = window.webpackJsonp || []).push([
    [1243, 1275], {
        1702: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return p
            }));
            var n = a(0),
                r = a(7),
                c = a.n(r);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, a) {
                var n = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(r) {
                    var c = l(r, 2),
                        o = c[0],
                        m = c[1];
                    a(e[o], m) || (n = null != n ? n : {}, "object" === i(e[o]) && "object" === i(m) ? n[o] = s(e[o], t[o], a) : n[o] = m)
                })), n
            }

            function m(e) {
                return (m = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            var f = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.a.isEqual,
                    a = Object(n.useState)(e),
                    r = u(a, 2),
                    l = r[0],
                    o = r[1],
                    i = Object(n.useState)(f),
                    d = u(i, 2),
                    p = d[0],
                    b = d[1];
                Object(n.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== m(e) || "object" !== m(l) ? e === l ? void b(f) : void b({
                            added: e,
                            removed: l
                        }) : void b({
                            added: s(l, e, t),
                            removed: s(e, l, t)
                        });
                        o(e)
                    }
                }), [e]);
                var E = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    o(t), b(f)
                };
                return [p, E, l]
            }
        },
        2137: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                c = a(139),
                l = a(1692),
                o = a(215),
                i = a(1694),
                s = a(6),
                m = a(15),
                u = a(84),
                d = a(1735);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var b = s.a.HOSTING_WHOIS_URL,
                E = s.a.HOSTING_GABIA_URL,
                v = s.a.GUIDE_DOCS_URL;
            t.a = function(e) {
                var t = e.cnameHost,
                    a = e.cnameValue,
                    n = e.txtHost,
                    s = e.txtValue,
                    p = e.onClose,
                    h = e.onCheckOwnership,
                    _ = e.ownershipConfirmed,
                    N = e.mxRecordDTO,
                    y = e.fromDomainSetting,
                    O = void 0 !== y && y,
                    w = e.domain,
                    I = Object(c.a)().t,
                    g = Object(u.b)(),
                    C = f(Object(d.a)("modal/:domain"), 1)[0],
                    x = Object(m.e)().data.region,
                    D = N.mxRecordHost,
                    R = Object.entries(N.mxRecordValue);
                return r.a.createElement(i.a, null, r.a.createElement(o.a, {
                    className: "ly_common ly_page ly_mxrecord",
                    onBlur: p
                }, r.a.createElement("h3", {
                    className: "tit"
                }, I("domain.addalias.btn.howtodomainownership")), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "inner"
                }, !O && r.a.createElement("div", {
                    className: "chk_domain"
                }, r.a.createElement("p", {
                    className: "status"
                }, I("domainownership.instruction.lbl.status"), " :", " ", r.a.createElement("em", null, I(_ ? "domainownership.instruction.status.confirmed" : "domainownership.instruction.status.notconfirmed"))), r.a.createElement("p", {
                    className: "desc"
                }, I("domainownership.instruction.notify")), r.a.createElement("button", {
                    type: "button",
                    onClick: h
                }, I("domainownership.instruction.btn.check"))), r.a.createElement("div", {
                    className: "infor_svc"
                }, r.a.createElement("p", {
                    dangerouslySetInnerHTML: {
                        __html: I("domainownership.instruction.msg1", {
                            tobe_domainName: C.params.domain || w
                        })
                    }
                }), r.a.createElement("p", null, r.a.createElement(l.a, {
                    i18nKey: "domainownership.instruction.msg2"
                })))), r.a.createElement("ol", {
                    className: "step_box"
                }, r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, "STEP 1"), r.a.createElement("p", null, I("domainownership.instruction.header.step1.tit")), "kr" === x && r.a.createElement("div", {
                    className: "hosts"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "whois",
                    onClick: function() {
                        return g.open(b)
                    }
                }, r.a.createElement("span", null, I("domainownership.instruction.whois"))), r.a.createElement("button", {
                    type: "button",
                    className: "gabia",
                    onClick: function() {
                        return g.open(E)
                    }
                }, r.a.createElement("span", null, I("domainownership.instruction.gabia"))))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, "STEP 2"), r.a.createElement("p", null, I("domainownership.instruction.header.step2.tit")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null), r.a.createElement("col", {
                    className: "last"
                })), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, I("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                    scope: "col"
                }, I("domainownership.instruction.mxinfo.lbl.mxrecord")), r.a.createElement("th", {
                    scope: "col"
                }, I("domainownership.instruction.mxinfo.lbl.priority")))), r.a.createElement("tbody", null, R.map((function(e, t) {
                    var a = f(e, 2),
                        n = a[0],
                        c = a[1];
                    return r.a.createElement("tr", {
                        key: t
                    }, r.a.createElement("td", {
                        title: I("domainownership.instruction.mxinfo.lbl.host")
                    }, D || I("domainownership.instruction.blank")), r.a.createElement("td", {
                        title: I("domainownership.instruction.mxinfo.lbl.mxrecord")
                    }, c), r.a.createElement("td", {
                        title: I("domainownership.instruction.mxinfo.lbl.priority")
                    }, n))
                })))), r.a.createElement("ul", {
                    className: "desc"
                }, r.a.createElement("li", null, I("domainownership.instruction.mxinfo.tip0")), r.a.createElement("li", null, I("domainownership.instruction.mxinfo.tip1"), " ", I("domainownership.instruction.mxinfo.tip2")), r.a.createElement("li", null, I("domainownership.instruction.mxinfo.tip3")))), r.a.createElement("li", null, r.a.createElement("em", {
                    className: "hd"
                }, "STEP 3"), r.a.createElement("p", null, I("domainownership.instruction.header.step3.tit")), r.a.createElement("p", {
                    className: "desc"
                }, I("domainownership.instruction.header.step3.desc"), r.a.createElement("br", null), I("domainownership.instruction.header.step3.desc2"))), r.a.createElement("li", {
                    className: "other_record"
                }, r.a.createElement("p", {
                    className: "tip"
                }, I("domainownership.instruction.txtcname1")), r.a.createElement("p", {
                    className: "desc"
                }, I("domainownership.instruction.txtcname2")), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, I("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                    scope: "col"
                }, I("domainownership.instruction.txtcname3")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", {
                    title: I("domainownership.instruction.mxinfo.lbl.host")
                }, n || I("domainownership.instruction.blank")), r.a.createElement("td", {
                    title: I("domainownership.instruction.txtcname3")
                }, s)))), r.a.createElement("table", null, r.a.createElement("colgroup", null, r.a.createElement("col", {
                    className: "hosts"
                }), r.a.createElement("col", null)), r.a.createElement("thead", null, r.a.createElement("tr", null, r.a.createElement("th", {
                    scope: "col"
                }, I("domainownership.instruction.mxinfo.lbl.host")), r.a.createElement("th", {
                    scope: "col"
                }, I("cname.layer.example.lbl.record")))), r.a.createElement("tbody", null, r.a.createElement("tr", null, r.a.createElement("td", {
                    title: I("domainownership.instruction.mxinfo.lbl.host")
                }, t), r.a.createElement("td", {
                    title: I("cname.layer.example.lbl.record")
                }, a)))), r.a.createElement("p", {
                    className: "help"
                }, I("domainownership.instruction.help_1"), r.a.createElement(u.a, {
                    href: "".concat(v, "/adm-setdomain-do-help"),
                    className: "link"
                }, I("domainownership.instruction.help_2")), I("domainownership.instruction.help_3"))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: p
                }, I("common.close"))))
            }
        },
        2190: function(e, t, a) {
            "use strict";
            a.r(t);
            var n, r = a(0),
                c = a.n(r),
                l = a(7),
                o = a.n(l),
                i = a(139),
                s = a(1692),
                m = a(46),
                u = a(215),
                d = a(1694),
                f = a(44),
                p = a(1702),
                b = a(6),
                E = a(15),
                v = a(25),
                h = a(1693),
                _ = a(84),
                N = a(37),
                y = a(10);
            ! function(e) {
                e.ADMIN = "admin", e.HOME = "home", e.MESSAGE = "message", e.MAIL = "mail", e.CALENDAR = "calendar", e.TASK = "task", e.CONTACT = "contact", e.DRIVE = "drive", e.FORM = "form"
            }(n || (n = {}));
            var O = [n.ADMIN, n.MESSAGE, n.MAIL, n.CALENDAR, n.HOME, n.CONTACT, n.TASK, n.FORM, n.DRIVE],
                w = [n.ADMIN, n.HOME, n.MESSAGE, n.CALENDAR, n.CONTACT, n.TASK, n.FORM],
                I = {
                    admin: "admin",
                    home: "board",
                    message: "talk",
                    mail: "mail",
                    calendar: "calendar",
                    task: "task",
                    contact: "contact",
                    drive: "drive",
                    form: "form"
                },
                g = function(e) {
                    return e.map((function(e, t) {
                        var a = e.prefix,
                            n = e.service,
                            r = e.isUsed;
                        return {
                            order: t,
                            prefix: r ? a : "",
                            service: n,
                            useYn: r ? "Y" : "N"
                        }
                    }))
                };

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            var D = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, c) {
                        function l(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                R = b.a.DOMAIN,
                A = b.a.HOSTING_GABIA_URL,
                k = b.a.HOSTING_WHOIS_URL,
                S = "VALIDATION_ERROR";
            t.default = function() {
                var e = Object(i.a)().t,
                    t = C(Object(r.useState)(!1), 2),
                    a = t[0],
                    l = t[1],
                    b = Object(E.e)().data,
                    x = b.domain,
                    j = b.product,
                    M = b.region,
                    T = b.services,
                    P = C(Object(r.useState)([]), 2),
                    U = P[0],
                    H = P[1],
                    L = C(Object(p.a)(U), 3),
                    F = L[0],
                    K = L[1],
                    W = L[2],
                    G = !(!F.added && !F.removed),
                    B = Object(_.b)(),
                    V = {
                        admin: y.a.t("customurl.lbl.service.admin"),
                        home: y.a.t("customurl.lbl.service.home"),
                        message: y.a.t("customurl.lbl.service.message"),
                        mail: y.a.t("customurl.lbl.service.mail"),
                        calendar: y.a.t("customurl.lbl.service.calendar"),
                        task: y.a.t("customurl.lbl.service.task"),
                        contact: y.a.t("customurl.lbl.service.contact"),
                        drive: y.a.t("customurl.lbl.service.drive"),
                        form: y.a.t("customurl.lbl.service.form")
                    };
                Object(r.useEffect)((function() {
                    m.h.getCustomizedURLs().then((function(e) {
                        var t = function(e) {
                            return O.map((function(t) {
                                var a, n = null === (a = e.find((function(e) {
                                    return e.service === t
                                }))) || void 0 === a ? void 0 : a.prefix;
                                return {
                                    service: t,
                                    isUsed: !!n,
                                    prefix: n
                                }
                            }))
                        }(e);
                        H(t), K(t)
                    }))
                }), []), Object(r.useEffect)((function() {
                    if (a) {
                        m.h.createCnameLayerAuditLog();
                        var e = Object(N.b)((function() {
                            l(!1)
                        }));
                        return document.body.addEventListener("backKeyPressed", e, !0),
                            function() {
                                document.body.removeEventListener("backKeyPressed", e, !0)
                            }
                    }
                }), [a]);
                var X = Object(r.useMemo)((function() {
                        return j.isFree || j.isLite ? U.filter((function(e) {
                            var t = e.service;
                            return w.includes(t)
                        })) : U.filter((function(e) {
                            switch (e.service) {
                                case n.MAIL:
                                    return T.has("mail");
                                case n.DRIVE:
                                    return T.has("drive");
                                default:
                                    return !0
                            }
                        }))
                    }), [U, j]),
                    Y = function(e) {
                        return function(t) {
                            var a = t.currentTarget;
                            return H((function(t) {
                                return t.map((function(t) {
                                    return t.service === e ? Object.assign(Object.assign({}, t), {
                                        isUsed: a.checked
                                    }) : t
                                }))
                            }))
                        }
                    },
                    $ = function(e) {
                        return function(t) {
                            var a = t.currentTarget;
                            return H((function(t) {
                                return t.map((function(t) {
                                    return t.service === e ? Object.assign(Object.assign({}, t), {
                                        prefix: a.value
                                    }) : t
                                }))
                            }))
                        }
                    },
                    q = function() {
                        l(!1)
                    };
                return c.a.createElement(h.d, {
                    className: "general",
                    title: e("domain.btn.customurlsetting"),
                    guide: "/adm-setdomain-url-qm",
                    task: c.a.createElement(c.a.Fragment, null, c.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            H(W)
                        },
                        disabled: !G
                    }, e("common.cancel")), c.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 3, D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            if (U.every((function(e) {
                                                                    var t = e.isUsed,
                                                                        a = e.prefix;
                                                                    return !t || /^[0-9a-z]+$/i.test(null != a ? a : "")
                                                                }))) {
                                                                e.next = 3;
                                                                break
                                                            }
                                                            throw new Error(S);
                                                        case 3:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 3:
                                            return t.next = 5, m.h.setCustomizedURLs(g(U));
                                        case 5:
                                            Object(f.c)({
                                                type: "confirm",
                                                title: e("customurl.validation2.tit"),
                                                description: e("customurl.validation2.desc"),
                                                onConfirm: f.c.close
                                            }), H((function(e) {
                                                return e.map((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        prefix: e.isUsed ? e.prefix : ""
                                                    })
                                                }))
                                            })), K(), t.next = 13;
                                            break;
                                        case 10:
                                            t.prev = 10, t.t0 = t.catch(0), (null === t.t0 || void 0 === t.t0 ? void 0 : t.t0.message) === S ? Object(f.c)({
                                                type: "alert",
                                                title: e("customurl.validation1"),
                                                onConfirm: f.c.close
                                            }) : Object(f.c)({
                                                type: "alert",
                                                title: e("org.alert.error.unknown.tit"),
                                                onConfirm: f.c.close
                                            });
                                        case 13:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 10]
                                ])
                            })))
                        },
                        disabled: !G
                    }, e("common.save")), " ")
                }, !o.a.isEmpty(U) && c.a.createElement(c.a.Fragment, null, c.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, c.a.createElement("div", {
                    className: "lw_tr thead"
                }, c.a.createElement("div", {
                    className: "lw_th",
                    style: {
                        width: "20%"
                    }
                }, e("audit.log.filter.svc")), c.a.createElement("div", {
                    className: "lw_th"
                }, e("domain.pgtit")), c.a.createElement("div", {
                    className: "lw_th"
                }, e("customurl.lbl.customurl"))), X.map((function(t) {
                    var a = t.service,
                        n = t.isUsed,
                        r = t.prefix;
                    return c.a.createElement("div", {
                        className: "lw_tr",
                        key: a
                    }, c.a.createElement("div", {
                        className: "lw_td"
                    }, c.a.createElement("strong", null, V[a])), c.a.createElement("div", {
                        className: "lw_td",
                        title: e("lnb.settings.domain")
                    }, c.a.createElement("span", null, "https://", I[a], ".", R)), c.a.createElement("div", {
                        className: "lw_td set_url",
                        title: e("customurl.lbl.customurl")
                    }, c.a.createElement("div", {
                        className: "set_url_cover"
                    }, c.a.createElement("span", {
                        className: "check_cover"
                    }, c.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        checked: n,
                        id: "check_set_url0".concat(a),
                        onChange: Y(a)
                    }), c.a.createElement("label", {
                        htmlFor: "check_set_url0".concat(a)
                    }, c.a.createElement("i", {
                        className: "blind"
                    }, e("customurl.pgtit")))), c.a.createElement("span", {
                        className: "protocol"
                    }, "http://"), c.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: I[a],
                        value: null != r ? r : "",
                        maxLength: 20,
                        onChange: $(a),
                        disabled: !n
                    }), c.a.createElement("span", {
                        className: "domain"
                    }, ".", x))))
                }))), c.a.createElement("ul", {
                    className: "lw_note_list"
                }, c.a.createElement("li", null, c.a.createElement(s.a, {
                    i18nKey: "customurl.desc1",
                    components: [c.a.createElement("strong", {
                        key: "strong"
                    })]
                })), c.a.createElement("li", null, e("customurl.desc2"))), c.a.createElement("div", {
                    className: "task_area"
                }, c.a.createElement("a", {
                    href: "#",
                    className: "lw_btn",
                    onClick: Object(N.a)((function() {
                        l(!0)
                    }))
                }, e("customurl.btn.cname"))), a && c.a.createElement(d.a, null, c.a.createElement(u.a, {
                    className: "ly_common ly_cname_guide ly_page",
                    onBlur: q
                }, c.a.createElement("h3", {
                    className: "tit"
                }, e("customurl.btn.cname")), c.a.createElement("div", {
                    className: "cont"
                }, c.a.createElement("h4", {
                    className: "mobile_title"
                }, e("cname.layer.lyrtit")), c.a.createElement("div", {
                    className: "cname_step"
                }, c.a.createElement("h5", {
                    className: "sub_tit"
                }, e("cname.layer.section1.header")), "kr" === M && c.a.createElement(c.a.Fragment, null, c.a.createElement("a", {
                    href: "#",
                    onClick: Object(N.a)((function() {
                        return B.open(A)
                    }))
                }, e("cname.layer.section1.link.gabia")), c.a.createElement("a", {
                    href: "#",
                    onClick: Object(N.a)((function() {
                        return B.open(k)
                    }))
                }, e("cname.layer.section1.link.whois")))), c.a.createElement("div", {
                    className: "cname_step"
                }, c.a.createElement("h5", {
                    className: "sub_tit"
                }, e("cname.layer.section2.header")), c.a.createElement("dl", {
                    className: "item_list"
                }, c.a.createElement("dt", null, "- ", e("cname.layer.section2.desc1.dt")), c.a.createElement("dd", null, e("cname.layer.section2.desc1.dd")), c.a.createElement("dt", null, "- ", e("cname.layer.section2.desc2.dt")), c.a.createElement("dd", null, e("cname.layer.section2.desc2.dd")))), c.a.createElement("figure", {
                    className: "example_cover"
                }, c.a.createElement("figcaption", {
                    className: "caption"
                }, e("cname.layer.example.header")), c.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, c.a.createElement("div", {
                    className: "lw_tr thead"
                }, c.a.createElement("div", {
                    className: "lw_th service"
                }, e("cname.layer.example.lbl.service")), c.a.createElement("div", {
                    className: "lw_th"
                }, e("cname.layer.example.lbl.host")), c.a.createElement("div", {
                    className: "lw_th"
                }, e("cname.layer.example.lbl.record"))), X.map((function(t) {
                    var a, n = t.service;
                    return c.a.createElement("div", {
                        className: "lw_tr",
                        key: n
                    }, c.a.createElement("div", {
                        className: "lw_td service",
                        title: e("cname.layer.example.lbl.service")
                    }, V[n]), c.a.createElement("div", {
                        className: "lw_td",
                        title: e("cname.layer.example.lbl.host")
                    }, c.a.createElement("label", null, c.a.createElement("span", {
                        className: "blind"
                    }, e("cname.layer.example.lbl.host")), c.a.createElement("input", {
                        type: "text",
                        className: "host_name",
                        value: null !== (a = I[n]) && void 0 !== a ? a : "",
                        readOnly: !0
                    })), c.a.createElement("span", null, ".", x)), c.a.createElement("div", {
                        className: "lw_td",
                        title: e("cname.layer.example.lbl.record")
                    }, "hosts.", R))
                })))), c.a.createElement("ul", {
                    className: "lw_note_list"
                }, c.a.createElement("li", null, e("cname.layer.example.desc1")), "ja_JP" !== v.a && c.a.createElement("li", {
                    dangerouslySetInnerHTML: {
                        __html: e("cname.layer.example.desc2")
                    }
                })), c.a.createElement("div", {
                    className: "cname_step"
                }, c.a.createElement("h5", {
                    className: "sub_tit"
                }, e("cname.layer.section3.header")))), c.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: q
                }, e("common.close"))))))
            }
        },
        2615: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return Z
            }));
            var n = a(0),
                r = a.n(n),
                c = a(139),
                l = a(1692),
                o = a(31),
                i = a(46),
                s = a(34),
                m = a(120),
                u = a(1733),
                d = a(44),
                f = a(15),
                p = a(175),
                b = a(1711),
                E = a(1693),
                v = a(4),
                h = a(1735),
                _ = a(1998),
                N = a(98),
                y = a(21),
                O = a.n(y),
                w = a(215),
                I = a(1694),
                g = a(6),
                C = a(84),
                x = a(1698),
                D = a(2137),
                R = a(10),
                A = a(140);

            function k(e) {
                var t, a = e.response,
                    n = null !== (t = null == a ? void 0 : a.data) && void 0 !== t ? t : {},
                    r = n.code,
                    c = n.message;
                return "ALREADY_EXIST_DOMAIN" === r ? R.a.t("domain.addalias.ertxt.overlap") : "INVALID_DOMAIN" === r || "EMPTY_DOMAIN" === r ? R.a.t("domain.addalias.ertxt.nonexistent") : "SUB_DOMAIN_EXCEED" === r ? R.a.t("domain.addalias.ertxt.secondary") : "PROHIBIT_WORD" === r ? R.a.t("domain.addalias.ertxt.ngword", {
                    message: c
                }) : "BLACK_DOMAIN" === r ? R.a.t("domain.addalias.ertxt.blacklist") : R.a.t("org.alert.error.unknown.tit")
            }
            var S = function(e) {
                return e.map((function(e) {
                    var t = e.domainOwnerDueDate;
                    return Object.assign(Object.assign({}, e), {
                        domainOwnerDueDate: "string" == typeof t ? A.DateTime.fromFormat(t, "yyyy-MM-dd HH:mm:ss") : void 0
                    })
                }))
            };

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return M(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? M(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var T, P = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, c) {
                        function l(e) {
                            try {
                                i(n.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(n.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                U = g.a.STORAGE_URL;
            ! function(e) {
                e[e.INPUT_DOMAIN = 0] = "INPUT_DOMAIN", e[e.CONFIRM_OWNERSHIP = 1] = "CONFIRM_OWNERSHIP", e[e.CHECK_ID_DUPLICATION = 2] = "CHECK_ID_DUPLICATION"
            }(T || (T = {}));
            var H = function(e) {
                    var t = e.onClose,
                        a = e.onAddDomain,
                        l = e.onNeedReloadDomains,
                        o = e.domain,
                        s = void 0 === o ? "" : o,
                        m = e.domainOwnerDueDate,
                        u = void 0 === m ? {} : m,
                        p = e.status,
                        b = void 0 === p ? "" : p,
                        E = e.excelFileKey,
                        v = void 0 === E ? "" : E,
                        h = e.cnameHost,
                        y = void 0 === h ? "" : h,
                        g = e.cnameValue,
                        R = void 0 === g ? "" : g,
                        A = e.txtHost,
                        S = void 0 === A ? "" : A,
                        M = e.txtValue,
                        H = void 0 === M ? "" : M,
                        L = e.mxRecordDTO,
                        F = void 0 === L ? {
                            mxRecordHost: "",
                            mxRecordValue: {}
                        } : L,
                        K = Object(c.a)().t,
                        W = Object(C.b)(),
                        G = Object(n.useRef)(),
                        B = Object(n.useRef)(0);
                    Object(n.useEffect)((function() {
                        b === i.d.IN_ID_DUPLICATION_CHECK ? G.current = window.setInterval((function() {
                            B.current < 80 && (B.current += 1, l())
                        }), 15e3) : clearInterval(G.current)
                    }), [b]), Object(n.useEffect)((function() {
                        return function() {
                            return clearInterval(G.current)
                        }
                    }), []);
                    var V = Object(f.e)().data.isMultiDomain,
                        X = function() {
                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (J !== T.INPUT_DOMAIN) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(x.a)();
                                        case 3:
                                            t();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        Y = j(Object(n.useState)(), 2),
                        $ = Y[0],
                        q = Y[1],
                        z = j(Object(n.useState)(T.INPUT_DOMAIN), 2),
                        J = z[0],
                        Q = z[1];
                    Object(n.useEffect)((function() {
                        if (J === T.CONFIRM_OWNERSHIP && (b === i.d.IN_USE || b === i.d.MX_RECORD_NOT_CONFIRMED)) return be(!0), q(T.CHECK_ID_DUPLICATION), void Q(T.CHECK_ID_DUPLICATION);
                        switch (b) {
                            case i.d.OWNERSHIP_NOT_CONFIRMED:
                                q(T.CONFIRM_OWNERSHIP), Q(T.CONFIRM_OWNERSHIP);
                                break;
                            case i.d.IN_ID_DUPLICATION_CHECK:
                            case i.d.ID_DUPLICATED:
                            case i.d.ID_DUPLICATION_NOT_CHECKED:
                            case i.d.MX_RECORD_NOT_CONFIRMED:
                            case i.d.IN_USE:
                                q(T.CHECK_ID_DUPLICATION), Q(T.CHECK_ID_DUPLICATION);
                                break;
                            default:
                                q(T.INPUT_DOMAIN), Q(T.INPUT_DOMAIN)
                        }
                    }), [b]);
                    var Z = function(e) {
                            return function() {
                                return $ === e ? q(void 0) : e <= (null != J ? J : 0) ? q(e) : void Object(d.c)({
                                    title: K("domain.layer.msg.completeformerstep"),
                                    onConfirm: d.c.close
                                })
                            }
                        },
                        ee = j(Object(n.useState)(!1), 2),
                        te = ee[0],
                        ae = ee[1];
                    Object(n.useEffect)((function() {
                        ae(J === T.INPUT_DOMAIN)
                    }), [J]);
                    var ne = j(Object(n.useState)(""), 2),
                        re = ne[0],
                        ce = ne[1],
                        le = j(Object(n.useState)(s), 2),
                        oe = le[0],
                        ie = le[1],
                        se = function() {
                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return n = function() {
                                                return i.h.addDomainAlias(oe)
                                            }, t = function() {
                                                return /\?|%|#|\/|\[|\]|;/.test(oe) ? (ce(K("domain.addalias.ertxt.nonexistent")), ae(!0), Promise.reject()) : Object(_.b)(oe) ? (ce(K("domain.addalias.ertxt.provided_domain")), ae(!0), Promise.reject()) : i.h.checkDomainValidation(oe).catch((function(e) {
                                                    return ce(k(e)), ae(!0), Promise.reject()
                                                }))
                                            }, ae(!1), e.next = 5, t();
                                        case 5:
                                            return e.next = 7, n();
                                        case 7:
                                            a(oe);
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        me = j(Object(n.useState)(!1), 2),
                        ue = me[0],
                        de = me[1],
                        fe = j(Object(n.useState)(!1), 2),
                        pe = fe[0],
                        be = fe[1],
                        Ee = j(Object(n.useState)(!1), 2),
                        ve = Ee[0],
                        he = Ee[1],
                        _e = function() {
                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return he(!0), e.prev = 1, e.next = 4, i.h.checkIdDuplication(oe);
                                        case 4:
                                            l(), e.next = 11;
                                            break;
                                        case 7:
                                            e.prev = 7, e.t0 = e.catch(1), t = e.t0.message, Object(d.c)({
                                                title: t,
                                                onConfirm: d.c.close
                                            });
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, 7]
                                ])
                            })))
                        };
                    return r.a.createElement(I.a, null, ue && r.a.createElement(D.a, {
                        cnameHost: y,
                        cnameValue: R,
                        txtHost: S,
                        txtValue: H,
                        onClose: function() {
                            return de(!1)
                        },
                        onCheckOwnership: function() {
                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a, n, r, c, o;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, e.next = 3, i.h.getDomainOwnership(s);
                                        case 3:
                                            if (a = e.sent, n = a.data, r = n.isValid, c = n.type, r) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.abrupt("return", Object(d.c)({
                                                title: K("domain.addalias.alert.record.fail.desc"),
                                                onConfirm: d.c.close
                                            }));
                                        case 7:
                                            if ("MX" === c) {
                                                e.next = 10;
                                                break
                                            }
                                            return e.next = 10, Object(d.c)((function(e, t) {
                                                return {
                                                    title: K("domain.addalias.alert.record.success.desc", {
                                                        type: c
                                                    }),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 10:
                                            return e.next = 12, i.h.updateDomainOwnership(s);
                                        case 12:
                                            l(), Object(d.c)({
                                                title: K("domain.addalias.alert.success.desc"),
                                                onConfirm: function() {
                                                    de(!1), d.c.close(), V || t()
                                                }
                                            }), e.next = 20;
                                            break;
                                        case 16:
                                            e.prev = 16, e.t0 = e.catch(0), (o = e.t0.message) && Object(d.c)({
                                                title: K("org.alert.error.unknown.tit"),
                                                description: o,
                                                onConfirm: d.c.close
                                            });
                                        case 20:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 16]
                                ])
                            })))
                        },
                        mxRecordDTO: F,
                        ownershipConfirmed: b !== i.d.OWNERSHIP_NOT_CONFIRMED
                    }), r.a.createElement(w.a, {
                        className: "ly_common ly_page ly_add_domain ly_page",
                        onBlur: X
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, K("domain.addalias.lyrtit")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("ol", {
                        className: "lw_step_box"
                    }, r.a.createElement("li", {
                        className: O()("item", {
                            fold: $ !== T.INPUT_DOMAIN
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, K("domain.addalias.header.step1.tit")), r.a.createElement("span", {
                        className: "selected_option"
                    }, K("mmbr.selectorg.btn.complete")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Z(T.INPUT_DOMAIN)
                    }, r.a.createElement("i", null, K("common.opn.open"))), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "input_domain_cover"
                    }, r.a.createElement("label", {
                        htmlFor: "domain_name",
                        className: "label_head"
                    }, K("domain.addalias.domainname.lbl")), r.a.createElement("span", {
                        className: "tf_cover"
                    }, r.a.createElement("input", {
                        type: "text",
                        id: "domain_name",
                        className: O()("lw_input", {
                            invalid: re
                        }),
                        value: oe,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            ce(""), ie(t.value.trim())
                        },
                        onKeyUp: function(e) {
                            13 === e.keyCode && se()
                        },
                        disabled: !te
                    }), r.a.createElement("button", {
                        type: "button",
                        className: "btn_submit_domain",
                        onClick: se,
                        disabled: !te || !oe
                    }, K("mmbr.selectorg.btn.complete"))), r.a.createElement("span", {
                        className: "msg"
                    }, re)))), r.a.createElement("li", {
                        className: O()("item", {
                            fold: $ !== T.CONFIRM_OWNERSHIP,
                            disactive: J < T.CONFIRM_OWNERSHIP
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, K("domain.addalias.header.step2.tit")), J > T.CONFIRM_OWNERSHIP && r.a.createElement("span", {
                        className: "selected_option"
                    }, K("mmbr.selectorg.btn.complete")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Z(T.CONFIRM_OWNERSHIP)
                    }, r.a.createElement("i", null, K("common.opn.fold"))), r.a.createElement("div", {
                        className: "box"
                    }, (b === i.d.OWNERSHIP_NOT_CONFIRMED || b === i.d.MX_RECORD_NOT_CONFIRMED) && r.a.createElement("div", {
                        className: "mxrecord_check_cover"
                    }, r.a.createElement("p", {
                        className: "box_title disconnect"
                    }, K("domain.addalias.desc.needownership")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return de(!0)
                        }
                    }, K("domain.addalias.btn.howtodomainownership"))), r.a.createElement("p", {
                        className: "expire_guide"
                    }, K("domain.addalias.system.duedate", {
                        yyyy: null == u ? void 0 : u.year,
                        mm: null == u ? void 0 : u.month,
                        dd: null == u ? void 0 : u.day
                    }), r.a.createElement("span", {
                        className: "note"
                    }, "(", K("domain.addalias.desc.duedate"), ")"))) || r.a.createElement("div", {
                        className: "mxrecord_check_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, K("domain.addalias.system.complete"))))), V && r.a.createElement("li", {
                        className: O()("item", {
                            fold: $ !== T.CHECK_ID_DUPLICATION,
                            disactive: J < T.CHECK_ID_DUPLICATION
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, K("domain.addalias.header.step3.tit")), J > T.CHECK_ID_DUPLICATION && r.a.createElement("span", {
                        className: "selected_option"
                    }, K("mmbr.selectorg.btn.complete")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Z(T.CHECK_ID_DUPLICATION)
                    }, r.a.createElement("i", null, K("common.opn.fold"))), r.a.createElement("div", {
                        className: "box"
                    }, b === i.d.ID_DUPLICATION_NOT_CHECKED && r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, K("domain.addalias.desc.idcheckneeded1")), r.a.createElement("p", {
                        className: "desc"
                    }, K("domain.addalias.desc.idchecknotneeded2")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: ve,
                        onClick: _e
                    }, K("domain.addalias.btn.check")))), b === i.d.IN_ID_DUPLICATION_CHECK && r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, K("domain.addalias.system.idcheckpending")), r.a.createElement("p", {
                        className: "desc"
                    }, K("domain.addalias.desc.idcheckpending1"), " ", K("domain.addalias.desc.idcheckpending2")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("span", {
                        className: "loading"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "로딩중")))), b === i.d.ID_DUPLICATED && r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, K("domain.addalias.result.msg.overlap"), " "), r.a.createElement("p", {
                        className: "desc"
                    }, K("domain.addalias.result.desc.overlap2")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return P(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return a = "".concat(U).concat(v), n = N.a.create({
                                                method: "get",
                                                url: a,
                                                withCredentials: !0,
                                                headers: {
                                                    range: "bytes=0-0"
                                                }
                                            }), e.prev = 2, e.next = 5, n(a);
                                        case 5:
                                            W.open(a, "_self"), e.next = 12;
                                            break;
                                        case 8:
                                            e.prev = 8, e.t0 = e.catch(2), 423 === (r = null === (t = null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.response) || void 0 === t ? void 0 : t.status) ? Object(d.c)({
                                                title: K("domain.domainswitch.alert.drm.tit"),
                                                description: K("domain.domainswitch.alert.drm.desc"),
                                                onConfirm: d.c.close
                                            }) : Object(d.c)({
                                                title: K("common.error.500.temp-error"),
                                                description: r,
                                                onConfirm: d.c.close
                                            });
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [2, 8]
                                ])
                            })))
                        }
                    }, K("domain.addalias.btn.resultfiledownload")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: _e
                    }, K("domain.addalias.btn.recheck")))), (b === i.d.IN_USE || b === i.d.MX_RECORD_NOT_CONFIRMED) && (pe ? r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, K("domain.addalias.desc.idchecknotneeded1")), r.a.createElement("p", {
                        className: "desc"
                    }, K("domain.addalias.desc.idchecknotneeded2")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: t
                    }, K("mmbr.selectorg.btn.complete")))) : r.a.createElement("div", {
                        className: "id_validation_cover"
                    }, r.a.createElement("p", {
                        className: "box_title"
                    }, K("domain.addalias.result.msg.good")), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: t
                    }, K("mmbr.selectorg.btn.complete"))))))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: X
                    }, K("common.close"))))
                },
                L = a(37),
                F = {
                    DOMAIN_CHANGEABLE: [i.d.IN_PRIMARY_SWITCHING, i.d.IN_USE, i.d.MX_RECORD_NOT_CONFIRMED],
                    DETAIL: [i.d.ID_DUPLICATED, i.d.ID_DUPLICATION_NOT_CHECKED, i.d.IN_ID_DUPLICATION_CHECK, i.d.OWNERSHIP_NOT_CONFIRMED]
                },
                K = function(e) {
                    var t = e.showSubdomainsButton,
                        a = e.domainChangeable,
                        n = void 0 !== a && a,
                        l = e.status,
                        o = e.disabled,
                        i = void 0 !== o && o,
                        s = e.onClickManage,
                        m = e.onClickDelete,
                        u = Object(c.a)().t,
                        d = l && F.DOMAIN_CHANGEABLE.includes(l),
                        f = l && F.DETAIL.includes(l);
                    return r.a.createElement("div", {
                        className: "lw_td manage",
                        title: u("domain.lbl.manage")
                    }, t && r.a.createElement("button", {
                        type: "button",
                        className: O()("btn_url_custom", {
                            disabled: i
                        }),
                        onClick: s
                    }, u("domain.btn.customurlsetting")), (d || f) && r.a.createElement(r.a.Fragment, null, d && n && r.a.createElement("a", {
                        href: "#",
                        className: "link_point",
                        onClick: Object(L.a)(s)
                    }, u("domain.btn.switchtoprimary")), f && r.a.createElement("a", {
                        href: "#",
                        className: "link_point",
                        onClick: Object(L.a)(s)
                    }, u("domain.btn.seedetail")), r.a.createElement("a", {
                        href: "#",
                        onClick: Object(L.a)(m)
                    }, u("common.delete"))))
                },
                W = function(e) {
                    var t = e.onClose,
                        a = e.primaryDomainAsIs,
                        n = e.primaryDomainToBe,
                        l = e.onClickChangePrimary,
                        o = Object(c.a)().t,
                        i = function() {
                            Object(d.c)({
                                title: o("domain.layer.msg.confirmclose"),
                                cancelLabel: o("common.no"),
                                confirmLabel: o("common.yes"),
                                onCancel: d.c.close,
                                onConfirm: function() {
                                    t(), d.c.close()
                                }
                            })
                        };
                    return r.a.createElement(I.a, null, r.a.createElement(w.a, {
                        className: "ly_common ly_page ly_add_domain ly_page",
                        onBlur: i
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, o("domain.domainswitch.lyrtit")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "domain_change"
                    }, r.a.createElement("div", {
                        className: "asis_domain"
                    }, o("domain.domainswitch.lbl.now"), " ", r.a.createElement("em", {
                        className: "domain_name"
                    }, "ID@", a)), r.a.createElement("div", {
                        className: "tobe_domain"
                    }, r.a.createElement("span", null, o("domain.domainswitch.lbl.after")), r.a.createElement("em", {
                        className: "domain_name"
                    }, "ID@", n)), r.a.createElement("strong", {
                        className: "note_title"
                    }, o("domain.domainswitch.warning.tit")), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, o("domain.domainswitch.warning1")), r.a.createElement("li", null, o("domain.domainswitch.warning2")), !g.e && r.a.createElement("li", {
                        dangerouslySetInnerHTML: {
                            __html: o("domain.domainswitch.warning5", {
                                tobe_domainName: n
                            })
                        }
                    }), r.a.createElement("li", null, o("domain.domainswitch.warning8"))), r.a.createElement("div", {
                        className: "btn_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: l
                    }, o("domain.domainswitch.btn.start"))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: i
                    }, o("common.close"))))
                },
                G = a(214),
                B = a(2202);

            function V(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Y = g.a.GUIDE_DOCS_URL,
                $ = function(e) {
                    var t = e.status,
                        a = e.spfStatus,
                        l = e.domain,
                        o = e.onActivateMxRecord,
                        s = Object(c.a)().t,
                        m = V(Object(n.useState)(!1), 2),
                        d = m[0],
                        f = m[1],
                        p = V(Object(n.useState)(!1), 2),
                        b = p[0],
                        E = p[1],
                        v = r.a.createElement(r.a.Fragment, null, (t === i.d.IN_USE || t === i.d.MX_RECORD_NOT_CONFIRMED) && r.a.createElement("span", null, s("domain.status.inuse")), t === i.d.OWNERSHIP_NOT_CONFIRMED && r.a.createElement("span", {
                            className: "state_warn"
                        }, s("domain.status.notverified")), t === i.d.IN_ID_DUPLICATION_CHECK && r.a.createElement("span", {
                            className: "state_warn"
                        }, s("domain.status.idoverlapcheck")), (t === i.d.ID_DUPLICATED || t === i.d.ID_DUPLICATION_NOT_CHECKED) && r.a.createElement("span", {
                            className: "state_warn"
                        }, s("domain.status.incompleteregister")), t === i.d.IN_PRIMARY_SWITCHING && r.a.createElement("span", {
                            className: "state_progress"
                        }, s("domain.status.nowswitching"))),
                        h = r.a.createElement(r.a.Fragment, null, a === i.c.NOT_CONFIRMED && r.a.createElement("div", {
                            className: "tooltip_cover"
                        }, r.a.createElement("span", {
                            className: "state_warn"
                        }, s("domain.status.spfrecordsyncfail")), r.a.createElement(G.c, {
                            type: "basic"
                        }, r.a.createElement(G.c.Message, null, s("domain.tooltip.spfrecordsyncfail")), r.a.createElement(C.a, {
                            href: "".concat(Y, "/adm-setdomain-spftt")
                        }, s("common.view.guide")))), a === i.c.ERROR && r.a.createElement("div", {
                            className: "tooltip_cover"
                        }, r.a.createElement("span", {
                            className: "state_warn"
                        }, s("domain.status.spfrecorderror")), r.a.createElement(G.c, {
                            type: "basic"
                        }, r.a.createElement(G.c.Message, null, s("domain.tooltip.spfrecorderror")), r.a.createElement(C.a, {
                            href: "".concat(Y, "/adm-setdomain-spftt")
                        }, s("common.view.guide")))));
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_td state",
                        title: s("domain.lbl.status")
                    }, v, t === i.d.MX_RECORD_NOT_CONFIRMED ? r.a.createElement("div", {
                        className: "tooltip_cover"
                    }, r.a.createElement(u.a, {
                        className: "state_warn",
                        onClick: function() {
                            return E(!0)
                        }
                    }, s("domain.status.mxrecordsyncfail")), r.a.createElement("div", {
                        className: "help_box",
                        onMouseEnter: function() {
                            return f(!0)
                        },
                        onMouseLeave: function() {
                            return f(!1)
                        }
                    }, r.a.createElement(u.a, {
                        onClick: function() {
                            return f(!0)
                        },
                        className: O()("ico_help", {
                            on: d
                        })
                    }, s("common.help")), d && r.a.createElement("div", {
                        className: "ly_tooltip"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, s("domain.tooltip.mxrecordsyncfail")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: function() {
                            return f(!1)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, s("common.closetooltip.label.btn")))))) : h), b && r.a.createElement(B.a, {
                        onClose: function() {
                            return E(!1)
                        },
                        onSuccess: o,
                        domain: l
                    }))
                },
                q = a(2190);

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            var Q = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, c) {
                    function l(e) {
                        try {
                            i(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(l, o)
                    }
                    i((n = n.apply(e, t || [])).next())
                }))
            };

            function Z() {
                var e, t = this,
                    a = Object(c.a)().t,
                    N = Object(o.h)(),
                    y = Object(f.e)().data,
                    O = y.domain,
                    w = y.domainStatusCode,
                    I = y.spfStatus,
                    g = y.activeMxRecord,
                    C = y.onFunctionCodes,
                    x = y.gsaasProducts,
                    D = Object(f.e)().data["WORKS-memberAuthLevel"],
                    R = Object(_.b)(O),
                    A = x.has([v.e.CORE, v.e.WORKS]),
                    k = x.isCoreFree,
                    j = z(Object(n.useState)(), 2),
                    M = j[0],
                    T = j[1],
                    P = function() {
                        var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
                        return Q(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, i.h.getDomainAliasList(e);
                                    case 2:
                                        return a = t.sent, t.abrupt("return", S(a.data));
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    U = function() {
                        return P().then((function(e) {
                            return T(e)
                        }))
                    };
                Object(n.useEffect)((function() {
                    U()
                }), []);
                var L, F = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        return p.a.show(), new Promise((function(t) {
                            setTimeout((function() {
                                P(!1).then((function(e) {
                                    p.a.hide(), t(e)
                                }))
                            }), e ? 0 : 1e3)
                        }))
                    },
                    G = function() {
                        return Object(d.c)({
                            title: a("domain.domainswitch.alert.readonly.tit"),
                            description: "".concat(a("domain.domainswitch.alert.readonly.desc1"), " ").concat(a("domain.domainswitch.alert.readonly.desc2")),
                            onConfirm: d.c.close
                        })
                    },
                    B = function(e) {
                        return !(!e || 0 === e.length) && e.some((function(e) {
                            return e.status === i.d.IN_PRIMARY_SWITCHING
                        }))
                    },
                    V = Object(n.useMemo)((function() {
                        return M ? B(M) ? i.d.IN_PRIMARY_SWITCHING : 100 === w ? i.d.OWNERSHIP_NOT_CONFIRMED : g ? i.d.IN_USE : i.d.MX_RECORD_NOT_CONFIRMED : w
                    }), [w, g, M]),
                    X = Object(n.useMemo)((function() {
                        return C.includes(m.a.DOMAIN_GROUP_NAME_CHANGABLE) && "1" === D && V !== i.d.OWNERSHIP_NOT_CONFIRMED
                    }), [C, D, V]),
                    Y = z(Object(h.a)("modal/:domain"), 2),
                    J = Y[0],
                    Z = Y[1],
                    ee = z(Object(n.useState)(), 2),
                    te = ee[0],
                    ae = ee[1],
                    ne = function(e, n) {
                        return function() {
                            return Q(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var c, o;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return o = function() {
                                                return Q(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                    return regeneratorRuntime.wrap((function(t) {
                                                        for (;;) switch (t.prev = t.next) {
                                                            case 0:
                                                                return t.next = 2, i.h.changeDomain(e).catch(Object(s.b)({
                                                                    BAD_REQUEST: a("domain.domainswitch.simultaneaction")
                                                                }));
                                                            case 2:
                                                                U(), Object(d.c)({
                                                                    title: a("domain.domainswitch.alert.waiting.tit"),
                                                                    description: "".concat(a("domain.domainswitch.alert.waiting.desc1"), " ").concat(a("domain.domainswitch.alert.waiting.desc2")),
                                                                    onConfirm: function() {
                                                                        d.c.close(), ae(void 0)
                                                                    }
                                                                });
                                                            case 4:
                                                            case "end":
                                                                return t.stop()
                                                        }
                                                    }), t)
                                                })))
                                            }, t.next = 3, F(!0);
                                        case 3:
                                            if (c = t.sent, !B(c)) {
                                                t.next = 6;
                                                break
                                            }
                                            return t.abrupt("return", G());
                                        case 6:
                                            if (n === i.d.MX_RECORD_NOT_CONFIRMED || n === i.d.IN_USE) {
                                                t.next = 9;
                                                break
                                            }
                                            return i.h.getDomainAlias(e), t.abrupt("return", Z("modal/".concat(e)));
                                        case 9:
                                            return t.next = 11, i.h.checkDefaultExternalMailUse();
                                        case 11:
                                            if (!t.sent) {
                                                t.next = 14;
                                                break
                                            }
                                            return Object(d.a)((function(e) {
                                                return {
                                                    title: a("domain.domainswitch.alert.external_mail.tit"),
                                                    description: r.a.createElement(l.a, {
                                                        i18nKey: "domain.domainswitch.alert.external_mail.desc",
                                                        components: [r.a.createElement(u.a, {
                                                            className: "point",
                                                            onClick: function() {
                                                                N.push("/security/service"), e({})
                                                            }
                                                        })]
                                                    })
                                                }
                                            })), t.abrupt("return");
                                        case 14:
                                            return t.next = 16, i.h.checkDomainChangeAvailability(e, !0);
                                        case 16:
                                            ae({
                                                onClose: function() {
                                                    ae(void 0), Z("")
                                                },
                                                primaryDomainAsIs: O,
                                                primaryDomainToBe: e,
                                                onClickChangePrimary: o
                                            }), Z("change-primary");
                                        case 18:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    },
                    re = function(e, n) {
                        return function() {
                            return Q(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var c, l;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return l = function() {
                                                return Q(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                    return regeneratorRuntime.wrap((function(t) {
                                                        for (;;) switch (t.prev = t.next) {
                                                            case 0:
                                                                return t.next = 2, i.h.deleteDomainAlias(e);
                                                            case 2:
                                                                U(), d.c.close();
                                                            case 4:
                                                            case "end":
                                                                return t.stop()
                                                        }
                                                    }), t)
                                                })))
                                            }, t.next = 3, F(!0);
                                        case 3:
                                            if (c = t.sent, !B(c)) {
                                                t.next = 6;
                                                break
                                            }
                                            return t.abrupt("return", G());
                                        case 6:
                                            n === i.d.IN_USE ? Object(d.c)({
                                                children: r.a.createElement(r.a.Fragment, null, r.a.createElement("h3", {
                                                    className: "tit",
                                                    dangerouslySetInnerHTML: {
                                                        __html: a("domain.layer.msg.confirmdelete.inuse1", {
                                                            domainnamecom: '<span class="point">'.concat(e, "</span>"),
                                                            interpolation: {
                                                                escapeValue: !1
                                                            }
                                                        })
                                                    }
                                                }), r.a.createElement("p", {
                                                    className: "desc"
                                                }, a("domain.layer.msg.confirmdelete.inuse.2"), a("domain.layer.msg.confirmdelete.inuse.3")), r.a.createElement("p", {
                                                    className: "desc"
                                                }, a("domain.layer.msg.confirmdelete.inuse.4"))),
                                                onCancel: d.c.close,
                                                onDelete: l
                                            }) : Object(d.c)({
                                                title: a("domain.layer.msg.confirmdelete.notinuse"),
                                                onCancel: d.c.close,
                                                onConfirm: l
                                            });
                                        case 7:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    };
                return r.a.createElement(E.c, {
                    breadcrumbs: [{
                        label: a("gnb.settings")
                    }]
                }, te && J.value.startsWith("change-primary") && r.a.createElement(W, Object.assign({}, te)), M && J.value.startsWith("modal") && r.a.createElement(H, Object.assign({
                    onClose: function() {
                        return Z("")
                    },
                    onAddDomain: function(e) {
                        return Q(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, U();
                                    case 2:
                                        Z("modal/".concat(e));
                                    case 3:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    onNeedReloadDomains: function() {
                        U()
                    }
                }, (L = J.params.domain, null == M ? void 0 : M.find((function(e) {
                    return e.domain === L
                }))))), r.a.createElement(E.b, {
                    className: "general",
                    title: a("domain.pgtit"),
                    guide: "/adm-setdomain-qm",
                    task: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return Q(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, F(!0);
                                        case 2:
                                            if (t = e.sent, !B(t)) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.abrupt("return", G());
                                        case 5:
                                            Z("modal");
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: (null !== (e = null == M ? void 0 : M.length) && void 0 !== e ? e : 0) >= 10 || 200 !== w
                    }, a("domain.addalias.lyrtit"))
                }, M && r.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, a("domain.lbl.domain")), r.a.createElement("div", {
                    className: "lw_th"
                }, a("domain.lbl.status")), r.a.createElement("div", {
                    className: "lw_th"
                }, a("domain.lbl.manage"))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("strong", null, O), " ", r.a.createElement("em", {
                    className: "color_point"
                }, a("domain.lbl.primary"))), r.a.createElement($, {
                    status: V,
                    spfStatus: I,
                    onActivateMxRecord: U
                }), r.a.createElement(K, {
                    showSubdomainsButton: A,
                    disabled: R || k,
                    onClickManage: function() {
                        return Q(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!k) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (!R) {
                                            e.next = 5;
                                            break
                                        }
                                        return Object(d.a)({
                                            title: a("alert.not_avaliable.provided_domain")
                                        }), e.abrupt("return");
                                    case 5:
                                        return e.next = 7, F(!0);
                                    case 7:
                                        if (t = e.sent, !B(t)) {
                                            e.next = 10;
                                            break
                                        }
                                        return e.abrupt("return", G());
                                    case 10:
                                        N.push("#subdomains");
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                })), M.map((function(e) {
                    var t = e.domain,
                        a = e.status,
                        n = e.spfStatus;
                    return r.a.createElement("div", {
                        key: t,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("strong", null, t)), r.a.createElement($, {
                        status: a,
                        spfStatus: n,
                        domain: t,
                        onActivateMxRecord: U
                    }), r.a.createElement(K, {
                        showSubdomainsButton: !1,
                        domainChangeable: X,
                        status: a,
                        onClickManage: ne(t, a),
                        onClickDelete: re(t, a)
                    }))
                }))), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, r.a.createElement(l.a, {
                    i18nKey: "domain.bottomtxt"
                })))), Object(b.d)("/general/domain#subdomains")({
                    domain: O,
                    gsaasProducts: x
                }) && r.a.createElement(E.e, {
                    hash: "#subdomains"
                }, r.a.createElement(q.default, null)))
            }
        }
    }
]);
//# sourceMappingURL=1243.1e1a459c203942ca1613.js.map