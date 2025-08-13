(window.webpackJsonp = window.webpackJsonp || []).push([
    [1275], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return v
            }));
            var a = n(0),
                r = n(7),
                l = n.n(r);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, n) {
                var a = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(r) {
                    var l = c(r, 2),
                        o = l[0],
                        u = l[1];
                    n(e[o], u) || (a = null != a ? a : {}, "object" === i(e[o]) && "object" === i(u) ? a[o] = s(e[o], t[o], n) : a[o] = u)
                })), a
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
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            var v = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.a.isEqual,
                    n = Object(a.useState)(e),
                    r = m(n, 2),
                    c = r[0],
                    o = r[1],
                    i = Object(a.useState)(f),
                    d = m(i, 2),
                    v = d[0],
                    b = d[1];
                Object(a.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== u(e) || "object" !== u(c) ? e === c ? void b(f) : void b({
                            added: e,
                            removed: c
                        }) : void b({
                            added: s(c, e, t),
                            removed: s(e, c, t)
                        });
                        o(e)
                    }
                }), [e]);
                var y = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    o(t), b(f)
                };
                return [v, y, c]
            }
        },
        2190: function(e, t, n) {
            "use strict";
            n.r(t);
            var a, r = n(0),
                l = n.n(r),
                c = n(7),
                o = n.n(c),
                i = n(139),
                s = n(1692),
                u = n(46),
                m = n(215),
                d = n(1694),
                f = n(44),
                v = n(1702),
                b = n(6),
                y = n(15),
                p = n(25),
                E = n(1693),
                h = n(84),
                g = n(37),
                _ = n(10);
            ! function(e) {
                e.ADMIN = "admin", e.HOME = "home", e.MESSAGE = "message", e.MAIL = "mail", e.CALENDAR = "calendar", e.TASK = "task", e.CONTACT = "contact", e.DRIVE = "drive", e.FORM = "form"
            }(a || (a = {}));
            var N = [a.ADMIN, a.MESSAGE, a.MAIL, a.CALENDAR, a.HOME, a.CONTACT, a.TASK, a.FORM, a.DRIVE],
                w = [a.ADMIN, a.HOME, a.MESSAGE, a.CALENDAR, a.CONTACT, a.TASK, a.FORM],
                O = {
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
                A = function(e) {
                    return e.map((function(e, t) {
                        var n = e.prefix,
                            a = e.service,
                            r = e.isUsed;
                        return {
                            order: t,
                            prefix: r ? n : "",
                            service: a,
                            useYn: r ? "Y" : "N"
                        }
                    }))
                };

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var k = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                x = b.a.DOMAIN,
                C = b.a.HOSTING_GABIA_URL,
                I = b.a.HOSTING_WHOIS_URL,
                M = "VALIDATION_ERROR";
            t.default = function() {
                var e = Object(i.a)().t,
                    t = j(Object(r.useState)(!1), 2),
                    n = t[0],
                    c = t[1],
                    b = Object(y.e)().data,
                    S = b.domain,
                    R = b.product,
                    L = b.region,
                    T = b.services,
                    U = j(Object(r.useState)([]), 2),
                    D = U[0],
                    F = U[1],
                    H = j(Object(v.a)(D), 3),
                    G = H[0],
                    K = H[1],
                    P = H[2],
                    V = !(!G.added && !G.removed),
                    $ = Object(h.b)(),
                    z = {
                        admin: _.a.t("customurl.lbl.service.admin"),
                        home: _.a.t("customurl.lbl.service.home"),
                        message: _.a.t("customurl.lbl.service.message"),
                        mail: _.a.t("customurl.lbl.service.mail"),
                        calendar: _.a.t("customurl.lbl.service.calendar"),
                        task: _.a.t("customurl.lbl.service.task"),
                        contact: _.a.t("customurl.lbl.service.contact"),
                        drive: _.a.t("customurl.lbl.service.drive"),
                        form: _.a.t("customurl.lbl.service.form")
                    };
                Object(r.useEffect)((function() {
                    u.h.getCustomizedURLs().then((function(e) {
                        var t = function(e) {
                            return N.map((function(t) {
                                var n, a = null === (n = e.find((function(e) {
                                    return e.service === t
                                }))) || void 0 === n ? void 0 : n.prefix;
                                return {
                                    service: t,
                                    isUsed: !!a,
                                    prefix: a
                                }
                            }))
                        }(e);
                        F(t), K(t)
                    }))
                }), []), Object(r.useEffect)((function() {
                    if (n) {
                        u.h.createCnameLayerAuditLog();
                        var e = Object(g.b)((function() {
                            c(!1)
                        }));
                        return document.body.addEventListener("backKeyPressed", e, !0),
                            function() {
                                document.body.removeEventListener("backKeyPressed", e, !0)
                            }
                    }
                }), [n]);
                var J = Object(r.useMemo)((function() {
                        return R.isFree || R.isLite ? D.filter((function(e) {
                            var t = e.service;
                            return w.includes(t)
                        })) : D.filter((function(e) {
                            switch (e.service) {
                                case a.MAIL:
                                    return T.has("mail");
                                case a.DRIVE:
                                    return T.has("drive");
                                default:
                                    return !0
                            }
                        }))
                    }), [D, R]),
                    q = function(e) {
                        return function(t) {
                            var n = t.currentTarget;
                            return F((function(t) {
                                return t.map((function(t) {
                                    return t.service === e ? Object.assign(Object.assign({}, t), {
                                        isUsed: n.checked
                                    }) : t
                                }))
                            }))
                        }
                    },
                    B = function(e) {
                        return function(t) {
                            var n = t.currentTarget;
                            return F((function(t) {
                                return t.map((function(t) {
                                    return t.service === e ? Object.assign(Object.assign({}, t), {
                                        prefix: n.value
                                    }) : t
                                }))
                            }))
                        }
                    },
                    Y = function() {
                        c(!1)
                    };
                return l.a.createElement(E.d, {
                    className: "general",
                    title: e("domain.btn.customurlsetting"),
                    guide: "/adm-setdomain-url-qm",
                    task: l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            F(P)
                        },
                        disabled: !V
                    }, e("common.cancel")), l.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            return k(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 3, k(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            if (D.every((function(e) {
                                                                    var t = e.isUsed,
                                                                        n = e.prefix;
                                                                    return !t || /^[0-9a-z]+$/i.test(null != n ? n : "")
                                                                }))) {
                                                                e.next = 3;
                                                                break
                                                            }
                                                            throw new Error(M);
                                                        case 3:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                        case 3:
                                            return t.next = 5, u.h.setCustomizedURLs(A(D));
                                        case 5:
                                            Object(f.c)({
                                                type: "confirm",
                                                title: e("customurl.validation2.tit"),
                                                description: e("customurl.validation2.desc"),
                                                onConfirm: f.c.close
                                            }), F((function(e) {
                                                return e.map((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        prefix: e.isUsed ? e.prefix : ""
                                                    })
                                                }))
                                            })), K(), t.next = 13;
                                            break;
                                        case 10:
                                            t.prev = 10, t.t0 = t.catch(0), (null === t.t0 || void 0 === t.t0 ? void 0 : t.t0.message) === M ? Object(f.c)({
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
                        disabled: !V
                    }, e("common.save")), " ")
                }, !o.a.isEmpty(D) && l.a.createElement(l.a.Fragment, null, l.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, l.a.createElement("div", {
                    className: "lw_tr thead"
                }, l.a.createElement("div", {
                    className: "lw_th",
                    style: {
                        width: "20%"
                    }
                }, e("audit.log.filter.svc")), l.a.createElement("div", {
                    className: "lw_th"
                }, e("domain.pgtit")), l.a.createElement("div", {
                    className: "lw_th"
                }, e("customurl.lbl.customurl"))), J.map((function(t) {
                    var n = t.service,
                        a = t.isUsed,
                        r = t.prefix;
                    return l.a.createElement("div", {
                        className: "lw_tr",
                        key: n
                    }, l.a.createElement("div", {
                        className: "lw_td"
                    }, l.a.createElement("strong", null, z[n])), l.a.createElement("div", {
                        className: "lw_td",
                        title: e("lnb.settings.domain")
                    }, l.a.createElement("span", null, "https://", O[n], ".", x)), l.a.createElement("div", {
                        className: "lw_td set_url",
                        title: e("customurl.lbl.customurl")
                    }, l.a.createElement("div", {
                        className: "set_url_cover"
                    }, l.a.createElement("span", {
                        className: "check_cover"
                    }, l.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        checked: a,
                        id: "check_set_url0".concat(n),
                        onChange: q(n)
                    }), l.a.createElement("label", {
                        htmlFor: "check_set_url0".concat(n)
                    }, l.a.createElement("i", {
                        className: "blind"
                    }, e("customurl.pgtit")))), l.a.createElement("span", {
                        className: "protocol"
                    }, "http://"), l.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: O[n],
                        value: null != r ? r : "",
                        maxLength: 20,
                        onChange: B(n),
                        disabled: !a
                    }), l.a.createElement("span", {
                        className: "domain"
                    }, ".", S))))
                }))), l.a.createElement("ul", {
                    className: "lw_note_list"
                }, l.a.createElement("li", null, l.a.createElement(s.a, {
                    i18nKey: "customurl.desc1",
                    components: [l.a.createElement("strong", {
                        key: "strong"
                    })]
                })), l.a.createElement("li", null, e("customurl.desc2"))), l.a.createElement("div", {
                    className: "task_area"
                }, l.a.createElement("a", {
                    href: "#",
                    className: "lw_btn",
                    onClick: Object(g.a)((function() {
                        c(!0)
                    }))
                }, e("customurl.btn.cname"))), n && l.a.createElement(d.a, null, l.a.createElement(m.a, {
                    className: "ly_common ly_cname_guide ly_page",
                    onBlur: Y
                }, l.a.createElement("h3", {
                    className: "tit"
                }, e("customurl.btn.cname")), l.a.createElement("div", {
                    className: "cont"
                }, l.a.createElement("h4", {
                    className: "mobile_title"
                }, e("cname.layer.lyrtit")), l.a.createElement("div", {
                    className: "cname_step"
                }, l.a.createElement("h5", {
                    className: "sub_tit"
                }, e("cname.layer.section1.header")), "kr" === L && l.a.createElement(l.a.Fragment, null, l.a.createElement("a", {
                    href: "#",
                    onClick: Object(g.a)((function() {
                        return $.open(C)
                    }))
                }, e("cname.layer.section1.link.gabia")), l.a.createElement("a", {
                    href: "#",
                    onClick: Object(g.a)((function() {
                        return $.open(I)
                    }))
                }, e("cname.layer.section1.link.whois")))), l.a.createElement("div", {
                    className: "cname_step"
                }, l.a.createElement("h5", {
                    className: "sub_tit"
                }, e("cname.layer.section2.header")), l.a.createElement("dl", {
                    className: "item_list"
                }, l.a.createElement("dt", null, "- ", e("cname.layer.section2.desc1.dt")), l.a.createElement("dd", null, e("cname.layer.section2.desc1.dd")), l.a.createElement("dt", null, "- ", e("cname.layer.section2.desc2.dt")), l.a.createElement("dd", null, e("cname.layer.section2.desc2.dd")))), l.a.createElement("figure", {
                    className: "example_cover"
                }, l.a.createElement("figcaption", {
                    className: "caption"
                }, e("cname.layer.example.header")), l.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, l.a.createElement("div", {
                    className: "lw_tr thead"
                }, l.a.createElement("div", {
                    className: "lw_th service"
                }, e("cname.layer.example.lbl.service")), l.a.createElement("div", {
                    className: "lw_th"
                }, e("cname.layer.example.lbl.host")), l.a.createElement("div", {
                    className: "lw_th"
                }, e("cname.layer.example.lbl.record"))), J.map((function(t) {
                    var n, a = t.service;
                    return l.a.createElement("div", {
                        className: "lw_tr",
                        key: a
                    }, l.a.createElement("div", {
                        className: "lw_td service",
                        title: e("cname.layer.example.lbl.service")
                    }, z[a]), l.a.createElement("div", {
                        className: "lw_td",
                        title: e("cname.layer.example.lbl.host")
                    }, l.a.createElement("label", null, l.a.createElement("span", {
                        className: "blind"
                    }, e("cname.layer.example.lbl.host")), l.a.createElement("input", {
                        type: "text",
                        className: "host_name",
                        value: null !== (n = O[a]) && void 0 !== n ? n : "",
                        readOnly: !0
                    })), l.a.createElement("span", null, ".", S)), l.a.createElement("div", {
                        className: "lw_td",
                        title: e("cname.layer.example.lbl.record")
                    }, "hosts.", x))
                })))), l.a.createElement("ul", {
                    className: "lw_note_list"
                }, l.a.createElement("li", null, e("cname.layer.example.desc1")), "ja_JP" !== p.a && l.a.createElement("li", {
                    dangerouslySetInnerHTML: {
                        __html: e("cname.layer.example.desc2")
                    }
                })), l.a.createElement("div", {
                    className: "cname_step"
                }, l.a.createElement("h5", {
                    className: "sub_tit"
                }, e("cname.layer.section3.header")))), l.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: Y
                }, e("common.close"))))))
            }
        }
    }
]);
//# sourceMappingURL=1275.27617b14f6d5d981406c.js.map